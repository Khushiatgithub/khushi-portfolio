/**
 * Khushi Portfolio — Interactive Application Logic
 * Zero dependencies, fast load, accessible interactions.
 */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(label);
    } catch (_) {
      showToast("Copy unavailable — please select manually");
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --------------------------------------------------------------------------
     Social Links (reads SITE_CONFIG.socials)
     -------------------------------------------------------------------------- */
  function getSocialItems() {
    const s = SITE_CONFIG.socials || {};
    return [
      { key: "linkedin", label: "LinkedIn", url: s.linkedin, icon: "in" },
      { key: "github", label: "GitHub", url: s.github, icon: "gh" },
      { key: "leetcode", label: "LeetCode", url: s.leetcode, icon: "lc" },
      { key: "codechef", label: "CodeChef", url: s.codechef, icon: "cc" },
    ];
  }

  function socialSvg(icon) {
    if (icon === "in") {
      return `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.98 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21H9z"/></svg>`;
    }
    if (icon === "gh") {
      return `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`;
    }
    if (icon === "cc") {
      return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" y1="17" x2="18" y2="17"/></svg>`;
    }
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>`;
  }

  function renderSocials() {
    const items = getSocialItems();
    const heroStrip = $("#hero-socials");
    const contactStrip = $("#contact-socials");

    if (heroStrip) {
      heroStrip.innerHTML =
        items
          .map((item) => {
            if (item.url) {
              return `<a class="social-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${socialSvg(item.icon)}<span>${item.label}</span></a>`;
            }
            return `<button type="button" class="social-link is-placeholder" data-missing-social="${item.label}">${socialSvg(item.icon)}<span>${item.label}</span></button>`;
          })
          .join('<span aria-hidden="true">·</span>') +
        `<span aria-hidden="true">·</span><span>IGDTUW ’27</span>`;
    }

    if (contactStrip) {
      contactStrip.innerHTML = items
        .map((item) => {
          if (item.url) {
            return `<a class="social-pill" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${socialSvg(item.icon)}<span>${item.label}</span><span aria-hidden="true">↗</span></a>`;
          }
          return `<button type="button" class="social-pill" data-missing-social="${item.label}">${socialSvg(item.icon)}<span>${item.label}</span></button>`;
        })
        .join("");
    }

    $$("[data-missing-social]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(`Add your ${btn.dataset.missingSocial} URL in data.js → SITE_CONFIG.socials`);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Hero Stats, Dossier Tabs, Education, Skills
     -------------------------------------------------------------------------- */
  function renderHeroStats() {
    const el = $("#hero-stats");
    if (!el) return;
    el.innerHTML = SITE_CONFIG.heroStats
      .map(
        (st) => `
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(st.value)}</div>
        <div class="stat-label">${escapeHtml(st.label)}</div>
        <div class="stat-sub">${escapeHtml(st.sub)}</div>
      </div>`
      )
      .join("");
  }

  function initDossierTabs() {
    const tabs = $$(".dossier-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.dossier;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        ["overview", "research", "focus"].forEach((key) => {
          const panel = $(`#dossier-panel-${key}`);
          if (panel) panel.hidden = key !== target;
        });
      });
    });
  }

  function renderEducation() {
    const el = $("#education-list");
    if (!el) return;
    el.innerHTML = SITE_CONFIG.education
      .map(
        (ed) => `
      <div class="edu-item ${ed.current ? "current" : ""}">
        <div>
          <div class="edu-inst">${escapeHtml(ed.institution)}</div>
          <div class="edu-deg">${escapeHtml(ed.degree)}</div>
        </div>
        <div class="edu-meta">
          <div class="edu-score">${escapeHtml(ed.score)}</div>
          <div class="edu-period">${escapeHtml(ed.period)}</div>
        </div>
      </div>`
      )
      .join("");
  }

  function initSkills() {
    const filterWrap = $("#skill-filters");
    const cloud = $("#skills-cloud");
    if (!filterWrap || !cloud) return;

    const groups = ["All", ...new Set(SITE_CONFIG.skills.map((s) => s.group))];
    filterWrap.innerHTML = groups
      .map(
        (g, idx) =>
          `<button type="button" class="pill ${idx === 0 ? "active" : ""}" data-skill-group="${escapeHtml(g)}" role="tab" aria-selected="${idx === 0}">${escapeHtml(g)}</button>`
      )
      .join("");

    function renderList(activeGroup) {
      const list =
        activeGroup === "All"
          ? SITE_CONFIG.skills
          : SITE_CONFIG.skills.filter((s) => s.group === activeGroup);
      cloud.innerHTML = list
        .map(
          (s) =>
            `<span class="skill-chip" data-group="${escapeHtml(s.group)}"><span class="skill-chip-dot" aria-hidden="true"></span>${escapeHtml(s.name)}</span>`
        )
        .join("");
    }

    renderList("All");

    $$(".pill", filterWrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".pill", filterWrap).forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderList(btn.dataset.skillGroup);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Experience Timeline
     -------------------------------------------------------------------------- */
  function renderExperience() {
    const el = $("#experience-list");
    if (!el) return;
    el.innerHTML = SITE_CONFIG.experience
      .map(
        (exp) => `
      <article class="exp-card reveal">
        <div class="exp-meta">
          <div class="exp-period">${escapeHtml(exp.period)}</div>
          <span class="exp-badge">${escapeHtml(exp.badge)}</span>
        </div>
        <div class="exp-content">
          <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
          <div class="exp-company">${escapeHtml(exp.company)}</div>
          <p class="exp-summary">${escapeHtml(exp.summary)}</p>
          <ul class="exp-bullets">
            ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${exp.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     Bespoke Data Visualizations for Project Cards (No invented metrics!)
     -------------------------------------------------------------------------- */
  function buildProjectVisual(type) {
    if (type === "supportpilot") {
      return `
        <svg class="visual-svg" viewBox="0 0 320 132" role="img" aria-label="SupportPilot intent routing and grounded RAG triage diagram">
          <rect x="6" y="42" width="66" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
          <text x="39" y="61" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="var(--ink-muted)">QUERY</text>
          <text x="39" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="var(--ink)">8 Intents</text>

          <line x1="72" y1="64" x2="104" y2="64" stroke="var(--accent)" stroke-width="1.6"/>
          <polygon points="104,64 98,60 98,68" fill="var(--accent)"/>

          <rect x="106" y="26" width="90" height="76" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="151" y="46" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="var(--accent)">ROUTER</text>
          <text x="151" y="65" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" fill="var(--ink)">88.5%</text>
          <text x="151" y="78" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-muted)">Macro F1</text>
          <rect x="122" y="84" width="58" height="12" rx="6" fill="var(--accent-soft)"/>
          <text x="151" y="92.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" font-weight="600" fill="var(--accent)">&lt; 1.2 ms</text>

          <path d="M196 48 C214 48, 214 34, 232 34" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
          <path d="M196 80 C214 80, 214 96, 232 96" fill="none" stroke="var(--signal)" stroke-width="1.5" stroke-dasharray="3 2"/>

          <rect x="234" y="14" width="80" height="40" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)"/>
          <text x="274" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="var(--accent)">Grounded RAG</text>
          <text x="274" y="44" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-muted)">LLM-as-Judge</text>

          <rect x="234" y="76" width="80" height="40" rx="8" fill="var(--bg-elevated)" stroke="var(--signal)"/>
          <text x="274" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="var(--signal)">Human Triage</text>
          <text x="274" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-muted)">High-risk ticket</text>
        </svg>`;
    }

    if (type === "ellipticgnn") {
      return `
        <svg class="visual-svg" viewBox="0 0 320 132" role="img" aria-label="EllipticGNN transaction graph visualization">
          <g stroke="var(--border-strong)" stroke-width="1.2" opacity="0.8">
            <line x1="46" y1="34" x2="108" y2="54"/>
            <line x1="46" y1="34" x2="88" y2="90"/>
            <line x1="108" y1="54" x2="164" y2="30"/>
            <line x1="108" y1="54" x2="154" y2="86"/>
            <line x1="88" y1="90" x2="154" y2="86"/>
            <line x1="164" y1="30" x2="226" y2="52"/>
            <line x1="154" y1="86" x2="226" y2="52"/>
            <line x1="154" y1="86" x2="216" y2="104"/>
            <line x1="226" y1="52" x2="278" y2="36"/>
            <line x1="226" y1="52" x2="276" y2="92"/>
            <line x1="216" y1="104" x2="276" y2="92"/>
          </g>
          <circle cx="46" cy="34" r="7" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="2"/>
          <circle cx="88" cy="90" r="6" fill="var(--bg-elevated)" stroke="var(--ink-muted)" stroke-width="1.5"/>
          <circle cx="108" cy="54" r="9" fill="var(--accent)"/>
          <circle cx="164" cy="30" r="6.5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="2"/>
          <circle cx="154" cy="86" r="10" fill="var(--chart-alert)"/>
          <circle cx="226" cy="52" r="8" fill="var(--accent)"/>
          <circle cx="216" cy="104" r="6" fill="var(--bg-elevated)" stroke="var(--chart-alert)" stroke-width="2"/>
          <circle cx="278" cy="36" r="6" fill="var(--bg-elevated)" stroke="var(--ink-muted)" stroke-width="1.5"/>
          <circle cx="276" cy="92" r="7" fill="var(--chart-alert)" opacity="0.85"/>

          <rect x="8" y="106" width="118" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <circle cx="21" cy="116" r="3.5" fill="var(--accent)"/>
          <text x="29" y="119" font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-secondary)">Licit</text>
          <circle cx="63" cy="116" r="3.5" fill="var(--chart-alert)"/>
          <text x="71" y="119" font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-secondary)">Illicit</text>
          <text x="108" y="119" font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-muted)">?</text>

          <rect x="208" y="8" width="104" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <text x="260" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="600" fill="var(--ink)">RF: 0.72 F1</text>
        </svg>`;
    }

    if (type === "prahari") {
      return `
        <svg class="visual-svg" viewBox="0 0 320 132" role="img" aria-label="PRAHARI-AI geospatial cash-out zone prediction and transaction graph diagram">
          <!-- Subtle grid lines echoing geo map -->
          <g stroke="var(--border)" stroke-width="0.8" opacity="0.6">
            <line x1="20" y1="24" x2="300" y2="24"/>
            <line x1="20" y1="62" x2="300" y2="62"/>
            <line x1="20" y1="100" x2="300" y2="100"/>
            <line x1="76" y1="10" x2="76" y2="118"/>
            <line x1="160" y1="10" x2="160" y2="118"/>
            <line x1="244" y1="10" x2="244" y2="118"/>
          </g>
          <!-- Transaction trails converging on predicted cash-out zone -->
          <path d="M44 38 Q98 44, 158 64" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3 2"/>
          <path d="M56 96 Q106 88, 158 64" fill="none" stroke="var(--accent)" stroke-width="1.4"/>
          <path d="M254 32 Q208 42, 158 64" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3 2"/>
          <path d="M268 88 Q214 82, 158 64" fill="none" stroke="var(--chart-alert)" stroke-width="1.4"/>

          <!-- Cash-out risk concentric rings -->
          <circle cx="158" cy="64" r="34" fill="rgba(240, 138, 123, 0.08)" stroke="var(--chart-alert)" stroke-width="1" stroke-dasharray="3 3"/>
          <circle cx="158" cy="64" r="20" fill="rgba(240, 138, 123, 0.16)" stroke="var(--chart-alert)" stroke-width="1.3"/>
          <circle cx="158" cy="64" r="6" fill="var(--chart-alert)" stroke="var(--bg-elevated)" stroke-width="2"/>

          <!-- Source nodes -->
          <circle cx="44" cy="38" r="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="56" cy="96" r="5" fill="var(--accent)"/>
          <circle cx="254" cy="32" r="5" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="268" cy="88" r="5" fill="var(--chart-alert)" opacity="0.85"/>

          <rect x="12" y="106" width="112" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <text x="68" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="var(--accent)">8-Module Pipeline</text>
          <rect x="196" y="106" width="112" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <text x="252" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="var(--chart-alert)">Cash-Out Zone</text>
        </svg>`;
    }

    if (type === "aadhaar") {
      return `
        <svg class="visual-svg" viewBox="0 0 320 132" role="img" aria-label="Aadhaar enrolment and update analytics across 5 states">
          <g stroke="var(--border)" stroke-width="1">
            <line x1="28" y1="30" x2="292" y2="30"/>
            <line x1="28" y1="62" x2="292" y2="62"/>
            <line x1="28" y1="94" x2="292" y2="94"/>
          </g>
          <!-- Stylized abstract 5-state indicator bars (no invented per-state values) -->
          <rect x="44" y="48" width="28" height="46" rx="5" fill="var(--accent)" opacity="0.85"/>
          <rect x="92" y="56" width="28" height="38" rx="5" fill="var(--accent)" opacity="0.65"/>
          <rect x="140" y="64" width="28" height="30" rx="5" fill="var(--accent)" opacity="0.52"/>
          <rect x="188" y="44" width="28" height="50" rx="5" fill="var(--accent)" opacity="0.78"/>
          <rect x="236" y="58" width="28" height="36" rx="5" fill="var(--accent)" opacity="0.6"/>
          <!-- Volatility trend ribbon -->
          <path d="M36 52 Q90 36, 154 58 T276 42" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="3 2" opacity="0.6"/>
          <g font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-muted)" text-anchor="middle">
            <text x="58" y="106">BR</text>
            <text x="106" y="106">RJ</text>
            <text x="154" y="106">KL</text>
            <text x="202" y="106">WB</text>
            <text x="250" y="106">J&amp;K</text>
          </g>
          <rect x="18" y="8" width="122" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <text x="79" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="600" fill="var(--accent)">828,656 total</text>
          <rect x="184" y="8" width="118" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <text x="243" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="var(--ink-secondary)">3–4 mo volatility</text>
        </svg>`;
    }

    if (type === "somnopredict") {
      return `
        <svg class="visual-svg" viewBox="0 0 320 132" role="img" aria-label="SomnoPredict sleep duration forecasting curve">
          <g stroke="var(--border)" stroke-width="1">
            <line x1="18" y1="30" x2="302" y2="30"/>
            <line x1="18" y1="62" x2="302" y2="62"/>
            <line x1="18" y1="94" x2="302" y2="94"/>
          </g>
          <!-- Soft confidence band -->
          <path d="M18 68 C68 42, 118 82, 168 54 C218 28, 258 64, 302 48 L302 68 C258 84, 218 48, 168 74 C118 102, 68 62, 18 88 Z"
                fill="rgba(91, 192, 190, 0.14)"/>
          <!-- Sleep forecast wave -->
          <path d="M18 78 C68 52, 118 92, 168 64 C218 38, 258 74, 302 58"
                fill="none" stroke="var(--accent)" stroke-width="2.3" stroke-linecap="round"/>
          <!-- Sample dots -->
          <circle cx="68" cy="66" r="4" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.8"/>
          <circle cx="168" cy="64" r="5" fill="var(--accent)"/>
          <circle cx="258" cy="68" r="4" fill="var(--bg-elevated)" stroke="var(--accent)" stroke-width="1.8"/>
          <!-- Badges -->
          <rect x="18" y="104" width="112" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <text x="74" y="117" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="600" fill="var(--accent)">MAE: 0.8 hrs</text>
          <rect x="190" y="104" width="112" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <text x="246" y="117" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="var(--ink-secondary)">Random Forest</text>
          <!-- Crescent moon motif -->
          <path d="M286 18 a9 9 0 1 0 6 14 a7 7 0 1 1 -6 -14 Z" fill="var(--accent)" opacity="0.8"/>
        </svg>`;
    }

    return `
      <svg class="visual-svg" viewBox="0 0 320 132" role="img" aria-label="Electricity anomaly detection time-series visualization with historical twin deviation">
        <g stroke="var(--border)" stroke-width="1">
          <line x1="16" y1="26" x2="304" y2="26"/>
          <line x1="16" y1="62" x2="304" y2="62"/>
          <line x1="16" y1="98" x2="304" y2="98"/>
        </g>
        <!-- Historical twin baseline (dashed) -->
        <path d="M16 64 C52 46, 86 78, 126 58 C164 38, 198 46, 232 62 C264 76, 286 58, 304 54"
              fill="none" stroke="var(--ink-muted)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <!-- Observed consumption line with deviation -->
        <path d="M16 65 C52 48, 86 76, 126 57 C154 44, 174 88, 192 94 C210 99, 224 68, 240 62 C266 54, 284 59, 304 55"
              fill="none" stroke="var(--accent)" stroke-width="2.2"/>
        <!-- Anomaly highlight zone -->
        <line x1="192" y1="45" x2="192" y2="94" stroke="var(--chart-alert)" stroke-width="1.5" stroke-dasharray="2 2"/>
        <circle cx="192" cy="94" r="5.5" fill="var(--chart-alert)" stroke="var(--bg-elevated)" stroke-width="2"/>
        <rect x="148" y="12" width="90" height="20" rx="10" fill="rgba(240, 138, 123, 0.14)" stroke="var(--chart-alert)"/>
        <text x="193" y="25" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="var(--chart-alert)">-19.4% twin dev.</text>
        <rect x="16" y="106" width="124" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
        <text x="78" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="600" fill="var(--accent)">0.0026 kW MAE</text>
        <rect x="194" y="106" width="110" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
        <text x="249" y="119" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="var(--ink-secondary)">333/333 audits</text>
      </svg>`;
  }

  /* --------------------------------------------------------------------------
     Projects Grid & Filtering
     -------------------------------------------------------------------------- */
  let activeProjectIndex = 0;

  function initProjects() {
    const grid = $("#projects-grid");
    const filterBar = $("#project-filters");
    if (!grid) return;

    function render(filter) {
      const list =
        filter === "all"
          ? SITE_CONFIG.projects
          : SITE_CONFIG.projects.filter((p) => p.category === filter);

      grid.innerHTML = list
        .map(
          (p) => `
        <article class="project-card" tabindex="0" role="button" aria-label="Open case study for ${escapeHtml(p.title)}" data-project-id="${escapeHtml(p.id)}">
          <div class="project-visual">
            <div class="visual-top">
              <span class="visual-idx">${escapeHtml(p.index)} / ${escapeHtml(p.year)}</span>
              <span class="visual-cat">${escapeHtml(p.categoryLabel)}</span>
            </div>
            ${buildProjectVisual(p.visualType)}
          </div>
          <div class="project-body">
            ${p.featuredTag ? `<span class="project-featured-flag">${escapeHtml(p.featuredTag)}</span>` : ""}
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <div class="project-sub">${escapeHtml(p.highlight)}</div>
            <p class="project-desc">${escapeHtml(p.summary)}</p>
            <div class="project-metrics-inline">
              ${p.metrics
                .map(
                  (m) => `<div><span class="pm-val">${escapeHtml(m.value)}</span><span class="pm-lbl">${escapeHtml(m.label)}</span></div>`
                )
                .join("")}
            </div>
            <div class="project-footer">
              <span class="tag">${escapeHtml(p.stack.slice(0, 2).join(" · "))}</span>
              <span class="read-more">Case study →</span>
            </div>
          </div>
        </article>`
        )
        .join("");

      $$(".project-card", grid).forEach((card) => {
        const open = () => openProjectModal(card.dataset.projectId);
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    }

    render("all");

    if (filterBar) {
      $$(".pill", filterBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          $$(".pill", filterBar).forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-selected", "true");
          render(btn.dataset.filter);
        });
      });
    }
  }

  function openProjectModal(id) {
    const idx = SITE_CONFIG.projects.findIndex((p) => p.id === id);
    if (idx === -1) return;
    activeProjectIndex = idx;
    renderProjectModalContent(SITE_CONFIG.projects[idx]);
    const modal = $("#project-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }

  function renderProjectModalContent(p) {
    $("#modal-category").textContent = `${p.index} · ${p.categoryLabel.toUpperCase()} · ${p.year}`;
    $("#modal-body").innerHTML = `
      ${p.featuredTag ? `<span class="research-status">${escapeHtml(p.featuredTag)}</span>` : ""}
      <h2 class="modal-title" id="modal-title">${escapeHtml(p.title)}</h2>
      <div class="modal-sub">${escapeHtml(p.subtitle)}</div>
      <p style="margin:0;color:var(--ink-secondary);font-size:15px;">${escapeHtml(p.summary)}</p>

      <div class="modal-metrics">
        ${p.metrics
          .map(
            (m) => `<div class="modal-metric-box"><div class="val">${escapeHtml(m.value)}</div><div class="lbl">${escapeHtml(m.label)}</div></div>`
          )
          .join("")}
      </div>

      <h3 class="sub-heading">System Architecture</h3>
      <div class="arch-grid">
        ${p.architecture
          .map(
            (step) => `
          <div class="arch-step">
            <span class="arch-step-num">STEP ${escapeHtml(step.step)}</span>
            <h4>${escapeHtml(step.title)}</h4>
            <p>${escapeHtml(step.detail)}</p>
          </div>`
          )
          .join("")}
      </div>

      <h3 class="sub-heading">Key Engineering Outcomes</h3>
      <ul class="exp-bullets" style="margin-bottom:20px;">
        ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ul>

      <h3 class="sub-heading">Stack &amp; Methods</h3>
      <div class="tag-row">
        ${p.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
    `;
  }

  function initModals() {
    const projectModal = $("#project-modal");
    const resumeModal = $("#resume-modal");
    const cmdModal = $("#cmd-modal");

    function closeAll() {
      [projectModal, resumeModal, cmdModal].forEach((m) => {
        if (m) m.hidden = true;
      });
      document.body.style.overflow = "";
    }

    $("#modal-close")?.addEventListener("click", closeAll);
    $("#resume-close")?.addEventListener("click", closeAll);
    $("#modal-prev")?.addEventListener("click", () => {
      activeProjectIndex = (activeProjectIndex - 1 + SITE_CONFIG.projects.length) % SITE_CONFIG.projects.length;
      renderProjectModalContent(SITE_CONFIG.projects[activeProjectIndex]);
    });
    $("#modal-next")?.addEventListener("click", () => {
      activeProjectIndex = (activeProjectIndex + 1) % SITE_CONFIG.projects.length;
      renderProjectModalContent(SITE_CONFIG.projects[activeProjectIndex]);
    });

    [projectModal, resumeModal, cmdModal].forEach((m) => {
      m?.addEventListener("click", (e) => {
        if (e.target === m) closeAll();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAll();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
      } else if (!projectModal.hidden && e.key === "ArrowRight") {
        $("#modal-next").click();
      } else if (!projectModal.hidden && e.key === "ArrowLeft") {
        $("#modal-prev").click();
      }
    });

    const openResume = () => {
      renderResumePreview();
      resumeModal.hidden = false;
      document.body.style.overflow = "hidden";
    };
    $("#open-resume-btn")?.addEventListener("click", openResume);
    $("#mobile-resume-btn")?.addEventListener("click", () => {
      $("#mobile-nav").hidden = true;
      openResume();
    });
    $("#print-resume-btn")?.addEventListener("click", () => window.print());
  }

  /* --------------------------------------------------------------------------
     Research Spotlight
     -------------------------------------------------------------------------- */
  function renderResearch() {
    const el = $("#research-spotlight");
    if (!el) return;
    const r = SITE_CONFIG.research;
    el.innerHTML = `
      <div>
        <span class="research-status">${escapeHtml(r.status)}</span>
        <h3 class="research-title">${escapeHtml(r.title)}</h3>
        <div class="research-venue">${escapeHtml(r.venueFull)}</div>
        <p class="research-summary">${escapeHtml(r.summary)}</p>
        <div class="tag-row">
          ${r.modelsEvaluated.map((m) => `<span class="tag">${escapeHtml(m)}</span>`).join("")}
        </div>
      </div>
      <div class="bibtex-box">
        <div class="bibtex-head">
          <span class="mono-label">BIBTEX CITATION (STUB)</span>
          <button type="button" class="btn btn-sm btn-outline" id="copy-bibtex-btn">Copy</button>
        </div>
        <pre class="bibtex-code">${escapeHtml(r.bibtex)}</pre>
      </div>
    `;
    $("#copy-bibtex-btn")?.addEventListener("click", () => copyText(r.bibtex, "BibTeX citation copied"));
  }

  /* --------------------------------------------------------------------------
     Leadership & Achievements
     -------------------------------------------------------------------------- */
  function renderLeadership() {
    const el = $("#leadership-grid");
    if (!el) return;
    el.innerHTML = SITE_CONFIG.leadership
      .map(
        (item) => `
      <article class="lead-card reveal">
        <div class="lead-card-top">
          <div>
            <span class="mono-label">${escapeHtml(item.period)}</span>
            <h3 class="lead-role">${escapeHtml(item.role)}</h3>
            <div class="lead-org">${escapeHtml(item.org)}</div>
          </div>
          <div class="lead-metric">
            <span class="lead-metric-num">${escapeHtml(item.metric)}</span>
            <span class="lead-metric-lbl">${escapeHtml(item.metricLabel)}</span>
          </div>
        </div>
        <p class="lead-desc">${escapeHtml(item.description)}</p>
      </article>`
      )
      .join("");
  }

  function renderAchievements() {
    const el = $("#achievements-list");
    if (!el) return;
    el.innerHTML = SITE_CONFIG.achievements
      .map(
        (a) => `
      <div class="ach-row reveal">
        <span class="ach-year">${escapeHtml(a.year)}</span>
        <span class="ach-badge">${escapeHtml(a.highlight)}</span>
        <div>
          <div class="ach-title">${escapeHtml(a.title)}</div>
          <div class="ach-org">${escapeHtml(a.org)}</div>
        </div>
        <div class="ach-detail">${escapeHtml(a.detail)}</div>
      </div>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     Printable Resume Preview (generated from SITE_CONFIG)
     -------------------------------------------------------------------------- */
  function renderResumePreview() {
    const el = $("#resume-preview-body");
    if (!el) return;
    const s = SITE_CONFIG.socials || {};
    const contactParts = [
      escapeHtml(SITE_CONFIG.email),
      escapeHtml(SITE_CONFIG.location),
      ...["linkedin", "github", "leetcode", "codechef"].map((k) => {
        const labels = { linkedin: "LinkedIn", github: "GitHub", leetcode: "LeetCode", codechef: "CodeChef" };
        const lbl = labels[k];
        return s[k] ? `<a href="${escapeHtml(s[k])}" target="_blank" rel="noopener noreferrer" style="color:#1C8E8C;text-decoration:underline">${lbl}</a>` : lbl;
      }),
    ];
    const langs = SITE_CONFIG.skills.filter((sk) => ["Languages", "Full-Stack", "Data & Tools"].includes(sk.group)).map((sk) => sk.name).join(", ");
    const core = SITE_CONFIG.skills.filter((sk) => sk.group === "Core CS").map((sk) => sk.name).join(", ");
    const soft = SITE_CONFIG.skills.filter((sk) => sk.group === "Leadership").map((sk) => sk.name).join(", ");

    el.innerHTML = `
      <div class="rp-header">
        <h2>${escapeHtml(SITE_CONFIG.fullName.toUpperCase())}</h2>
        <div class="rp-contact">${contactParts.join(" · ")}</div>
      </div>
      <div class="rp-sec">
        <h3>Education</h3>
        ${SITE_CONFIG.education
          .map(
            (ed) => `
          <div class="rp-row"><span>${escapeHtml(ed.institution)}</span><span>${escapeHtml(ed.period)}</span></div>
          <div class="rp-row-sub"><span>${escapeHtml(ed.degree)} | ${escapeHtml(ed.score)}</span><span>${escapeHtml(ed.location)}</span></div>`
          )
          .join("")}
      </div>
      <div class="rp-sec">
        <h3>Technical Skills</h3>
        <div style="font-size:12px;">
          <div><strong>Languages &amp; Frameworks:</strong> ${escapeHtml(langs)}</div>
          <div><strong>Core Competencies:</strong> ${escapeHtml(core)}</div>
          <div><strong>Soft Skills:</strong> ${escapeHtml(soft)}</div>
        </div>
      </div>
      <div class="rp-sec">
        <h3>Work Experience</h3>
        ${SITE_CONFIG.experience
          .map(
            (exp) => `
          <div class="rp-row"><span>${escapeHtml(exp.role)} | ${escapeHtml(exp.company)}</span><span>${escapeHtml(exp.period)}</span></div>
          <ul>${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          )
          .join("")}
      </div>
      <div class="rp-sec">
        <h3>Projects</h3>
        ${SITE_CONFIG.projects
          .map(
            (p) => `
          <div class="rp-row"><span>${escapeHtml(p.title)} | <em style="font-weight:400">${escapeHtml(p.stack.join(", "))}</em></span><span>${escapeHtml(p.year)}</span></div>
          <ul>${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          )
          .join("")}
      </div>
      <div class="rp-sec">
        <h3>Leadership / Extracurricular</h3>
        ${SITE_CONFIG.leadership
          .map(
            (l) => `
          <div class="rp-row"><span>${escapeHtml(l.role)} | ${escapeHtml(l.org)}</span><span>${escapeHtml(l.period)}</span></div>
          <ul><li>${escapeHtml(l.description)}</li></ul>`
          )
          .join("")}
      </div>
      <div class="rp-sec">
        <h3>Achievements</h3>
        <ul>
          ${SITE_CONFIG.achievements
            .map((a) => `<li><strong>${escapeHtml(a.title)} (${escapeHtml(a.year)})</strong> — ${escapeHtml(a.detail)}</li>`)
            .join("")}
        </ul>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Quick Jump Command Palette (Cmd/Ctrl + K)
     -------------------------------------------------------------------------- */
  const CMD_ITEMS = [
    { label: "Go to About & Toolkit", group: "Section", action: () => (location.hash = "#about") },
    { label: "Go to Work Experience", group: "Section", action: () => (location.hash = "#experience") },
    { label: "Go to Selected Projects", group: "Section", action: () => (location.hash = "#projects") },
    { label: "Go to Springer LNNS Research", group: "Section", action: () => (location.hash = "#research") },
    { label: "Go to Leadership", group: "Section", action: () => (location.hash = "#leadership") },
    { label: "Go to Honors & Scholarships", group: "Section", action: () => (location.hash = "#recognition") },
    { label: "Go to Contact", group: "Section", action: () => (location.hash = "#contact") },
    { label: "Open Case Study: SupportPilot", group: "Project", action: () => openProjectModal("supportpilot") },
    { label: "Open Case Study: EllipticGNN", group: "Project", action: () => openProjectModal("ellipticgnn") },
    { label: "Open Case Study: Electricity Anomaly XAI", group: "Project", action: () => openProjectModal("electricity-xai") },
    { label: "Open Case Study: PRAHARI-AI", group: "Project", action: () => openProjectModal("prahari-ai") },
    { label: "Open Case Study: Aadhaar Enrolment Analytics", group: "Project", action: () => openProjectModal("aadhaar-analytics") },
    { label: "Open Case Study: SomnoPredict", group: "Project", action: () => openProjectModal("somnopredict") },
    { label: "Copy Email (khushi811514@gmail.com)", group: "Action", action: () => copyText(SITE_CONFIG.email, "Email copied!") },
    { label: "View Printable Resume", group: "Action", action: () => $("#open-resume-btn")?.click() },
  ];

  function openCmdPalette() {
    const modal = $("#cmd-modal");
    const input = $("#cmd-input");
    if (!modal || !input) return;
    modal.hidden = false;
    input.value = "";
    renderCmdList("");
    setTimeout(() => input.focus(), 20);
  }

  function renderCmdList(query) {
    const list = $("#cmd-list");
    if (!list) return;
    const q = query.trim().toLowerCase();
    const matches = q ? CMD_ITEMS.filter((i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)) : CMD_ITEMS;

    list.innerHTML = matches.length
      ? matches
          .map(
            (item, idx) =>
              `<li class="cmd-item ${idx === 0 ? "active" : ""}" role="option" data-cmd-idx="${CMD_ITEMS.indexOf(item)}"><span>${escapeHtml(item.label)}</span><span class="cmd-item-group">${escapeHtml(item.group)}</span></li>`
          )
          .join("")
      : `<li style="padding:14px;color:var(--ink-muted);font-size:13px;">No matching actions.</li>`;

    $$(".cmd-item", list).forEach((el) => {
      el.addEventListener("click", () => {
        const item = CMD_ITEMS[Number(el.dataset.cmdIdx)];
        $("#cmd-modal").hidden = true;
        document.body.style.overflow = "";
        item?.action();
      });
    });
  }

  function initCommandPalette() {
    $("#cmd-trigger")?.addEventListener("click", openCmdPalette);
    const input = $("#cmd-input");
    input?.addEventListener("input", () => renderCmdList(input.value));
    input?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = $(".cmd-item", $("#cmd-list"));
        if (first) first.click();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Contact Form & Copy Email Buttons
     -------------------------------------------------------------------------- */
  function initContact() {
    $$("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (btn.tagName === "A") e.preventDefault();
        copyText(SITE_CONFIG.email, "Copied khushi811514@gmail.com");
      });
    });

    const form = $("#contact-form");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#sender-name").value.trim();
      const email = $("#sender-email").value.trim();
      const topic = $("#sender-topic").value;
      const message = $("#sender-message").value.trim();

      if (!name || !message) {
        showToast("Please include your name and a brief message");
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
      const body = encodeURIComponent(`Hi Khushi,\n\n${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
      window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email client with the draft…");
    });
  }

  /* --------------------------------------------------------------------------
     Mobile Nav, Header Scroll State & Scrollspy
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = $("#site-header");
    const menuBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");

    window.addEventListener(
      "scroll",
      () => {
        header?.classList.toggle("scrolled", window.scrollY > 10);
      },
      { passive: true }
    );

    menuBtn?.addEventListener("click", () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuBtn.setAttribute("aria-expanded", String(!open));
    });

    $$("#mobile-nav a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });

    // Active section highlight
    const sections = $$("main section[id]");
    const links = $$(".nav-links a");
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => {
              l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  function initReveal() {
    const targets = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* --------------------------------------------------------------------------
     Scroll Progress Bar, Card Spotlight Hover & Stat Count-Up
     -------------------------------------------------------------------------- */
  function initScrollProgress() {
    const bar = $("#scroll-progress");
    if (!bar) return;
    const update = () => {
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      bar.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initCardSpotlight() {
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;
    const selector = ".hero-dossier, .skills-panel, .exp-card, .project-card, .research-card, .lead-card, .contact-form";
    document.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target && e.target.closest ? e.target.closest(selector) : null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      },
      { passive: true }
    );
  }

  function initStatCounters() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$(".stat-value").forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (!match) return;
      const target = parseFloat(match[1]);
      const suffix = match[2];
      const decimals = (match[1].split(".")[1] || "").length;
      const dur = 1100;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = `${decimals ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = raw;
      };
      requestAnimationFrame(tick);
    });
  }

  /* --------------------------------------------------------------------------
     Initialize Everything
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderSocials();
    renderHeroStats();
    initStatCounters();
    initDossierTabs();
    renderEducation();
    initSkills();
    renderExperience();
    initProjects();
    renderResearch();
    renderLeadership();
    renderAchievements();
    initModals();
    initCommandPalette();
    initContact();
    initNavigation();
    initScrollProgress();
    initCardSpotlight();
    initReveal();
  });
})();
