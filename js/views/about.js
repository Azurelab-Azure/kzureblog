/**
 * 关于视图
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { setMain } from '../ui/layout.js';
import { pageHeader } from '../ui/components.js';

export function renderAbout() {
  const data = store.about || {};
  const intro = data.intro || {};
  const paragraphs = (intro.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  const facts = (data.facts || []).map((fact) => `
    <div class="fact-item"><span class="fact-label">${escapeHtml(fact.label)}</span><span class="fact-value">${escapeHtml(fact.value)}</span></div>`).join('');
  const skills = (data.skills || []).map((skill) => `
    <div class="skill-item">
      <div class="skill-head"><span>${escapeHtml(skill.name)}</span><span>${skill.level}%</span></div>
      <div class="skill-bar"><span style="width:${skill.level}%"></span></div>
    </div>`).join('');
  const timeline = (data.timeline || []).map((item) => `
    <div class="timeline-item">
      <div class="timeline-date">${escapeHtml(item.date)}</div>
      <div class="timeline-content">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </div>
    </div>`).join('');

  setMain(`
    ${pageHeader('关于', '关于我与这个站点', 'user')}
    <div class="about-layout">
      <div class="about-main">
        <section class="about-card">
          <div class="about-avatar">KZ</div>
          <h2>${escapeHtml(intro.title || '关于我')}</h2>
          <div class="about-intro">${paragraphs}</div>
        </section>

        <section class="about-card">
          <h2 class="about-section-title">${icon('target', 18)}技能栈</h2>
          <div class="skills">${skills}</div>
        </section>

        <section class="about-card">
          <h2 class="about-section-title">${icon('clock', 18)}时间线</h2>
          <div class="timeline">${timeline}</div>
        </section>
      </div>
      <aside class="about-side">
        <div class="about-card facts-card">
          <h2 class="about-section-title">${icon('info', 18)}一些信息</h2>
          ${facts}
        </div>
        <div class="about-card contact-card">
          <h2 class="about-section-title">${icon('mail', 18)}联系我</h2>
          <p>有想法、建议或只是想打个招呼，欢迎来信。</p>
          <a class="btn btn-primary" href="mailto:${escapeHtml(store.site?.email || '')}">${icon('mail', 16)}发送邮件</a>
        </div>
      </aside>
    </div>
  `);
}
