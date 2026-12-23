import { locales, profile, projects, projectPath } from './content.mjs';

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

const iconPaths = {
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/>',
  book: '<path d="M4 5h5a3 3 0 0 1 3 3v12a4 4 0 0 0-4-3H4zM20 5h-5a3 3 0 0 0-3 3v12a4 4 0 0 1 4-3h4z"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="m9 14-2 7 5-3 5 3-2-7"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v2h4v-2"/>',
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  location: '<path d="M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>',
  document: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18"/>',
};

function icon(name, className = '') {
  return `<svg class="icon ${className}" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]}</svg>`;
}

function tags(values) {
  return `<ul class="tags">${values.map(value => `<li>${escape(value)}</li>`).join('')}</ul>`;
}

function sectionHeading(title, description, id) {
  return `<div class="section-heading"><h2 id="${id}">${escape(title)}</h2><p>${escape(description)}</p></div>`;
}

function imageMarkup(project, lang, imageAvailable, eager = false) {
  const localized = project[lang];
  if (imageAvailable) {
    return `<img src="/assets/${project.image}" alt="${escape(localized.imageAlt)}" width="1200" height="800" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  }
  return `<div class="cover-fallback cover-fallback--${project.id}" aria-hidden="true"><span>${escape(project.name)}</span><span>${escape(project.category)}</span></div>`;
}

function header(lang, detailId = null) {
  const t = locales[lang];
  const alternateLang = lang === 'vi' ? 'en' : 'vi';
  const alternate = detailId ? projectPath(detailId, alternateLang) : t.alternate;
  return `<header class="site-header" id="top">
    <div class="container header-inner">
      <a class="brand" href="${t.path}" aria-label="${escape(profile.name)}"><span class="brand-mark" aria-hidden="true">♚</span><span class="brand-text">Huy Hoàng<small>${escape(t.brandContext)}</small></span></a>
      <nav class="site-nav" id="site-navigation" aria-label="${lang === 'vi' ? 'Điều hướng chính' : 'Main navigation'}">
        ${t.nav.map(([id, label]) => `<a href="${t.path}#${id}" data-section="${id}">${escape(label)}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <a class="language-switch" href="${alternate}" lang="${alternateLang}" hreflang="${alternateLang}" aria-label="${alternateLang === 'en' ? 'Switch to English' : 'Chuyển sang tiếng Việt'}"><span>${t.language}</span><span class="language-divider">/</span>${t.alternateLanguage}</a>
        <a class="button button-small button-outline header-cv" href="${profile.cv}" download>${icon('download')}${escape(t.cvLabel)}</a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-navigation" aria-label="${escape(t.menu)}" data-open-label="${escape(t.menu)}" data-close-label="${escape(t.closeMenu)}">${icon('menu', 'menu-open')}${icon('close', 'menu-close')}</button>
      </div>
    </div>
    <div class="reading-progress" aria-hidden="true"><div></div></div>
  </header>`;
}

function footer(lang) {
  const t = locales[lang];
  return `<footer class="site-footer"><div class="container footer-inner"><div><a href="${t.path}" class="footer-brand">${escape(profile.domain)}</a><p>${escape(t.footer)}</p></div><p class="contest-label">${escape(t.context)}</p><a class="text-link" href="#top">${escape(t.backTop)} <span aria-hidden="true">↑</span></a></div></footer>`;
}

function document(lang, body, title, description, path, detailId = null) {
  const t = locales[lang];
  const alternateLang = lang === 'vi' ? 'en' : 'vi';
  const alternate = detailId ? projectPath(detailId, alternateLang) : t.alternate;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0c0f">
  <meta name="description" content="${escape(description)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="https://${profile.domain}${path}">
  <meta property="og:site_name" content="Huy Hoang ePortfolio">
  <link rel="canonical" href="https://${profile.domain}${path}">
  <link rel="alternate" hreflang="${lang}" href="https://${profile.domain}${path}">
  <link rel="alternate" hreflang="${alternateLang}" href="https://${profile.domain}${alternate}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap">
  <link rel="stylesheet" href="/assets/styles.css">
  <title>${escape(title)}</title>
</head>
<body>
  <a class="skip-link" href="#main">${escape(t.skip)}</a>
  ${header(lang, detailId)}
  <main id="main">${body}</main>
  ${footer(lang)}
  <script src="/assets/app.js" defer></script>
</body>
</html>`;
}

const chessPieces = ['♔', '♕', '♖', '♗', '♘', '♙'];
const chessFiles = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function buildChessBoard(lang) {
  const isVi = lang === 'vi';
  const initialPieces = {
    a8: ['♜', 'black', isVi ? 'Mục tiêu' : 'Goals', '#profile'],
    c8: ['♝', 'black', 'AI & CV', '#skills'],
    e8: ['♚', 'black', 'UTE 2023', '#education'],
    h8: ['♜', 'black', 'Backend', '#skills'],
    b7: ['♟', 'black', 'GitHub', '#contact'],
    d7: ['♟', 'black', 'MongoDB', '#skills'],
    e5: ['♟', 'black', 'PostgreSQL', '#skills'],
    g7: ['♟', 'black', 'Docker', '#skills'],
    c4: ['♗', 'white', isVi ? 'Học vấn · 3.6' : 'Education · 3.6', '#education'],
    e4: ['♙', 'white', isVi ? 'ChefMatch · Khai cuộc' : 'ChefMatch · Opening', '#projects'],
    f3: ['♘', 'white', isVi ? 'MyFormCoach · Chiến thuật' : 'MyFormCoach · Tactics', '#projects'],
    a1: ['♖', 'white', isVi ? 'Kỹ năng · 6 miền' : 'Skills · 6 areas', '#skills'],
    d1: ['♕', 'white', isVi ? 'Dự án tiêu biểu' : 'Featured projects', '#projects'],
    e1: ['♔', 'white', isVi ? 'Phạm Nguyễn Huy Hoàng' : 'Pham Nguyen Huy Hoang', '#profile'],
    g1: ['♘', 'white', isVi ? 'Thành tích' : 'Achievements', '#achievements'],
    h1: ['♖', 'white', isVi ? 'Kinh nghiệm' : 'Experience', '#experience'],
  };
  const squares = [];
  for (let rank = 8; rank >= 1; rank--) {
    for (let f = 0; f < 8; f++) {
      const file = chessFiles[f];
      const coord = `${file}${rank}`;
      const isLight = (f + rank) % 2 === 1;
      const piece = initialPieces[coord];
      const rankLabel = f === 0 ? `<span class="sq-coord sq-rank">${rank}</span>` : '';
      const fileLabel = rank === 1 ? `<span class="sq-coord sq-file">${file}</span>` : '';
      const pieceHtml = piece
        ? `<span class="chess-piece chess-piece--${piece[1]}" data-piece="${piece[0]}" data-note="${escape(piece[2])}" data-target="${piece[3]}">${piece[0]}</span>`
        : '';
      squares.push(`<button type="button" class="chess-sq ${isLight ? 'is-light' : 'is-dark'}" data-coord="${coord}" aria-label="${coord}${piece ? ` ${piece[2]}` : ''}">${rankLabel}${fileLabel}${pieceHtml}</button>`);
    }
  }
  return squares.join('');
}

function identityCard(lang) {
  const t = locales[lang];
  const isVi = lang === 'vi';
  const metrics = isVi
    ? [['3.6/4.0', 'GPA Rating'], ['02', 'Ván đấu'], ['06', 'Miền năng lực']]
    : [['3.6/4.0', 'GPA Rating'], ['02', 'Games'], ['06', 'Competencies']];
  const hint = isVi ? 'Chọn quân cờ để di chuyển hoặc xem mục tương ứng' : 'Click any piece to move it or jump to its section';
  const jumpLabel = isVi ? 'Đi tới mục' : 'Open section';
  return `<aside class="chess-panel spotlight-card" aria-label="${escape(t.identity)}">
    <div class="chess-header">
      <div class="chess-player">
        <span class="chess-player-piece" aria-hidden="true">♔</span>
        <div>
          <strong>${escape(isVi ? profile.name : profile.nameEn)}</strong>
          <span>${escape(profile.domain)} · ${escape(t.cohort)}</span>
        </div>
      </div>
      <span class="chess-clock"><span class="pulse-dot"></span>3.6 ELO</span>
    </div>
    <div class="chess-board-wrap">
      <div class="chess-board" role="grid" aria-label="${isVi ? 'Bàn cờ tương tác hồ sơ năng lực' : 'Interactive portfolio chessboard'}" data-jump-label="${escape(jumpLabel)}" data-default-note="${escape(hint)}">
        ${buildChessBoard(lang)}
      </div>
    </div>
    <div class="chess-status">
      <div class="chess-move-log">
        <span class="chess-move-tag">1. e4</span>
        <span class="chess-status-text" id="chess-status-text">${escape(hint)}</span>
      </div>
      <a class="chess-jump" id="chess-jump-link" href="#projects">${escape(jumpLabel)} →</a>
    </div>
    <div class="chess-metrics">
      ${metrics.map(([value, label]) => `<div class="chess-metric"><strong>${escape(value)}</strong><span>${escape(label)}</span></div>`).join('')}
    </div>
  </aside>`;
}

function projectCard(project, lang, assets) {
  const t = locales[lang];
  const p = project[lang];
  const hasImage = assets.images.has(project.image);
  return `<article class="project-card spotlight-card project-card--${project.id}">
    <a class="project-cover" href="${projectPath(project.id, lang)}" aria-label="${escape(`${t.detail}: ${project.name}`)}">
      ${imageMarkup(project, lang, hasImage)}
      ${hasImage ? `<span class="image-credit">${escape(t.illustration)}</span>` : ''}
      <span class="project-arrow">${icon('arrow')}</span>
    </a>
    <div class="project-body">
      <div class="project-meta"><span>${escape(project.category)}</span><span class="solo-label">${icon('check')}${escape(t.independent)}</span></div>
      <h3><a href="${projectPath(project.id, lang)}">${escape(project.name)}</a></h3>
      <p class="project-tagline">${escape(p.title)}</p>
      <p class="project-description">${escape(p.description)}</p>
      ${tags(project.tech.slice(0, 5))}
      <a class="text-link project-link" href="${projectPath(project.id, lang)}">${escape(t.detail)} ${icon('right')}</a>
    </div>
  </article>`;
}

function contact(lang) {
  const t = locales[lang];
  return `<section class="section contact-section" id="contact" aria-labelledby="contact-title"><div class="container contact-panel">
    <div class="contact-copy"><span class="small-label">${escape(t.contactLabel)}</span><h2 id="contact-title">${escape(t.contactTitle)}</h2><p>${escape(t.contactCopy)}</p><div class="contact-actions"><a class="button button-bright" href="mailto:${profile.email}">${icon('mail')}${escape(t.emailAction)}${icon('arrow')}</a><button class="button button-contact-secondary copy-button" type="button" data-copy="${profile.email}" data-copied="${escape(t.copied)}">${icon('copy')}<span>${escape(t.copyEmail)}</span></button></div></div>
    <div class="contact-details"><a href="mailto:${profile.email}"><span>Email</span><strong>${escape(profile.email)}</strong>${icon('arrow')}</a><a href="${profile.github}" target="_blank" rel="noopener noreferrer"><span>${escape(t.githubLabel)}</span><strong>@${profile.githubHandle}</strong>${icon('arrow')}</a><a href="tel:${profile.phoneHref}"><span>${escape(t.phoneLabel)}</span><strong>${profile.phone}</strong>${icon('arrow')}</a><div class="contact-place">${icon('location')}${escape(t.location)}</div></div>
  </div><p class="sr-only" id="copy-status" aria-live="polite"></p></section>`;
}

export function renderHome(lang, assets) {
  const t = locales[lang];
  const body = `<section class="hero-band" id="profile" aria-labelledby="hero-title"><div class="hero container">
    <div class="hero-copy"><div class="hero-kicker"><span class="kicker-piece" aria-hidden="true">♞</span>${escape(t.eyebrow)}</div>
      <h1 id="hero-title"><span>${escape(t.heroFirst)}</span><span class="hero-name-accent">${escape(t.heroLast)}</span></h1>
      <p class="hero-lead">${escape(t.heroLead)}</p><p class="hero-description">${escape(t.heroCopy)}</p>
      <p class="hero-objective"><span class="move-badge">!!</span>${escape(t.objective)}</p>
      <div class="hero-actions"><a class="button button-primary" href="#projects">${escape(t.explore)}${icon('arrow')}</a><a class="button button-outline" href="${profile.cv}" download>${icon('download')}${escape(t.cvLabel)} PDF</a></div>
      <div class="hero-foot"><span>${icon('location')}${escape(t.location)}</span><span class="hero-foot-divider"></span><a href="${profile.github}" target="_blank" rel="noopener noreferrer">github.com/${profile.githubHandle} ${icon('arrow')}</a><span class="hero-foot-divider"></span><a href="#contact">${icon('mail')}${escape(t.contactLabel)}</a></div>
    </div>${identityCard(lang)}
  </div></section>
  <section class="section overview-section" id="overview" aria-labelledby="overview-title"><div class="container">
    ${sectionHeading(t.overviewTitle, t.overviewCopy, 'overview-title')}
    <div class="dashboard-grid">${t.dashboard.map(([id, label, summary, symbol], idx) => `<a class="dashboard-card spotlight-card ${idx % 2 === 0 ? 'sq-tone-a' : 'sq-tone-b'}" href="#${id}"><span class="dashboard-piece" aria-hidden="true">${chessPieces[idx]}</span><span class="dashboard-index">${chessFiles[idx]}1</span><span class="dashboard-icon">${icon(symbol)}</span><div><strong>${escape(label)}</strong><span>${escape(summary)}</span></div>${icon('arrow', 'dashboard-arrow')}</a>`).join('')}</div>
  </div></section>
  <section class="section projects-section" id="projects" aria-labelledby="projects-title"><div class="container">
    ${sectionHeading(t.featured, t.featuredCopy, 'projects-title')}
    <div class="projects-grid">${projects.map(project => projectCard(project, lang, assets)).join('')}</div>
  </div></section>
  <section class="section skills-section" id="skills" aria-labelledby="skills-title"><div class="container">
    ${sectionHeading(t.skillsTitle, t.skillsCopy, 'skills-title')}
    <div class="skill-grid">${t.skillGroups.map(([name, values], idx) => `<article class="skill-card spotlight-card ${idx % 2 === 0 ? 'sq-tone-a' : 'sq-tone-b'}"><h3><span class="skill-piece" aria-hidden="true">${chessPieces[idx]}</span>${escape(name)}</h3>${tags(values)}</article>`).join('')}</div>
    <div class="practical-panel"><h3>${escape(t.practicalTitle)}</h3><div class="practical-grid">${t.practicalSkills.map(([name, description]) => `<article><strong>${escape(name)}</strong><p>${escape(description)}</p></article>`).join('')}</div></div>
    <div class="competency-heading"><h3>${escape(t.capabilityTitle)}</h3><p>${escape(t.capabilityCopy)}</p><span class="assessment-label">${icon('check')}${escape(t.selfAssessment)}</span></div>
    <div class="competency-grid">${t.levels.map(([name, description, ids], idx) => `<article class="competency-card spotlight-card"><span class="competency-piece" aria-hidden="true">${chessPieces[idx]}</span><span class="competency-index">${chessFiles[idx]}${8 - idx}</span><h4>${escape(name)}</h4><p>${escape(description)}</p><div class="capability-links">${ids.map(id => `<a href="${projectPath(id, lang)}" aria-label="${escape(`${t.capabilityLink}: ${projects.find(p => p.id === id).name}`)}">${escape(projects.find(p => p.id === id).name)} ${icon('arrow')}</a>`).join('')}</div></article>`).join('')}</div>
  </div></section>
  <div class="container education-achievements">
    <section class="section paired-section" id="education" aria-labelledby="education-title">
      ${sectionHeading(t.educationTitle, t.educationCopy, 'education-title')}
      <article class="education-card"><div class="timeline-dot"></div><span class="small-label">${escape(t.period)}</span><h3>${escape(t.university)}</h3><p class="university-parent">${escape(t.universityParent)}</p><p class="education-major">${escape(t.major)} <span>·</span> ${escape(t.cohort)}</p><div class="gpa-display"><strong>3.6<span>/4.0</span></strong><span>${escape(t.gpaLabel)}</span></div><div class="coursework"><h4>${escape(t.coursework)}</h4>${projects.map(p => `<a href="${projectPath(p.id, lang)}">${escape(p.name)} ${icon('arrow')}</a>`).join('')}</div></article>
    </section>
    <section class="section paired-section" id="achievements" aria-labelledby="achievements-title">
      ${sectionHeading(t.achievementTitle, t.achievementCopy, 'achievements-title')}
      <article class="achievement-card"><span class="achievement-icon">${icon('award')}</span><div><h3>${escape(t.gradeTitle)}</h3><strong class="achievement-grade">GPA ${profile.gpa}</strong><p>${escape(t.gradeProof)}</p><a class="text-link" href="${profile.cv}" target="_blank" rel="noopener noreferrer">${escape(t.viewCv)} ${icon('arrow')}</a></div></article>
      <article class="certificate-card"><span class="achievement-icon neutral-icon">${icon('document')}</span><div><h3>${escape(t.certificateTitle)}</h3><p>${escape(t.certificateStatus)}</p></div></article>
    </section>
  </div>
  <section class="section experience-section" id="experience" aria-labelledby="experience-title"><div class="container">
    ${sectionHeading(t.experienceTitle, t.experienceCopy, 'experience-title')}
    <div class="experience-list">${t.experienceItems.map(([title, role, description, id], idx) => `<article class="experience-row"><div class="experience-title"><span>${idx + 1}. ${escape(role)}</span><h3>${escape(title)}</h3></div><p>${escape(description)}</p>${id ? `<a class="round-link" href="${projectPath(id, lang)}" aria-label="${escape(`${t.detail}: ${title}`)}">${icon('arrow')}</a>` : `<span class="experience-icon" aria-hidden="true">${icon('book')}</span>`}</article>`).join('')}</div>
  </div></section>
  ${contact(lang)}`;
  return document(lang, body, t.pageTitle, t.metaDescription, t.path);
}

export function renderProject(project, lang, assets) {
  const t = locales[lang];
  const p = project[lang];
  const other = projects.find(candidate => candidate.id !== project.id);
  const hasImage = assets.images.has(project.image);
  const body = `<section class="container detail-intro" aria-labelledby="project-title"><a class="back-link" href="${t.path}#projects"><span aria-hidden="true">←</span> ${escape(t.back)}</a><div class="detail-hero-grid"><div class="detail-hero-copy"><div class="project-meta"><span>${escape(project.category)}</span><span class="solo-label">${icon('check')}${escape(t.independent)}</span></div><h1 id="project-title">${escape(project.name)}</h1><p class="detail-tagline">${escape(p.title)}</p><p>${escape(p.description)}</p><a class="button button-primary" href="#evidence">${icon('document')}${escape(t.evidence)}${icon('down')}</a></div><figure class="detail-image project-card--${project.id}">${imageMarkup(project, lang, hasImage, true)}${hasImage ? `<figcaption class="image-credit">${escape(t.illustration)}</figcaption>` : ''}</figure></div></section>
  <section class="section case-section"><div class="container"><div class="case-grid">${[[t.problem, p.problem], [t.role, p.role], [t.result, p.result]].map(([title, paragraph]) => `<article class="case-card"><h2>${escape(title)}</h2><p>${escape(paragraph)}</p></article>`).join('')}</div></div></section>
  <section class="section detail-content"><div class="container detail-content-grid"><div><h2>${escape(t.functions)}</h2><div class="feature-list">${p.highlights.map(([title, paragraph]) => `<article><h3>${escape(title)}</h3><p>${escape(paragraph)}</p></article>`).join('')}</div></div><aside class="detail-sidebar"><div class="detail-panel"><h2>${escape(t.stack)}</h2>${tags(project.tech)}</div><div class="detail-panel"><h2>${escape(t.architecture)}</h2><div class="architecture-flow">${p.architecture.map((node, index) => `${index ? `<span class="flow-arrow" aria-hidden="true">${icon('down')}</span>` : ''}<div>${escape(node)}</div>`).join('')}</div><p class="architecture-integration">${escape(p.integration)}</p></div></aside></div></section>
  <section class="section detail-evidence" id="evidence" aria-labelledby="evidence-title"><div class="container">${sectionHeading(t.evidence, t.evidenceCopy, 'evidence-title')}<a class="evidence-file" href="${project.source}" download><span class="evidence-file-icon">${icon('document')}</span><span><strong>${escape(t.projectDocs)}</strong><small>${escape(t.projectDocsFormat)}</small></span>${icon('download')}</a>${project.evidence.length ? `<div class="evidence-links">${project.evidence.map(link => `<a class="button button-outline" href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">${escape(link.label)}${icon('arrow')}</a>`).join('')}</div>` : `<p class="evidence-note">${escape(t.evidencePending)}</p>`}</div></section>
  <section class="section next-project"><div class="container"><a href="${projectPath(other.id, lang)}" class="next-project-link"><span><small>${escape(t.otherProject)}</small><strong>${escape(other.name)}</strong></span>${icon('arrow')}</a></div></section>
  ${contact(lang)}`;
  return document(lang, body, `${project.name} | Huy Hoang ePortfolio`, p.description, projectPath(project.id, lang), project.id);
}
