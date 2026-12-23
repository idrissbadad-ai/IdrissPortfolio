// ============================================================
// Ce fichier lit CONTENT (défini dans content.js) et construit
// le contenu de chaque page. Tu n'as normalement pas besoin
// d'y toucher. La nav/footer sont gérés dans nav.js.
// ============================================================

function el(tag, opts = {}, children = []) {
  const node = document.createElement(tag);
  if (opts.class) node.className = opts.class;
  if (opts.html) node.innerHTML = opts.html;
  if (opts.text) node.textContent = opts.text;
  if (opts.attrs) {
    for (const [k, v] of Object.entries(opts.attrs)) node.setAttribute(k, v);
  }
  children.forEach(c => c && node.appendChild(c));
  return node;
}

function slugify(str) {
  return str
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // retire les accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function renderProfile() {
  const p = CONTENT.profile;
  const fullName = `${p.firstName} ${p.lastName}`;

  document.querySelectorAll("[data-full-name]").forEach(n => n.textContent = fullName);
  document.querySelectorAll("[data-role]").forEach(n => n.textContent = p.role || "");
  document.querySelectorAll("[data-tagline]").forEach(n => { if (p.tagline) n.textContent = p.tagline; else n.style.display = "none"; });
  document.querySelectorAll("[data-about]").forEach(n => n.textContent = p.aboutText || "");
  document.querySelectorAll("[data-location]").forEach(n => { if (p.location) n.textContent = p.location; else n.style.display = "none"; });
  document.querySelectorAll("[data-email]").forEach(n => {
    n.textContent = p.email;
    n.setAttribute("href", `mailto:${p.email}`);
  });

  const linkedinEl = document.querySelector("[data-linkedin]");
  if (linkedinEl) {
    if (p.linkedin) { linkedinEl.href = p.linkedin; } else { linkedinEl.style.display = "none"; }
  }
  const githubEl = document.querySelector("[data-github]");
  if (githubEl) {
    if (p.github) { githubEl.href = p.github; } else { githubEl.style.display = "none"; }
  }
  const cvEl = document.querySelector("[data-cv]");
  if (cvEl) {
    if (p.cvFile) { cvEl.href = p.cvFile; } else { cvEl.style.display = "none"; }
  }

  const photoContainer = document.querySelector("[data-photo-container]");
  if (photoContainer) {
    if (p.photo) {
      photoContainer.appendChild(el("img", { class: "about-photo", attrs: { src: p.photo, alt: `Photo de ${fullName}` } }));
    } else {
      photoContainer.style.display = "none"; // pas de photo : on masque l'emplacement
    }
  }
}

function renderSkills() {
  const container = document.querySelector("[data-skills]");
  if (!container) return;

  CONTENT.skillCategories.forEach(cat => {
    const catBlock = el("div", { class: "skills-category" });
    catBlock.appendChild(el("div", { class: "skills-category-name", text: cat.category }));

    const list = el("ul", { class: "skill-list" });
    cat.items.forEach(item => {
      if (typeof item === "object" && item.link) {
        const li = el("li", { class: "skill-item skill-item--link" });
        li.appendChild(el("a", { text: item.name, attrs: { href: item.link, target: "_blank", rel: "noopener" } }));
        list.appendChild(li);
      } else {
        const name = typeof item === "object" ? item.name : item;
        list.appendChild(el("li", { class: "skill-item", text: name }));
      }
    });
    catBlock.appendChild(list);

    container.appendChild(catBlock);
  });
}

function renderFormations() {
  const container = document.querySelector("[data-formations]");
  if (!container || !CONTENT.formations) return;

  CONTENT.formations.forEach(f => {
    const item = el("div", { class: "timeline-item" });
    item.appendChild(el("div", { class: "timeline-period", text: f.periode }));

    const body = el("div");
    body.appendChild(el("div", { class: "timeline-title", text: f.diplome }));
    body.appendChild(el("div", { class: "timeline-org", text: `${f.etablissement} — ${f.lieu}` }));
    if (f.detail) body.appendChild(el("p", { class: "timeline-detail", text: f.detail }));
    item.appendChild(body);

    container.appendChild(item);
  });
}

function renderExperiences() {
  const container = document.querySelector("[data-experiences]");
  if (!container || !CONTENT.experiences) return;

  CONTENT.experiences.forEach(e => {
    const item = el("div", { class: "timeline-item" });
    item.appendChild(el("div", { class: "timeline-period", text: e.periode }));

    const body = el("div");
    body.appendChild(el("div", { class: "timeline-title", text: e.poste }));
    body.appendChild(el("div", { class: "timeline-org", text: e.entreprise }));
    if (e.description) body.appendChild(el("p", { class: "timeline-detail", text: e.description }));
    item.appendChild(body);

    container.appendChild(item);
  });
}

function renderVieAssociative() {
  const container = document.querySelector("[data-vie-associative]");
  const v = CONTENT.vieAssociative;
  if (!container || !v) return;

  const card = el("div", { class: "assoc-card" });

  const head = el("div", { class: "assoc-head" });
  head.appendChild(el("h3", { text: v.organisation }));
  head.appendChild(el("span", { class: "assoc-period", text: v.periode }));
  card.appendChild(head);

  card.appendChild(el("div", { class: "assoc-role", text: v.role }));

  if (v.missions && v.missions.length) {
    const list = el("ul", { class: "assoc-missions" });
    v.missions.forEach(m => list.appendChild(el("li", { text: m })));
    card.appendChild(list);
  }

  container.appendChild(card);
}

const CONTACT_ICONS = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
  location: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="16" height="16"><rect x="1" y="1" width="22" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="16" font-family="monospace" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">in</text></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polyline points="9 18 3 12 9 6"/><polyline points="15 6 21 12 15 18"/></svg>'
};

function renderContactInfo() {
  const container = document.querySelector("[data-contact]");
  const p = CONTENT.profile;
  if (!container) return;

  const items = [];
  if (p.phone) items.push({ icon: "phone", label: "Téléphone", value: p.phone, href: `tel:${p.phone.replace(/\s+/g, "")}` });
  if (p.email) items.push({ icon: "email", label: "Email", value: p.email, href: `mailto:${p.email}` });
  if (p.location) items.push({ icon: "location", label: "Localisation", value: p.location });
  if (p.linkedin) items.push({ icon: "linkedin", label: "LinkedIn", value: "Voir le profil →", href: p.linkedin });
  if (p.github) items.push({ icon: "github", label: "GitHub", value: "Voir le profil →", href: p.github });

  items.forEach(info => {
    const item = el("div", { class: "info-item" });

    const labelWrap = el("span", { class: "info-label" });
    labelWrap.appendChild(el("span", { class: "info-icon", html: CONTACT_ICONS[info.icon] }));
    labelWrap.appendChild(document.createTextNode(info.label));
    item.appendChild(labelWrap);

    if (info.href) {
      item.appendChild(el("a", {
        class: "info-value",
        text: info.value,
        attrs: { href: info.href, target: info.href.startsWith("http") ? "_blank" : "_self", rel: "noopener" }
      }));
    } else {
      item.appendChild(el("span", { class: "info-value", text: info.value }));
    }

    container.appendChild(item);
  });
}

function groupProjectsByCategory() {
  const groups = {};
  CONTENT.projects.forEach((proj, i) => {
    const key = proj.categorie || "non-classe";
    if (!groups[key]) groups[key] = [];
    groups[key].push({ ...proj, index: i });
  });
  return groups;
}

// ---------- Compétences ----------
function normalizeText(s) {
  return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").toLowerCase();
}

// Retrouve la compétence (B1.x) d'un intitulé "Compétence : sous-compétence"
function findCompetence(text) {
  if (typeof COMPETENCES === "undefined") return null;
  const main = normalizeText((text || "").split(" : ")[0]);
  return COMPETENCES.find(c => main.includes(c.mot)) || null;
}

// Compétences d'une réalisation, dans l'ordre B1.1 → B1.6, sans doublon
function projectCompetences(proj) {
  const found = (proj.competences || []).map(findCompetence).filter(Boolean);
  return COMPETENCES.filter(c => found.includes(c));
}

function projectsInScope() {
  const isStagePage = document.body.dataset.page === "stage";
  return CONTENT.projects
    .map((p, i) => ({ ...p, index: i }))
    .filter(p => !isStagePage || (p.categorie || "").startsWith("stage")); // page Réalisations : toutes les catégories, stage compris
}

// Lit le numéro d'étape au début d'une légende : "Étape 2 — Titre : texte", "Étape 2 : texte" ou "2- texte"
function parseStep(caption) {
  const m = (caption || "").match(/^\s*(?:Étape\s+(\d+)\s*([—:-])|(\d+)\s*-)\s*([\s\S]*)$/);
  if (!m) return null;
  let title = "", text = m[4];
  const cut = text.indexOf(" : ");
  if (m[2] === "—" && cut > 0) {
    title = text.slice(0, cut);
    text = text.slice(cut + 3);
  }
  return { num: m[1] || m[3], title, text: text.charAt(0).toUpperCase() + text.slice(1) };
}

// Au défilement : l'étape apparaît, son numéro s'allume, et l'étape en cours de lecture est mise en valeur
function initSteps(gallery) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) return;
  const blocks = [...gallery.querySelectorAll(".project-gallery-item")];
  gallery.classList.add("project-steps--animated");

  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-seen");
    seen.unobserve(e.target);
  }), { rootMargin: "0px 0px -12% 0px" });

  const current = new IntersectionObserver(entries => entries.forEach(e => {
    e.target.classList.toggle("is-current", e.isIntersecting);
  }), { rootMargin: "-45% 0px -54% 0px" });

  blocks.forEach(b => { seen.observe(b); current.observe(b); });
}

function renderProjectDetail() {
  const container = document.querySelector("[data-project-detail]");
  if (!container || !CONTENT.projects) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const index = CONTENT.projects.findIndex(p => slugify(p.title) === id);
  const proj = CONTENT.projects[index];

  if (!proj) {
    container.appendChild(el("p", { text: "Réalisation introuvable." }));
    return;
  }

  const catInfo = PROJECT_CATEGORIES.find(c => c.key === proj.categorie);
  document.title = `${proj.title} — Portfolio BTS SIO SLAM`;

  if (catInfo) container.appendChild(el("span", { class: "section-tag", text: catInfo.label }));
  container.appendChild(el("h1", { text: proj.title }));

  if (proj.context) container.appendChild(el("p", { class: "project-context", text: proj.context }));
  renderProjectContent(container, proj);
}

// Contenu d'une réalisation (page de détail et page Stage) : description, compétences, étapes, résumé
function renderProjectContent(container, proj) {
  if (proj.description) container.appendChild(el("p", { class: "project-detail-lead", text: proj.description }));

  // Compétences mobilisées : seulement les compétences (B1.x). Les sous-compétences sont sous chaque preuve.
  const detailComps = projectCompetences(proj);
  if (detailComps.length) {
    const box = el("div", { class: "detail-competences" });
    box.appendChild(el("span", { class: "project-competences-label", text: "Compétences mobilisées" }));
    detailComps.forEach(comp => {
      const head = el("div", { class: "detail-competence-head" });
      head.appendChild(el("span", { class: "comp-chip", text: comp.code }));
      head.appendChild(el("span", { class: "detail-competence-label", text: comp.label }));
      box.appendChild(head);
      // Option par réalisation : sousCompetencesEncadre: true affiche aussi les sous-compétences ici
      if (proj.sousCompetencesEncadre) {
        const subs = proj.competences
          .filter(c => findCompetence(c) === comp && c.includes(" : "))
          .map(c => c.split(" : ").slice(1).join(" : "));
        if (subs.length) {
          const list = el("ul", { class: "detail-competence-subs" });
          subs.forEach(s => list.appendChild(el("li", { text: s })));
          box.appendChild(list);
        }
      }
    });
    container.appendChild(box);
  }

  if (proj.stack && proj.stack.length) {
    const stackWrap = el("div", { class: "project-stack" });
    proj.stack.forEach(t => stackWrap.appendChild(el("span", { class: "tag", text: t })));
    container.appendChild(stackWrap);
  }

  if (proj.image) {
    container.appendChild(el("img", { class: "project-detail-image", attrs: { src: proj.image, alt: `Capture du projet ${proj.title}` } }));
  }

  if (proj.link || proj.repo) {
    const links = el("div", { class: "project-links" });
    if (proj.link) links.appendChild(el("a", { text: "Voir le compte →", attrs: { href: proj.link, target: "_blank", rel: "noopener" } }));
    if (proj.repo) links.appendChild(el("a", { text: "Code source →", attrs: { href: proj.repo, target: "_blank", rel: "noopener" } }));
    container.appendChild(links);
  }

  if (proj.gallery && proj.gallery.length) {
    const galleryClass = proj.galleryStyle === "compact" ? "project-gallery project-gallery--compact" : "project-gallery project-steps";
    const gallery = el("div", { class: galleryClass });
    proj.gallery.forEach(item => {
      if (!item.image) return;
      if (item.section) {
        // Séparation entre deux compétences : la frise s'arrête puis reprend sous le titre
        if (gallery.lastElementChild) gallery.lastElementChild.classList.add("is-section-end");
        const sep = el("div", { class: "step-section" });
        const sepHead = el("div", { class: "step-section-head" });
        sepHead.appendChild(el("span", { class: "comp-chip", text: item.section.code }));
        sepHead.appendChild(el("h2", { class: "step-section-title", text: item.section.titre }));
        sep.appendChild(sepHead);
        if (item.section.intro) sep.appendChild(el("p", { class: "step-section-intro", text: item.section.intro }));
        gallery.appendChild(sep);
      }
      const block = el("div", { class: "project-gallery-item" });
      const step = proj.galleryStyle === "compact" ? null : parseStep(item.caption);
      if (step) {
        block.classList.add("has-step");
        block.appendChild(el("span", { class: "step-badge", text: step.num, attrs: { "aria-hidden": "true" } }));
        const head = el("div", { class: "step-head" });
        head.appendChild(el("span", { class: "step-label", text: `Étape ${step.num}` }));
        if (step.title) head.appendChild(el("h2", { class: "step-title", text: step.title }));
        block.appendChild(head);
      }
      const img = el("img", { attrs: { src: item.image, alt: item.caption || proj.title } });
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => openLightbox(item.image, item.caption || proj.title));
      block.appendChild(img);
      if (item.caption) block.appendChild(el("p", { class: "project-gallery-caption", text: step ? step.text : item.caption }));
      // Sous-compétences prouvées par cette capture, ex. "B1.3 — Participer à l'évolution d'un site Web..."
      const subs = (item.competences || []).filter(s => s && s.trim());
      if (subs.length) {
        const subWrap = el("div", { class: "proof-competences" });
        subs.forEach(s => {
          const m = s.match(/^\s*(B\d\.\d)\s*[—:-]\s*(.*)$/);
          const row = el("div", { class: "proof-competence" });
          if (m) row.appendChild(el("span", { class: "comp-chip", text: m[1] }));
          row.appendChild(el("span", { text: m ? m[2] : s }));
          subWrap.appendChild(row);
        });
        block.appendChild(subWrap);
      }
      gallery.appendChild(block);
    });
    container.appendChild(gallery);
    if (proj.galleryStyle !== "compact") initSteps(gallery);
  }

  // Résumé en fin de page : la sous-compétence prouvée, puis les points clés
  const resumes = [].concat(proj.resume || []); // un seul résumé { } ou une liste [ { }, { } ]
  if (resumes.length) {
    const box = el("div", { class: "detail-competences detail-resume" });
    box.appendChild(el("span", { class: "project-competences-label", text: "En résumé" }));
    resumes.forEach(r => {
      const head = el("div", { class: "detail-competence-head" });
      head.appendChild(el("span", { class: "comp-chip", text: r.code }));
      head.appendChild(el("span", { class: "detail-competence-label", text: r.sousCompetence }));
      box.appendChild(head);
      const list = el("ul", { class: "detail-resume-points" });
      r.points.forEach(p => list.appendChild(el("li", { text: p })));
      box.appendChild(list);
    });
    container.appendChild(box);
  }
}

function renderProjects() {
  if (document.body.dataset.page === "stage") return; // les réalisations pro ne s'affichent pas sur la page stage
  const container = document.querySelector("[data-projects]");
  if (!container || !CONTENT.projects) return;

  container.replaceChildren();

  // Même présentation que le tableau de synthèse (page Rectorat) : réalisations en formation,
  // puis celles du stage qui complètent les compétences, dans l'ordre où elles sont écrites dans content.js.
  const sections = [{
    key: "formation",
    label: "Réalisations en cours de formation",
    // Les certifications gardent leur page, ouverte depuis « Mon profil », mais ne sont pas des réalisations
    items: projectsInScope().filter(p => !(p.categorie || "").startsWith("stage") && p.categorie !== "certification")
  }, {
    // Réalisations de stage marquées dansListe: true dans content.js
    key: "stage",
    label: "Réalisations en milieu professionnel en cours de première année",
    items: projectsInScope().filter(p => p.categorie === "stage-1ere-annee" && p.dansListe)
  }];
  let numero = 0; // la numérotation continue d'une partie à l'autre

  sections.forEach(cat => {
    const items = cat.items;
    if (!items || items.length === 0) return;

    const group = el("div", { class: "project-group", attrs: { id: `categorie-${cat.key}` } });
    const groupHead = el("div", { class: "section-head project-group-head" });
    groupHead.appendChild(el("h2", { text: cat.label }));
    group.appendChild(groupHead);

    items.forEach(proj => {
      const slug = slugify(proj.title);
      // Réalisation de stage : elle est présentée sur la page Stage, ouverte dans le même onglet
      const versStage = cat.key === "stage";
      const detailUrl = versStage ? "stage.html" : `realisation-detail.html?id=${slug}`;
      const linkAttrs = versStage ? { href: detailUrl } : { href: detailUrl, target: "_blank", rel: "noopener" };

      const card = el("div", { class: `project-card project-card--summary${versStage ? " project-card--link" : ""}`, attrs: { id: `projet-${slug}` } });

      card.appendChild(el("span", { class: "project-num", text: `Réalisation ${String(++numero).padStart(2, "0")}` }));

      const titleLink = el("a", { attrs: linkAttrs });
      titleLink.appendChild(el("h3", { text: proj.title }));
      card.appendChild(titleLink);

      if (proj.context) card.appendChild(el("div", { class: "project-context", text: proj.context }));

      // Étiquettes courtes (B1.x) ; le détail des sous-compétences est sur la page de la réalisation
      const comps = projectCompetences(proj);
      if (comps.length) {
        const compWrap = el("div", { class: "comp-chips" });
        comps.forEach(c => compWrap.appendChild(el("span", { class: "comp-chip", text: c.code, attrs: { title: c.label } })));
        card.appendChild(compWrap);
      }

      if (proj.stack && proj.stack.length) {
        const stackWrap = el("div", { class: "project-stack" });
        proj.stack.forEach(t => stackWrap.appendChild(el("span", { class: "tag", text: t })));
        card.appendChild(stackWrap);
      }

      card.appendChild(el("a", { class: "project-detail-link", text: "Voir le détail →", attrs: linkAttrs }));
      group.appendChild(card);
    });

    container.appendChild(group);
  });
}

function formatVeilleDate(dateStr) {
  const [year, month] = dateStr.split("-");
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];
  const idx = parseInt(month, 10) - 1;
  return `${months[idx] || month} ${year}`;
}

function renderVeille() {
  const container = document.querySelector("[data-veille]");
  if (!container) return;

  if (!CONTENT.veille || CONTENT.veille.length === 0) return;
  const sorted = [...CONTENT.veille].sort((a, b) => b.date.localeCompare(a.date));
  
  sorted.forEach(entry => {
    const item = el("div", { class: "veille-item" });
    item.appendChild(el("div", { class: "veille-date", text: formatVeilleDate(entry.date) }));

    const body = el("div");
    const titleNode = entry.url
      ? el("a", { text: entry.title, attrs: { href: entry.url, target: "_blank", rel: "noopener" } })
      : el("span", { text: entry.title });
    const titleWrap = el("div", { class: "veille-title" });
    titleWrap.appendChild(titleNode);
    body.appendChild(titleWrap);

    if (entry.source) body.appendChild(el("div", { class: "veille-source", text: entry.source }));
    body.appendChild(el("p", { text: entry.summary }));

    if (entry.tags && entry.tags.length) {
      const tagsWrap = el("div", { class: "veille-tags" });
      entry.tags.forEach(t => tagsWrap.appendChild(el("span", { class: "tag", text: t })));
      body.appendChild(tagsWrap);
    }

    item.appendChild(body);
    container.appendChild(item);
  });
}

function renderVeilleIntro() {
  const vi = CONTENT.veilleIntro;
  if (!vi) return;

  const presEl = document.querySelector("[data-veille-presentation]");
  if (presEl) presEl.textContent = vi.presentation;

  const whyEl = document.querySelector("[data-veille-pourquoi]");
  if (whyEl) whyEl.textContent = vi.pourquoi;

  const bornagesContainer = document.querySelector("[data-veille-bornages]");
  if (bornagesContainer && vi.bornages) {
    vi.bornages.forEach(b => {
      const card = el("div", { class: "content-card" });
      card.appendChild(el("h3", { text: b.title }));
      card.appendChild(el("p", { text: b.description }));
      bornagesContainer.appendChild(card);
    });
  }

  const outilsContainer = document.querySelector("[data-veille-outils]");
  if (outilsContainer && vi.outils) {
    vi.outils.forEach(o => {
      const card = el("div", { class: "content-card" });
      card.appendChild(el("h3", { text: o.name }));
      card.appendChild(el("p", { text: o.description }));
      if (o.url) {
        card.appendChild(el("a", { class: "card-link", text: "Voir la source →", attrs: { href: o.url, target: "_blank", rel: "noopener" } }));
      }
      outilsContainer.appendChild(card);
    });
  }

  const meoIntro = document.querySelector("[data-veille-mise-en-oeuvre-intro]");
  if (meoIntro && vi.miseEnOeuvre) meoIntro.textContent = vi.miseEnOeuvre.intro;

  const meoContainer = document.querySelector("[data-veille-mise-en-oeuvre]");
  if (meoContainer && vi.miseEnOeuvre && vi.miseEnOeuvre.points) {
    vi.miseEnOeuvre.points.forEach(p => {
      const card = el("div", { class: "content-card" });
      card.appendChild(el("h3", { text: p.title }));
      card.appendChild(el("p", { text: p.description }));
      meoContainer.appendChild(card);
    });
  }
}

function renderInfosPersonnelles() {
  const container = document.querySelector("[data-infos-perso]");
  if (!container || !CONTENT.infosPersonnelles) return;

  CONTENT.infosPersonnelles.forEach(info => {
    const item = el("div", { class: "info-item" });
    item.appendChild(el("span", { class: "info-label", text: info.label }));
    item.appendChild(el("span", { class: "info-value", text: info.value }));
    container.appendChild(item);
  });
}

let currentStageKey = "1ere-annee";

function renderStagePage() {
  const tabsContainer = document.querySelector("[data-stage-tabs]");
  const contentContainer = document.querySelector("[data-stage-content]");
  if (!tabsContainer || !contentContainer || !CONTENT.stages) return;

  const keys = Object.keys(CONTENT.stages);
  if (!keys.includes(currentStageKey)) currentStageKey = keys[0];

  tabsContainer.innerHTML = "";
  keys.forEach(key => {
    const btn = el("button", {
      class: `stage-tab${key === currentStageKey ? " active" : ""}`,
      text: CONTENT.stages[key].label,
      attrs: { type: "button" }
    });
    btn.addEventListener("click", () => {
      currentStageKey = key;
      renderStagePage();
    });
    tabsContainer.appendChild(btn);
  });

  contentContainer.innerHTML = "";
  const stage = CONTENT.stages[currentStageKey];
  if (!stage) return;

  if (stage.lieu || stage.periode) {
    const meta = el("div", { class: "stage-meta" });
    if (stage.lieu) meta.appendChild(el("span", { text: stage.lieu }));
    if (stage.periode) meta.appendChild(el("span", { text: stage.periode }));
    contentContainer.appendChild(meta);
  }

  // 1. INTRO / MISE EN CONTEXTE
  // 1. CONTEXTE (en premier)
  if (stage.intro) {
    const introWrap = el("div", { class: "stage-intro-grid" });

    const introBlock = el("div", { class: "stage-block stage-intro" });
    introBlock.appendChild(el("span", { class: "stage-block-tag", text: "Contexte" }));
    introBlock.appendChild(el("p", { text: stage.intro }));
    introWrap.appendChild(introBlock);

    if (stage.image) {
      const img = el("img", { class: "stage-intro-image", attrs: { src: stage.image, alt: stage.lieu || "Lieu du stage" } });
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => openLightbox(stage.image, stage.lieu || ""));
      introWrap.appendChild(img);
    }

    contentContainer.appendChild(introWrap);
  }

  // 2. PROBLÈME & SOLUTION
  if (stage.probleme || stage.solution) {
    const psGrid = el("div", { class: "stage-problem-solution" });
    if (stage.probleme) {
      const probBlock = el("div", { class: "stage-problem" });
      probBlock.appendChild(el("span", { class: "stage-block-tag", text: "Problème" }));
      probBlock.appendChild(el("p", { text: stage.probleme }));
      psGrid.appendChild(probBlock);
    }
    if (stage.solution) {
      const solBlock = el("div", { class: "stage-solution" });
      solBlock.appendChild(el("span", { class: "stage-block-tag", text: "Solution" }));
      solBlock.appendChild(el("p", { text: stage.solution }));
      psGrid.appendChild(solBlock);
    }
    contentContainer.appendChild(psGrid);
  }

  // 3. PARTIES DÉTAILLÉES
  function renderPartie(section) {
    const sectionEl = el("div", { class: "stage-section" });

    const head = el("div", { class: "section-head" });
    head.appendChild(el("h2", { text: section.title }));
    sectionEl.appendChild(head);

    if (section.intro) sectionEl.appendChild(el("p", { class: "stage-section-intro", text: section.intro }));

    // Cartes de texte (titre + paragraphe), sans image
    if (section.points && section.points.length) {
      const grid = el("div", { class: "stage-points" });
      section.points.forEach(p => {
        const card = el("div", { class: "content-card" });
        card.appendChild(el("h3", { text: p.title }));
        card.appendChild(el("p", { text: p.text }));
        if (p.link) card.appendChild(el("a", { class: "proof-link", text: (p.linkLabel || "Voir") + " →", attrs: { href: p.link } }));
        grid.appendChild(card);
      });
      sectionEl.appendChild(grid);
    }

    (section.items || []).forEach(item => {
      const itemEl = el("div", { class: "stage-item" });
      const itemBody = el("div", { class: "stage-item-body" });

      const itemImages = item.images && item.images.length ? item.images : (item.image ? [item.image] : []);
      if (item.compare && itemImages.length >= 2) {
        // Deux images côte à côte avec une flèche : la 2e est le résultat final
        const labels = item.labels || ["Avant", "Après"];
        const cmp = el("div", { class: "compare" });
        itemImages.slice(0, 2).forEach((src, i) => {
          if (i === 1) cmp.appendChild(el("div", { class: "compare-arrow", text: "→", attrs: { "aria-hidden": "true" } }));
          const fig = el("figure", { class: "compare-item" + (i === 1 ? " compare-item--final" : "") });
          const img = el("img", { attrs: { src, alt: `${labels[i]} — ${item.caption || section.title}` } });
          img.addEventListener("click", () => openLightboxGallery(itemImages, item.caption || section.title, i));
          fig.appendChild(img);
          fig.appendChild(el("figcaption", { text: labels[i] }));
          cmp.appendChild(fig);
        });
        itemBody.appendChild(cmp);
      } else if (itemImages.length) {
        const img = el("img", { attrs: { src: itemImages[0], alt: item.caption || section.title } });
        img.style.cursor = "zoom-in";
        img.addEventListener("click", () => openLightboxGallery(itemImages, item.caption || section.title, 0));
        itemBody.appendChild(img);
      }

      if (item.caption) itemBody.appendChild(el("p", { class: "stage-item-caption", text: item.caption }));

      // Bouton « Voir l'explication du code » (affiché seulement si l'item a un champ explication)
      if (item.explication && item.explication.length) {
        const points = Array.isArray(item.explication) ? item.explication : [item.explication];

        const toggle = el("button", {
          class: "explication-toggle",
          text: "Voir l'explication du code",
          attrs: { type: "button", "aria-expanded": "false" }
        });

        const panel = el("div", { class: "explication-panel" });
        panel.hidden = true;
        panel.appendChild(el("span", { class: "explication-title", text: "Explication du code" }));

        const list = el("ul", { class: "explication-list" });
        points.forEach(p => list.appendChild(el("li", { text: p })));
        panel.appendChild(list);

        toggle.addEventListener("click", () => {
          const open = panel.hidden;
          panel.hidden = !open;
          toggle.setAttribute("aria-expanded", String(open));
          toggle.textContent = open ? "Masquer l'explication" : "Voir l'explication du code";
        });

        itemBody.appendChild(toggle);
        itemBody.appendChild(panel);
      }

      if (item.competences && item.competences.length) {
        const compWrap = el("div", { class: "stage-item-competences" });
        item.competences.forEach(c => compWrap.appendChild(el("span", { class: "competence-pill", text: c })));
        itemBody.appendChild(compWrap);
      }

      itemEl.appendChild(itemBody);
      sectionEl.appendChild(itemEl);
    });

    contentContainer.appendChild(sectionEl);
  }
  (stage.parties || []).forEach(renderPartie);

  // RÉALISATION(S) DU STAGE : les mêmes que sur la page Réalisations (dansListe: true)
  CONTENT.projects
    .filter(p => p.categorie === `stage-${currentStageKey}` && p.dansListe)
    .forEach(proj => {
      const block = el("div", { class: "stage-section stage-project" });
      const head = el("div", { class: "section-head" });
      head.appendChild(el("h2", { text: proj.title }));
      block.appendChild(head);
      renderProjectContent(block, proj);
      contentContainer.appendChild(block);
    });

  // 4. COMPÉTENCES COMPLÉMENTAIRES
  if (stage.competencesComplementaires && stage.competencesComplementaires.length) {
    const extraBlock = el("div", { class: "stage-extra-skills" });
    const head = el("div", { class: "section-head" });
    head.appendChild(el("h2", { text: "Autres compétences mobilisées" }));
    extraBlock.appendChild(head);
    extraBlock.appendChild(el("p", { class: "stage-section-intro", text: "Compétences développées durant ce stage, en dehors du fil principal du projet présenté ci-dessus." }));

    const listWrap = el("div", { class: "stage-extra-skills-list" });
    stage.competencesComplementaires.forEach(c => {
      const text = typeof c === "string" ? c : c.text;
      const image = typeof c === "object" ? c.image : null;

      const item = el("div", { class: "extra-skill-item" });
      item.appendChild(el("span", { class: "competence-pill", text: text }));

      if (image) {
        const img = el("img", { class: "extra-skill-image", attrs: { src: image, alt: text } });
        img.style.cursor = "zoom-in";
        img.addEventListener("click", () => openLightbox(image, text));
        item.appendChild(img);
      }

      listWrap.appendChild(item);
    });
    extraBlock.appendChild(listWrap);

    contentContainer.appendChild(extraBlock);
  }

  // 5. CONCLUSION
  if (stage.conclusion) {
    const concBlock = el("div", { class: "stage-conclusion" });
    concBlock.appendChild(el("span", { class: "stage-block-tag", text: "Conclusion" }));
    if (Array.isArray(stage.conclusion)) {
      const list = el("ul", { class: "conclusion-list" });
      stage.conclusion.forEach(t => {
        const negatif = typeof t === "object" && t.negatif; // point négatif : icône orange
        list.appendChild(el("li", { class: negatif ? "conclusion-item--negatif" : "", text: typeof t === "object" ? t.text : t }));
      });
    concBlock.appendChild(list);
    } else {
      concBlock.appendChild(el("p", { text: stage.conclusion }));
    }
    contentContainer.appendChild(concBlock);
  }
}

function renderRectorat() {
  const r = CONTENT.rectorat;
  if (!r) return;

  const introEl = document.querySelector("[data-rectorat-intro]");
  if (introEl) introEl.textContent = r.introText;

  const infoContainer = document.querySelector("[data-rectorat-infos]");
  if (infoContainer && r.infos) {
    r.infos.forEach(info => {
      const item = el("div", { class: "info-item" });
      item.appendChild(el("span", { class: "info-label", text: info.label }));
      item.appendChild(el("span", { class: "info-value", text: info.value }));
      infoContainer.appendChild(item);
    });
  }

  const docsContainer = document.querySelector("[data-rectorat-docs]");
  if (docsContainer && r.documents) {
    const rendered = new Set();
    r.documents.forEach((doc, i) => {
      if (rendered.has(i)) return;

      if (doc.group) {
        const groupDocs = r.documents
          .map((d, idx) => ({ ...d, idx }))
          .filter(d => d.group === doc.group);
        groupDocs.forEach(d => rendered.add(d.idx));
        docsContainer.appendChild(buildDocPreviewGroup(groupDocs));
      } else if (doc.preview) {
        docsContainer.appendChild(buildDocPreviewCard(doc));
      } else {
        docsContainer.appendChild(buildDocRow(doc));
      }
    });
  }
}

function renderVeilleApercu() {
  const vi = CONTENT.veilleIntro;
  if (!vi) return;

  const themeEl = document.querySelector("[data-veille-apercu-theme]");
  if (themeEl && vi.theme) themeEl.textContent = vi.theme;

  const bornagesContainer = document.querySelector("[data-veille-apercu-bornages]");
  if (bornagesContainer && vi.bornages) {
    vi.bornages.forEach(b => {
      const card = el("div", { class: "content-card" });
      card.appendChild(el("h3", { text: b.title }));
      card.appendChild(el("p", { text: b.description }));
      bornagesContainer.appendChild(card);
    });
  }
}

function buildDocRow(doc) {
  const item = el("div", { class: "doc-item" });
  const text = el("div");
  text.appendChild(el("h3", { text: doc.title }));
  if (doc.description) text.appendChild(el("p", { text: doc.description }));
  item.appendChild(text);

  if (doc.file) {
    item.appendChild(el("a", {
      class: "btn btn-secondary",
      text: "Télécharger",
      attrs: { href: doc.file, target: "_blank", rel: "noopener" }
    }));
  } else {
    item.appendChild(el("span", { class: "tag", text: "À déposer" }));
  }

  return item;
}

function buildDocPreviewCard(doc) {
  const card = el("div", { class: "doc-preview-card" });
  card.appendChild(el("h3", { text: doc.title }));
  if (doc.description) card.appendChild(el("p", { class: "doc-preview-intro", text: doc.description }));

  const thumb = el("button", {
    class: "doc-preview-thumb",
    attrs: { type: "button", "aria-label": `Agrandir : ${doc.title}` }
  });
  thumb.appendChild(el("img", { attrs: { src: doc.preview, alt: `Aperçu — ${doc.title}` } }));
  thumb.appendChild(el("span", { class: "zoom-hint", text: "Cliquer pour agrandir" }));
  thumb.addEventListener("click", () => openLightbox(doc.preview, doc.title));
  card.appendChild(thumb);

  if (doc.file) {
    const dl = el("a", {
      class: "btn btn-secondary",
      text: "Télécharger le document",
      attrs: { href: doc.file, target: "_blank", rel: "noopener" }
    });
    card.appendChild(dl);
  }

  return card;
}

function buildDocPreviewGroup(docs) {
  const group = el("div", { class: "doc-preview-group" });
  docs.forEach(doc => {
    if (doc.preview) {
      group.appendChild(buildDocPreviewCard(doc));
    } else {
      group.appendChild(buildDocPlaceholderCard(doc));
    }
  });
  return group;
}

function buildDocPlaceholderCard(doc) {
  const card = el("div", { class: "doc-preview-card" });
  card.appendChild(el("h3", { text: doc.title }));
  if (doc.description) card.appendChild(el("p", { class: "doc-preview-intro", text: doc.description }));

  const box = el("div", { class: "doc-placeholder-box" });
  box.appendChild(el("span", { text: "À venir" }));
  card.appendChild(box);

  return card;
}

function ensureLightbox() {
  let overlay = document.querySelector(".lightbox-overlay");
  if (overlay) return overlay;

  overlay = el("div", { class: "lightbox-overlay", attrs: { role: "dialog", "aria-modal": "true" } });
  const closeBtn = el("button", { class: "lightbox-close", html: "&times;", attrs: { type: "button", "aria-label": "Fermer" } });
  const prevBtn = el("button", { class: "lightbox-nav lightbox-prev", html: "&larr;", attrs: { type: "button", "aria-label": "Image précédente" } });
  const nextBtn = el("button", { class: "lightbox-nav lightbox-next", html: "&rarr;", attrs: { type: "button", "aria-label": "Image suivante" } });
  const counter = el("div", { class: "lightbox-counter" });
  const img = el("img", { attrs: { alt: "" } });

  overlay.appendChild(closeBtn);
  overlay.appendChild(prevBtn);
  overlay.appendChild(img);
  overlay.appendChild(nextBtn);
  overlay.appendChild(counter);
  document.body.appendChild(overlay);

  const close = () => {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  };
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
  });

  prevBtn.addEventListener("click", () => {
    if (!overlay._images) return;
    overlay._index = (overlay._index - 1 + overlay._images.length) % overlay._images.length;
    updateLightboxImage(overlay);
  });
  nextBtn.addEventListener("click", () => {
    if (!overlay._images) return;
    overlay._index = (overlay._index + 1) % overlay._images.length;
    updateLightboxImage(overlay);
  });

  return overlay;
}

function updateLightboxImage(overlay) {
  const img = overlay.querySelector("img");
  const counter = overlay.querySelector(".lightbox-counter");
  const prevBtn = overlay.querySelector(".lightbox-prev");
  const nextBtn = overlay.querySelector(".lightbox-next");
  const images = overlay._images;
  const index = overlay._index;

  img.src = images[index].src;
  img.alt = images[index].alt || "";

  const hasMultiple = images.length > 1;
  counter.textContent = hasMultiple ? `${index + 1} / ${images.length}` : "";
  counter.style.display = hasMultiple ? "block" : "none";
  prevBtn.hidden = !hasMultiple;
  nextBtn.hidden = !hasMultiple;
}

function openLightboxGallery(images, alt, startIndex = 0) {
  const overlay = ensureLightbox();
  overlay._images = images.map(src => ({ src, alt }));
  overlay._index = startIndex;
  updateLightboxImage(overlay);
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function openLightbox(src, alt) {
  openLightboxGallery([src], alt, 0);
}

function initFooterYear() {
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
}

function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".project-card, .timeline-item, .content-card, .assoc-card, .doc-preview-card, .doc-item, .veille-item, .skills-category, .info-item"
  );
  if (!("IntersectionObserver" in window) || targets.length === 0) return;

  targets.forEach(t => t.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  targets.forEach(t => observer.observe(t));
}

// Ordre des blocs de la page « Mon profil » :
// présentation → formation → compétences → veille → parcours pro → vie associative.
// Les blocs sont déplacés dans la page après leur construction (le HTML n'a pas besoin de changer).
function reorderProfilePage() {
  const main = document.querySelector("main");
  if (!main) return;

  // Remonte jusqu'au bloc qui est un enfant direct de <main>
  const blockOf = (selector) => {
    let n = document.querySelector(selector);
    if (!n) return null;
    while (n && n.parentElement !== main) n = n.parentElement;
    return n || null;
  };

  const intro = blockOf("[data-infos-perso]") || blockOf("[data-photo-container]");
  const wanted = [
    blockOf("[data-formations]"),
    blockOf("[data-skills]"),
    blockOf("[data-veille-apercu-theme], [data-veille-apercu-bornages]"),
    blockOf("[data-experiences]"),
    blockOf("[data-vie-associative]")
  ];
  if (!intro) return;

  // On ne garde que les blocs présents, distincts les uns des autres et distincts de l'intro
  const blocks = [];
  wanted.forEach(b => { if (b && b !== intro && !blocks.includes(b)) blocks.push(b); });
  if (!blocks.length) return;

  let anchor = intro;
  blocks.forEach(b => {
    anchor.after(b);
    anchor = b;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderFooter();
  renderProfile();
  renderInfosPersonnelles();
  renderFormations();
  renderExperiences();
  renderSkills();
  renderVieAssociative();
  renderContactInfo();

  renderProjects();
  renderProjectDetail();
  renderVeilleIntro();
  renderVeille();
  renderRectorat();
  renderStagePage();
  renderVeilleApercu();
  reorderProfilePage();
  initNavToggle();
  initScrollTopButton();
  initFooterYear();
  initScrollReveal();
});