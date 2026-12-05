(() => {
  "use strict";

  const $ = (selector, el = document) => el.querySelector(selector);
  const $$ = (selector, el = document) => [...el.querySelectorAll(selector)];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  const DATA = window.EVALUACION || { sections: [] };
  const state = { sectionId: null, filter: "all" };

  function sectionById(id) {
    return DATA.sections.find(section => section.id === id) || DATA.sections[0];
  }

  function countQuestions(section) {
    let total = 0;
    (section.exams || []).forEach(exam => {
      (exam.variants || []).forEach(variant => {
        total += (variant.theory || []).length + (variant.practice || []).length;
      });
    });
    return total;
  }

  function countVariants(section) {
    let total = 0;
    (section.exams || []).forEach(exam => { total += (exam.variants || []).length; });
    return total;
  }

  function tagsHTML(tags, extraClass = "") {
    return (tags || []).map(tag => `<span class="exam-tag ${extraClass}">${tag}</span>`).join("");
  }

  function classesHTML(classes) {
    if (!classes || !classes.length) return "";
    return `
      <div class="exam-classes">
        <span class="mini-label">Para repasar</span>
        <div class="exam-class-links">
          ${classes.map(item => `<a class="exam-class-link" href="${item.href}">${item.label} →</a>`).join("")}
        </div>
      </div>
    `;
  }

  function incisosHTML(incisos) {
    if (!incisos || !incisos.length) return "";
    return `
      <div class="exam-incisos">
        <span class="mini-label">Resolución inciso por inciso</span>
        ${incisos.map(item => `
          <div class="exam-inciso">
            <span class="inciso-label">${item.label}</span>
            <div class="inciso-body">
              <p class="inciso-ask">${item.ask}</p>
              <div class="inciso-answer">${item.answer}</div>
              ${item.code ? `<pre class="inciso-code"><code>${esc(item.code)}</code></pre>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function questionHTML(question, type) {
    const tags = question.tags || [];
    return `
      <details class="exam-q" id="${question.id}" data-type="${type}" data-tags="${esc(tags.join(" "))}">
        <summary class="exam-q-head">
          <span class="exam-q-num">${question.num}</span>
          <span class="exam-q-main">
            <span class="exam-q-title">${question.title}</span>
            <span class="exam-q-tags">${tagsHTML(tags)}</span>
          </span>
          <span class="exam-q-more">Ver respuesta</span>
        </summary>
        <div class="exam-q-body">
          <div class="exam-statement">${question.statement}</div>
          ${question.dataset ? `<div class="exam-dataset"><span class="mini-label">Base de datos</span><code>${question.dataset}</code></div>` : ""}
          <div class="exam-answer">
            <span class="mini-label">Respuesta</span>
            ${question.answer}
          </div>
          ${question.guide && question.guide.length ? `
            <div class="exam-guide">
              <span class="mini-label">Cómo resolverla</span>
              <ol>${question.guide.map(step => `<li>${step}</li>`).join("")}</ol>
            </div>
          ` : ""}
          ${incisosHTML(question.incisos)}
          ${classesHTML(question.classes)}
          ${question.source ? `<div class="exam-source"><b>Fuente:</b> ${question.source}</div>` : ""}
        </div>
      </details>
    `;
  }

  function variantHTML(variant, examId) {
    const theory = variant.theory || [];
    const practice = variant.practice || [];
    return `
      <section class="exam-variant" id="${variant.id}">
        <div class="exam-variant-head">
          <span class="tag">${variant.name}</span>
          <h3>${variant.name === "Teoría" || variant.name === "Práctica" ? variant.name : "Preguntas de " + variant.name.toLowerCase()}</h3>
          <span class="exam-variant-count">${theory.length + practice.length} preguntas</span>
        </div>
        ${theory.length ? `
          <div class="exam-group">
            <div class="exam-group-head"><span class="exam-group-label">Teoría</span><span>${theory.length} preguntas</span></div>
            ${theory.map(question => questionHTML(question, "teoria")).join("")}
          </div>
        ` : ""}
        ${practice.length ? `
          <div class="exam-group">
            <div class="exam-group-head"><span class="exam-group-label">Práctica</span><span>${practice.length} ejercicios</span></div>
            ${practice.map(question => questionHTML(question, "practica")).join("")}
          </div>
        ` : ""}
      </section>
    `;
  }

  function examHTML(exam) {
    return `
      <section class="exam-block" id="${exam.id}">
        <header class="exam-head">
          <div>
            <div class="exam-date">${exam.date}</div>
            <h2>${exam.title}</h2>
            <p class="exam-note">${exam.note || ""}</p>
          </div>
          <div class="exam-head-meta">
            <span class="exam-badge">${exam.variants.length} ${exam.variants.length === 1 ? "variante" : "variantes"}</span>
            <span class="exam-badge">${exam.source ? "Con guía" : ""}</span>
          </div>
        </header>
        <div class="exam-source-strip">${exam.source || ""}</div>
        ${exam.variants.map(variant => variantHTML(variant, exam.id)).join("")}
      </section>
    `;
  }

  function sectionPage(section) {
    const questions = countQuestions(section);
    const variants = countVariants(section);
    return `
      <div class="eval-page" data-eval-page="${section.id}">
        <section class="hero eval-hero">
          <div>
            <div class="eyebrow">Evaluación · ${section.label}</div>
            <h1>${section.title}</h1>
            <p class="lead">${section.lead}</p>
            <div class="hero-meta">
              <span class="pill teal">${section.scope}</span>
              <span class="pill">${section.exams.length} ${section.exams.length === 1 ? "examen" : "exámenes"}</span>
              <span class="pill">${variants} variantes</span>
              <span class="pill">${questions} preguntas</span>
            </div>
          </div>
          <aside class="question-card eval-question-card">
            <span class="mini-label">Cómo usar esta sección</span>
            <p>Leé la pregunta, intentá responderla sin mirar y recién después abrí la guía. Cada respuesta enlaza la clase exacta que hay que repasar.</p>
          </aside>
        </section>

        <nav class="eval-tabs" aria-label="Instancias de evaluación">
          ${DATA.sections.map(item => `
            <button class="eval-tab ${item.id === section.id ? "active" : ""}" data-eval-section="${item.id}" type="button">
              <span>${item.short}</span>${item.label}
            </button>
          `).join("")}
        </nav>

        <div class="eval-intro">
          <p>${section.intro}</p>
        </div>

        <section class="eval-toolbar" aria-label="Herramientas de estudio">
          <div class="eval-filter" role="group" aria-label="Filtrar preguntas">
            <button class="eval-filter-btn active" data-eval-filter="all" type="button">Todo</button>
            <button class="eval-filter-btn" data-eval-filter="teoria" type="button">Teoría</button>
            <button class="eval-filter-btn" data-eval-filter="practica" type="button">Práctica</button>
          </div>
          <div class="eval-actions">
            <button class="eval-action" data-eval-expand="all" type="button">Abrir todas</button>
            <button class="eval-action" data-eval-expand="none" type="button">Cerrar todas</button>
          </div>
        </section>

        <div class="eval-layout">
          <aside class="eval-side">
            <section class="eval-side-card">
              <span class="mini-label">Checklist de examen</span>
              <ul class="check-list">
                ${section.checklist.map(item => `<li>${item}</li>`).join("")}
              </ul>
            </section>
            <section class="eval-side-card">
              <span class="mini-label">Mapa de temas</span>
              <div class="eval-topic-map">
                ${section.map.map(item => `
                  <div class="eval-topic">
                    <span class="eval-topic-n">${item.n}</span>
                    <div><b>${item.href ? `<a href="${item.href}">${item.title}</a>` : item.title}</b><p>${item.text}</p></div>
                  </div>
                `).join("")}
              </div>
            </section>
            <section class="eval-side-card eval-side-note">
              <span class="mini-label">Criterio de orden</span>
              <p>Las preguntas se transcriben respetando el orden del examen. La guía de cada una se ordena según el hilo de la clase: modelo, supuesto, estimación, contraste e interpretación.</p>
            </section>
          </aside>

          <div class="eval-exams">
            ${section.exams.map(examHTML).join("")}
          </div>
        </div>

        <footer class="app-footer">
          Evaluación · ${section.label} · Preguntas de evaluaciones reales y guías elaboradas para este cuaderno. Las respuestas no reemplazan la corrección de la cátedra.
        </footer>
      </div>
    `;
  }

  function applyFilter(container, filter) {
    state.filter = filter;
    $$(".eval-filter-btn", container).forEach(button => {
      button.classList.toggle("active", button.dataset.evalFilter === filter);
    });
    $$(".exam-q", container).forEach(question => {
      question.hidden = filter !== "all" && question.dataset.type !== filter;
    });
    $$(".exam-group", container).forEach(group => {
      const visible = $$(".exam-q", group).some(question => !question.hidden);
      group.hidden = !visible;
    });
    $$(".exam-variant", container).forEach(variant => {
      const visible = $$(".exam-group", variant).some(group => !group.hidden);
      variant.hidden = !visible;
    });
    $$(".exam-block", container).forEach(block => {
      const visible = $$(".exam-variant", block).some(variant => !variant.hidden);
      block.hidden = !visible;
    });
  }

  function expandAll(container, open) {
    $$(".exam-q", container).forEach(question => { question.open = open; });
  }

  function bind(container) {
    if (container.dataset.evalBound === "1") return;
    container.dataset.evalBound = "1";
    container.addEventListener("click", event => {
      const tab = event.target.closest("[data-eval-section]");
      if (tab) {
        const id = tab.dataset.evalSection;
        if (id && id !== state.sectionId) {
          location.hash = `evaluacion/${id}`;
        }
        return;
      }
      const filter = event.target.closest("[data-eval-filter]");
      if (filter) {
        applyFilter(container, filter.dataset.evalFilter);
        return;
      }
      const expand = event.target.closest("[data-eval-expand]");
      if (expand) {
        expandAll(container, expand.dataset.evalExpand === "all");
        return;
      }
    });
  }

  function render(sectionId) {
    const section = sectionById(sectionId);
    if (!section) return;
    state.sectionId = section.id;
    const container = $("#app");
    if (!container) return;
    container.innerHTML = sectionPage(section);
    bind(container);
    applyFilter(container, state.filter);
    const crumbClass = $("#crumbClass");
    const crumbTab = $("#crumbTab");
    if (crumbClass) crumbClass.textContent = "Evaluación";
    if (crumbTab) crumbTab.textContent = section.label;
    $$("[data-eval-id]").forEach(link => {
      link.classList.toggle("active", link.dataset.evalId === section.id);
    });
    const count = $("#courseCount");
    const progress = $("#courseProgress");
    const status = $("#courseStatus");
    if (count) count.textContent = "EV";
    if (progress) progress.style.width = "100%";
    if (status) status.textContent = "Evaluación";
    document.title = `Evaluación · ${section.label} · Econometría I`;
    window.scrollTo(0, 0);
  }

  window.Evaluacion = {
    render,
    sections: DATA.sections,
    getSection: sectionById
  };
})();
