/**
 * ポートフォリオ描画スクリプト
 * js/works.js のデータを読み込み、各セクションをDOMに反映します。
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const EXTERNAL_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 17L17 7"></path>
      <path d="M7 7h10v10"></path>
    </svg>
  `;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** プロフィール・ヒーロー描画 */
  function renderProfile() {
    const p = data.profile;
    const brandNameEl = document.getElementById("brand-name");
    const brandMarkEl = document.getElementById("brand-mark");
    const eyebrowEl = document.getElementById("hero-eyebrow");
    const titleEl = document.getElementById("hero-title");
    const bioEl = document.getElementById("hero-bio");
    const copyrightEl = document.getElementById("footer-copyright");

    if (brandNameEl) brandNameEl.textContent = p.brandName;
    if (brandMarkEl) brandMarkEl.textContent = p.brandMark;
    if (eyebrowEl) eyebrowEl.textContent = p.eyebrow;
    if (titleEl) titleEl.textContent = p.catchphrase;
    if (bioEl) bioEl.textContent = p.bio;
    if (copyrightEl) {
      const year = new Date().getFullYear();
      copyrightEl.textContent = `© ${year} ${p.copyrightName}`;
    }
  }

  /** 公開済み作品カード描画 */
  function renderWorks() {
    const container = document.getElementById("works-grid");
    if (!container) return;

    container.innerHTML = data.works
      .map((work) => {
        const tagsHtml = (work.tags || [])
          .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
          .join("");

        const actionsHtml = (work.actions || [])
          .map((action, idx) => {
            const btnClass = action.primary ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
            const btnId = `work-${escapeHtml(work.id)}-action-${idx}`;

            if (!action.url) {
              const label = action.comingSoonLabel || `${action.label} (準備中)`;
              return `<button type="button" id="${btnId}" class="btn btn-disabled btn-sm" disabled aria-disabled="true">${escapeHtml(label)}</button>`;
            }

            return `
              <a id="${btnId}" class="${btnClass}" href="${escapeHtml(action.url)}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(action.label)}</span>
                ${EXTERNAL_ICON}
              </a>
            `;
          })
          .join("");

        const primaryUrl = work.actions && work.actions[0] && work.actions[0].url;
        const thumbImg = `<img class="work-thumb" src="${escapeHtml(work.thumbnail)}" alt="${escapeHtml(work.title)} のサムネイル" loading="lazy" width="640" height="360">`;
        const thumbContent = primaryUrl
          ? `<a href="${escapeHtml(primaryUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(work.title)} を開く">${thumbImg}</a>`
          : thumbImg;

        return `
          <article class="work-card" id="card-${escapeHtml(work.id)}">
            <div class="work-thumb-wrap">
              ${thumbContent}
            </div>
            <div class="work-body">
              <div class="work-title-group">
                <h3 class="work-title">${escapeHtml(work.title)}</h3>
                ${work.subtitle ? `<span class="work-subtitle">${escapeHtml(work.subtitle)}</span>` : ""}
              </div>
              <p class="work-desc">${escapeHtml(work.description)}</p>
              <ul class="tag-list" aria-label="技術・特徴タグ">
                ${tagsHtml}
              </ul>
              <div class="work-actions">
                ${actionsHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /** 開発中・プロトタイプ枠描画 */
  function renderWip() {
    const section = document.getElementById("wip");
    const container = document.getElementById("wip-grid");
    const navLink = document.getElementById("nav-wip");
    if (!section || !container) return;

    const visibleItems = (data.wipWorks || []).filter((item) => item.visible !== false);

    if (!data.showWipSection || visibleItems.length === 0) {
      section.hidden = true;
      if (navLink) navLink.hidden = true;
      return;
    }

    section.hidden = false;
    if (navLink) navLink.hidden = false;

    container.innerHTML = visibleItems
      .map((item) => {
        const tagsHtml = (item.tags || [])
          .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
          .join("");

        return `
          <article class="wip-card" id="wip-${escapeHtml(item.id)}">
            <div class="wip-header">
              <h3 class="wip-title">${escapeHtml(item.title)}</h3>
              <span class="wip-badge">${escapeHtml(item.status || "WIP")}</span>
            </div>
            ${item.description ? `<p class="wip-desc">${escapeHtml(item.description)}</p>` : ""}
            <ul class="tag-list" aria-label="技術タグ">
              ${tagsHtml}
            </ul>
          </article>
        `;
      })
      .join("");
  }

  /** スキル描画 */
  function renderSkills() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = (data.skills || [])
      .map(
        (group) => `
          <div>
            <h3 class="skill-group-title">${escapeHtml(group.category)}</h3>
            <p class="skill-items">${escapeHtml(group.items)}</p>
          </div>
        `
      )
      .join("");
  }

  /** フッター外部リンク描画 */
  function renderLinks() {
    const container = document.getElementById("footer-links");
    if (!container) return;

    const validLinks = (data.links || []).filter((link) => Boolean(link.url));
    container.innerHTML = validLinks
      .map(
        (link) => `
          <li>
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(link.label)}</span>
              ${EXTERNAL_ICON}
            </a>
          </li>
        `
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderProfile();
    renderWorks();
    renderWip();
    renderSkills();
    renderLinks();
  });
})();
