// Paleta / abanico de servicios (Dolor → Servicio → Plan → Impacto)
// Ejes: strategy, finance, process, digital, follow

const AXES = [
  { key: "all", label: "Todos los ejes", colorVar: "--vb-navy" },
  { key: "strategy", label: "Gestión estratégica", colorVar: "--axis-strategy" },
  { key: "finance", label: "Finanzas y gobernanza", colorVar: "--axis-finance" },
  { key: "process", label: "Procesos y eficiencia", colorVar: "--axis-process" },
  { key: "digital", label: "Digitalización y datos", colorVar: "--axis-digital" },
  { key: "follow", label: "Seguimiento y decisiones", colorVar: "--axis-follow" },
];

const SERVICES = [
  {
    axis: "strategy",
    pain: "Falta de visión y prioridades claras",
    manifest: "Decisiones reactivas, “apagar fuegos”, objetivos difusos",
    service: "Diagnóstico integral inicial",
    plan: ["basic", "senior"],
    impact: "Claridad sobre situación actual y focos críticos",
  },
  {
    axis: "process",
    pain: "No saber dónde se pierde valor",
    manifest: "Procesos largos, retrabajos, costos ocultos",
    service: "Value Stream Analysis",
    plan: ["basic", "senior"],
    impact: "Identificación de desperdicios y oportunidades de eficiencia",
  },
  {
    axis: "finance",
    pain: "Información financiera poco clara",
    manifest: "No se entiende la rentabilidad real ni el flujo de efectivo",
    service: "Estructuración de estados financieros",
    plan: ["basic", "senior"],
    impact: "Visibilidad financiera para decidir con datos",
  },
  {
    axis: "finance",
    pain: "Falta de control del dinero",
    manifest: "Gastos fuera de presupuesto, sorpresas de liquidez",
    service: "Gobernanza y gestión presupuestal",
    plan: ["senior"],
    impact: "Control financiero y anticipación de riesgos",
  },
  {
    axis: "process",
    pain: "Procesos informales y dependientes de personas",
    manifest: "Errores recurrentes, baja escalabilidad",
    service: "Diseño y estandarización de procesos",
    plan: ["senior"],
    impact: "Reducción de dependencia del conocimiento tácito",
  },
  {
    axis: "digital",
    pain: "Datos inconsistentes o poco confiables",
    manifest: "Reportes que no cuadran, desconfianza en indicadores",
    service: "Análisis de calidad y veracidad de datos",
    plan: ["basic", "senior"],
    impact: "Datos confiables para decisiones estratégicas",
  },
  {
    axis: "strategy",
    pain: "No saber qué indicadores seguir",
    manifest: "KPIs inexistentes o irrelevantes",
    service: "Definición de KPIs / OKRs",
    plan: ["basic", "senior"],
    impact: "Enfoque en lo que realmente importa",
  },
  {
    axis: "digital",
    pain: "Digitalización desordenada",
    manifest: "Uso de herramientas sin impacto real",
    service: "Estrategia de digitalización",
    plan: ["basic", "senior"],
    impact: "Tecnología alineada a procesos y objetivos",
  },
  {
    axis: "follow",
    pain: "Dependencia excesiva del fundador",
    manifest: "Todas las decisiones pasan por una persona",
    service: "Sesiones Virtual Board (acompañamiento ejecutivo)",
    plan: ["basic", "senior"],
    impact: "Distribución de decisiones y reducción de riesgo",
  },
  {
    axis: "follow",
    pain: "Falta de seguimiento y continuidad",
    manifest: "Buenas ideas que no se ejecutan",
    service: "Acompañamiento continuo tipo C-Suite Virtual",
    plan: ["senior"],
    impact: "Ejecución sostenida y mejora continua",
  },
];

const state = {
  axis: "all",
  plan: "all",
  query: "",
};

function cssVar(name){
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function axisColor(axisKey){
  const axis = AXES.find(a => a.key === axisKey) || AXES[0];
  return cssVar(axis.colorVar);
}

function renderAxes(){
  const wrap = document.getElementById("axesBar");
  wrap.innerHTML = "";

  AXES.forEach(a => {
    const chip = document.createElement("button");
    chip.className = "chip" + (state.axis === a.key ? " is-active" : "");
    chip.type = "button";
    chip.dataset.axis = a.key;

    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = cssVar(a.colorVar);

    const label = document.createElement("span");
    label.textContent = a.label;

    chip.appendChild(dot);
    chip.appendChild(label);

    chip.addEventListener("click", () => {
      state.axis = a.key;
      render();
    });

    wrap.appendChild(chip);
  });
}

function planBadge(planArr){
  // Plan visible en la tarjeta: Básico / Senior / Ambos
  const hasB = planArr.includes("basic");
  const hasS = planArr.includes("senior");
  if (hasB && hasS) return { text: "Básico + Senior", cls: "" };
  if (hasS) return { text: "Senior", cls: "badge--senior" };
  return { text: "Básico", cls: "badge--basic" };
}

function matchesFilters(item){
  const axisOk = (state.axis === "all") ? true : item.axis === state.axis;

  const planOk = (state.plan === "all")
    ? true
    : item.plan.includes(state.plan);

  const q = state.query.trim().toLowerCase();
  const text = `${item.pain} ${item.manifest} ${item.service} ${item.impact}`.toLowerCase();
  const queryOk = q.length === 0 ? true : text.includes(q);

  return axisOk && planOk && queryOk;
}

function renderCards(){
  const grid = document.getElementById("cardsGrid");
  grid.innerHTML = "";

  const filtered = SERVICES.filter(matchesFilters);

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";

    const bar = document.createElement("div");
    bar.className = "card__bar";
    bar.style.background = axisColor(item.axis);

    const body = document.createElement("div");
    body.className = "card__body";

    const kicker = document.createElement("div");
    kicker.className = "card__kicker";

    const axisName = AXES.find(a => a.key === item.axis)?.label ?? item.axis;
    const axisTag = document.createElement("span");
    axisTag.className = "badge";
    axisTag.textContent = axisName;

    const pBadge = planBadge(item.plan);
    const planTag = document.createElement("span");
    planTag.className = `badge ${pBadge.cls}`.trim();
    planTag.textContent = pBadge.text;

    kicker.appendChild(axisTag);
    kicker.appendChild(planTag);

    const h3 = document.createElement("h3");
    h3.textContent = item.service;

    const pain = document.createElement("h4");
    pain.className = "card__pain";
    pain.textContent = item.pain;

    const meta = document.createElement("div");
    meta.className = "meta";

    meta.appendChild(metaRow("Cómo se identifica", item.manifest));
    meta.appendChild(metaRow("Impacto", item.impact));

    body.appendChild(kicker);
    body.appendChild(h3);
    body.appendChild(pain);
    body.appendChild(meta);

    card.appendChild(bar);
    card.appendChild(body);

    grid.appendChild(card);
  });

  // Empty state
  if (filtered.length === 0){
    const empty = document.createElement("div");
    empty.className = "note__box";
    empty.textContent = "No hay resultados con los filtros actuales. Prueba con otro eje, plan o búsqueda.";
    grid.appendChild(empty);
  }
}

function metaRow(label, value){
  const row = document.createElement("div");
  row.className = "meta__row";

  const l = document.createElement("div");
  l.className = "meta__label";
  l.textContent = label;

  const v = document.createElement("div");
  v.className = "meta__value";
  v.textContent = value;

  row.appendChild(l);
  row.appendChild(v);
  return row;
}

function bindPlanToggle(){
  document.querySelectorAll(".segmented__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".segmented__btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.plan = btn.dataset.plan;
      render();
    });
  });
}

function bindSearch(){
  const input = document.getElementById("searchInput");
  input.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderCards();
  });
}

function render(){
  renderAxes();
  renderCards();
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  bindPlanToggle();
  bindSearch();
  render();
});
