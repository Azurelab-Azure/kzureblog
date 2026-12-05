/**
 * 关于视图
 */

import { store } from '../core/store.js';
import { icon } from '../core/icons.js';
import { escapeHtml } from '../core/utils.js';
import { t, pick, lang } from '../core/i18n.js';
import { setMain } from '../ui/layout.js';
import { pageHeader } from '../ui/components.js';

export function renderAbout() {
  const data = store.about || {};
  const intro = data.intro || {};
  const paraKey = lang() === 'en' ? 'paragraphsEn' : 'paragraphs';
  const paragraphs = (intro[paraKey] || intro.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  const facts = (data.facts || []).map((fact) => `
    <div class="fact-item"><span class="fact-label">${escapeHtml(pick(fact, 'label', 'labelEn'))}</span><span class="fact-value">${escapeHtml(pick(fact, 'value', 'valueEn'))}</span></div>`).join('');
  const skills = (data.skills || []).map((skill) => `
    <div class="skill-item">
      <div class="skill-head"><span>${escapeHtml(pick(skill, 'name', 'nameEn'))}</span><span>${skill.level}%</span></div>
      <div class="skill-bar"><span style="width:${skill.level}%"></span></div>
    </div>`).join('');
  const timeline = (data.timeline || []).map((item) => `
    <div class="timeline-item">
      <div class="timeline-date">${escapeHtml(item.date)}</div>
      <div class="timeline-content">
        <h3>${escapeHtml(pick(item, 'title', 'titleEn'))}</h3>
        <p>${escapeHtml(pick(item, 'desc', 'descEn'))}</p>
      </div>
    </div>`).join('');

  setMain(`
    ${pageHeader(t('page.about.title'), `${t('about.title')} — ${store.site?.name || ''}`, 'user')}
    <div class="about-layout">
      <div class="about-main">
        <section class="about-card">
          <div class="about-avatar">KZ</div>
          <h2>${escapeHtml(pick(intro, 'title', 'titleEn') || t('about.title'))}</h2>
          <div class="about-intro">${paragraphs}</div>
        </section>

        <section class="about-card">
          <h2 class="about-section-title">${icon('target', 18)}${t('about.skills')}</h2>
          <div class="skills">${skills}</div>
        </section>

        <section class="about-card">
          <h2 class="about-section-title">${icon('clock', 18)}${t('about.timeline')}</h2>
          <div class="timeline">${timeline}</div>
        </section>
      </div>
      <aside class="about-side">
        <div class="about-card facts-card">
          <h2 class="about-section-title">${icon('info', 18)}${t('about.facts')}</h2>
          ${facts}
        </div>
        <div class="about-card contact-card">
          <h2 class="about-section-title">${icon('mail', 18)}${t('about.contact')}</h2>
          <p>${t('about.contactDesc')}</p>
          <a class="btn btn-primary" href="mailto:${escapeHtml(store.site?.email || '')}">${icon('mail', 16)}${t('about.send')}</a>
        </div>
      </aside>
    </div>
  `);
}
