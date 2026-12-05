/**
 * 留言板长期存储
 * 主存储：IndexedDB（容量大、持久）
 * 备份：localStorage（兼容旧数据）
 * 支持导出 JSON / 导入 JSON，防止数据丢失。
 */

const DB_NAME = 'kz-guestbook';
const STORE = 'messages';
const LS_KEY = 'kz-guestbook';

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

function fromLocal() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch (_) {
    return [];
  }
}

function toLocal(list) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  } catch (_) {
    /* ignore */
  }
}

function tx(db, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const store = t.objectStore(STORE);
    const req = fn(store);
    t.oncomplete = () => resolve(req ? req.result : undefined);
    t.onerror = () => reject(t.error);
  });
}

/** 读取全部留言（IndexedDB 优先，回退 localStorage） */
export async function loadMessages() {
  try {
    const db = await openDB();
    const list = await tx(db, 'readonly', (s) => s.getAll());
    if (Array.isArray(list) && list.length) {
      list.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      return list;
    }
    // IDB 为空但 localStorage 有旧数据 → 迁移
    const legacy = fromLocal();
    if (legacy.length) {
      await saveMessages(legacy);
      return legacy;
    }
    return [];
  } catch (_) {
    return fromLocal();
  }
}

/** 保存全部留言（双写） */
export async function saveMessages(list) {
  toLocal(list);
  try {
    const db = await openDB();
    await tx(db, 'readwrite', (s) => s.clear());
    for (const m of list) {
      await tx(db, 'readwrite', (s) => s.put(m));
    }
  } catch (_) {
    /* localStorage 兜底已写入 */
  }
}

/** 新增一条留言 */
export async function addMessage(name, message) {
  const list = await loadMessages();
  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    message,
    date: new Date().toISOString().slice(0, 10),
    createdAt: Date.now()
  };
  list.unshift(item);
  await saveMessages(list);
  return item;
}

/** 清空留言 */
export async function clearMessages() {
  await saveMessages([]);
}

/** 导出为 JSON 文件 */
export function exportMessages() {
  const list = fromLocal();
  const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `guestbook-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** 从 JSON 文件导入 */
export function importMessages(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const data = JSON.parse(reader.result);
        if (!Array.isArray(data)) throw new Error('Invalid format');
        const clean = data.filter((m) => m && m.name && m.message).map((m) => ({
          id: m.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: String(m.name),
          message: String(m.message),
          date: m.date || new Date().toISOString().slice(0, 10),
          createdAt: m.createdAt || Date.now()
        }));
        await saveMessages(clean);
        resolve(clean.length);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}
