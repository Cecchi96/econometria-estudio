/*
 * board.js — modo pizarrón.
 *
 * Dibuja a mano sobre la columna de Teoría con una capa vectorial que sigue
 * el rectángulo visible de la lectura. Cuando el modo está apagado la capa
 * queda visible pero con pointer-events:none, así los laboratorios y los
 * enlaces vuelven a responder normalmente.
 */
(() => {
  "use strict";

  const PREFIX = "eco-board-v1";
  const HINT_KEY = "eco-board-hint-v2";
  const SETTINGS_KEY = "eco-board-settings-v1";
  const MAX_UNDO = 50;
  const WIDTHS = {
    pen: [1.8, 2.8, 4.2],
    highlight: [12, 18, 26],
    eraser: [14, 26, 40]
  };

  const PALETTES = {
    pen: [
      { key: "ink", label: "Tinta", light: "#21403b", dark: "#e9f2ed", swatch: "#21403b", swatchDark: "#e9f2ed" },
      { key: "red", label: "Rojo", light: "#b2433a", dark: "#f08a76", swatch: "#b2433a", swatchDark: "#f08a76" },
      { key: "ochre", label: "Ocre", light: "#a9741c", dark: "#e0a75c", swatch: "#a9741c", swatchDark: "#e0a75c" },
      { key: "blue", label: "Azul", light: "#2a6a94", dark: "#8fc7e8", swatch: "#2a6a94", swatchDark: "#8fc7e8" }
    ],
    highlight: [
      { key: "yellow", label: "Amarillo", light: "#f4d98d", dark: "#f4d98d", swatch: "#f4d98d", swatchDark: "#f4d98d" },
      { key: "green", label: "Verde", light: "#bfe0cf", dark: "#bfe0cf", swatch: "#bfe0cf", swatchDark: "#bfe0cf" },
      { key: "sky", label: "Celeste", light: "#c9e3f2", dark: "#c9e3f2", swatch: "#c9e3f2", swatchDark: "#c9e3f2" },
      { key: "rose", label: "Rosa", light: "#f3cdd6", dark: "#f3cdd6", swatch: "#f3cdd6", swatchDark: "#f3cdd6" }
    ]
  };

  const ICONS = {
    pen: '<path d="M4 20.5 8.6 19 19 8.6a2.1 2.1 0 0 0-3-3L5.6 16 4 20.5Z"/><path d="m14.5 5.5 4 4"/>',
    highlight: '<path d="m5 15 7-7 3 3-7 7H5v-3Z"/><path d="m12 5 2-2 4 4-2 2"/><path d="M4 21h16"/>',
    eraser: '<path d="m4 16 9-9a2.1 2.1 0 0 1 3 0l3 3a2.1 2.1 0 0 1 0 3l-7 7H8l-4-4Z"/><path d="M9 21h11"/>',
    straight: '<path d="M5 19 19 5"/><circle cx="4.2" cy="19.8" r="1.3" fill="currentColor" stroke="none"/><circle cx="19.8" cy="4.2" r="1.3" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/><path d="M12 15v2"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 6.7-1.4"/><path d="M12 15v2"/>',
    settings: '<path d="M4 7h10M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2M10 17h10"/><circle cx="8" cy="17" r="2"/><path d="M4 12h16"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h9a7 7 0 0 1 0 14h-3"/>',
    redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9h-9a7 7 0 0 0 0 14h3"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>'
  };

  const $ = (selector, el = document) => el.querySelector(selector);
  const $$ = (selector, el = document) => [...el.querySelectorAll(selector)];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
  const isTouchDevice = () => Boolean(
    (navigator.maxTouchPoints || 0) > 0 ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)
  );

  const state = {
    active: false,
    classId: null,
    reading: null,
    layer: null,
    canvas: null,
    ctx: null,
    toolbar: null,
    resizeObserver: null,
    geometryRaf: 0,
    tool: "pen",
    colors: { pen: "ink", highlight: "yellow" },
    widths: { pen: 1, highlight: 1, eraser: 1 },
    straight: false,
    settingsOpen: false,
    settingsPanel: null,
    settings: {
      smoothing: 0.35,
      pressure: 0.6,
      locked: isTouchDevice()
    },
    strokes: [],
    undoStack: [],
    redoStack: [],
    docW: 0,
    docH: 0,
    dpr: 1,
    drawing: null,
    penActive: false,
    scrollLock: null,
    panning: null,
    touchIds: new Set(),
    touchPoints: new Map(),
    panRaf: 0,
    momentumRaf: 0,
    panScrollRestore: null,
    saveTimer: null,
    quotaWarned: false,
    hintSeen: false
  };

  const boundsCache = new WeakMap();

  // ---------- utilidades ----------

  function icon(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function toast(message, actionLabel, action) {
    if (window.EcoApp && typeof window.EcoApp.toast === "function") {
      window.EcoApp.toast(message, actionLabel, action);
      return;
    }
    const el = document.getElementById("toast");
    if (!el) return;
    el.innerHTML = `<span>${message.replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]))}</span>`;
    el.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => el.classList.remove("show"), 4200);
  }

  function colorValue(key) {
    for (const palette of [PALETTES.pen, PALETTES.highlight]) {
      const item = palette.find(entry => entry.key === key);
      if (item) return isDark() ? item.dark : item.light;
    }
    return isDark() ? "#e9f2ed" : "#21403b";
  }

  function currentWidth(tool) {
    const list = WIDTHS[tool] || WIDTHS.pen;
    return list[clamp(state.widths[tool] ?? 1, 0, list.length - 1)];
  }

  function currentColor() {
    if (state.tool === "eraser") return "ink";
    return state.colors[state.tool] || "ink";
  }

  function loadSettings() {
    const defaults = state.settings;
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      if (Number.isFinite(Number(saved.smoothing))) {
        defaults.smoothing = clamp(Number(saved.smoothing), 0, 1);
      }
      if (typeof saved.pressure === "boolean") {
        defaults.pressure = saved.pressure ? 0.6 : 0;
      } else if (Number.isFinite(Number(saved.pressure))) {
        defaults.pressure = clamp(Number(saved.pressure), 0, 1);
      }
      if (typeof saved.locked === "boolean") defaults.locked = saved.locked;
    } catch (error) {
      console.warn("[pizarrón] no se pudieron leer los ajustes.", error);
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch (error) {}
  }

  function normalizePressure(event) {
    const value = Number(event.pressure);
    if (!Number.isFinite(value) || value <= 0) return 0.5;
    return clamp(value, 0.05, 1);
  }

  function smoothPoint(raw, last, smoothing) {
    if (!last || smoothing <= 0) return raw;
    const alpha = 1 - smoothing * 0.75;
    return {
      x: last.x + (raw.x - last.x) * alpha,
      y: last.y + (raw.y - last.y) * alpha
    };
  }

  function pressureWidth(stroke, pressure) {
    if (stroke.t !== "pen" || !state.settings.pressure) return stroke.s;
    const value = Number.isFinite(Number(pressure)) ? clamp(Number(pressure), 0.05, 1) : 0.5;
    const gain = clamp(Number(state.settings.pressure) || 0, 0, 1);
    const factor = clamp(1 + (value - 0.5) * 1.1 * gain, 0.5, 1.6);
    return stroke.s * factor;
  }

  // ---------- almacenamiento local ----------

  function storageKey() {
    return `${PREFIX}:${state.classId}:teoria`;
  }

  function normalizeStroke(stroke) {
    return {
      t: ["pen", "hl", "er"].includes(stroke.t) ? stroke.t : "pen",
      c: typeof stroke.c === "string" ? stroke.c : "ink",
      s: Number(stroke.s) || 2.8,
      p: stroke.p.map(point => {
        const normalized = [Number(point[0]), Number(point[1])];
        if (point.length > 2 && Number.isFinite(Number(point[2]))) normalized.push(clamp(Number(point[2]), 0.05, 1));
        return normalized;
      })
    };
  }

  function isValidStroke(stroke) {
    return Boolean(
      stroke &&
      Array.isArray(stroke.p) &&
      stroke.p.length &&
      stroke.p.every(point => Array.isArray(point) && Number.isFinite(Number(point[0])) && Number.isFinite(Number(point[1])))
    );
  }

  function loadDoc() {
    state.strokes = [];
    state.undoStack = [];
    state.redoStack = [];
    state.docW = 0;
    state.docH = 0;
    if (!state.classId) return;
    try {
      const raw = localStorage.getItem(storageKey());
      if (!raw) return;
      const doc = JSON.parse(raw);
      if (!doc || !Array.isArray(doc.strokes)) return;
      state.strokes = doc.strokes.filter(isValidStroke).map(normalizeStroke);
      state.docW = Number(doc.w) || 0;
      state.docH = Number(doc.h) || 0;
    } catch (error) {
      console.warn("[pizarrón] no se pudieron leer las marcas.", error);
    }
  }

  function saveNow() {
    if (!state.classId) return;
    try {
      localStorage.setItem(storageKey(), JSON.stringify({
        v: 1,
        w: state.docW,
        h: state.docH,
        strokes: state.strokes,
        updatedAt: new Date().toISOString()
      }));
    } catch (error) {
      if (!state.quotaWarned) {
        state.quotaWarned = true;
        toast("No se pudieron guardar las marcas: el almacenamiento está lleno.");
      }
      console.warn("[pizarrón] no se pudieron guardar las marcas.", error);
    }
  }

  function saveSoon() {
    if (!state.classId) return;
    if (state.saveTimer) clearTimeout(state.saveTimer);
    state.saveTimer = setTimeout(() => {
      state.saveTimer = null;
      saveNow();
    }, 350);
  }

  function flushSave() {
    if (state.saveTimer) {
      clearTimeout(state.saveTimer);
      state.saveTimer = null;
    }
    saveNow();
  }

  // ---------- tamaño del lienzo ----------

  function scheduleCanvasSize() {
    if (state.geometryRaf) return;
    state.geometryRaf = requestAnimationFrame(() => {
      state.geometryRaf = 0;
      syncCanvasSize();
    });
  }

  function computeDpr(width, height) {
    const device = Math.min(window.devicePixelRatio || 1, 2);
    const maxPixels = 12000000;
    const area = Math.max(1, width * height);
    return Math.max(1, Math.min(device, Math.sqrt(maxPixels / area)));
  }

  function syncCanvasSize(force = false) {
    const reading = state.reading;
    const layer = state.layer;
    const canvas = state.canvas;
    if (!reading || !layer || !canvas || !reading.isConnected) return;

    const rect = reading.getBoundingClientRect();
    if (!rect.width) return;

    const docW = Math.round(rect.width);
    const docH = Math.max(1, Math.round(reading.scrollHeight || rect.height));
    const dpr = computeDpr(docW, docH);
    const pixelW = Math.max(1, Math.round(docW * dpr));
    const pixelH = Math.max(1, Math.round(docH * dpr));

    if (!force && docW === state.docW && docH === state.docH && canvas.width === pixelW && canvas.height === pixelH) {
      return;
    }

    if (state.docW > 0 && docW > 0 && Math.abs(docW - state.docW) > 1) {
      const scaleX = docW / state.docW;
      eachStroke(stroke => {
        stroke.p = stroke.p.map(point => {
          const scaled = [point[0] * scaleX, point[1]];
          if (point.length > 2) scaled.push(point[2]);
          return scaled;
        });
        stroke.s = Math.max(1, stroke.s * scaleX);
        boundsCache.delete(stroke);
      });
      if (state.strokes.length) saveSoon();
    }

    state.docW = docW;
    state.docH = docH;
    state.dpr = dpr;

    canvas.width = pixelW;
    canvas.height = pixelH;
    canvas.style.width = `${docW}px`;
    canvas.style.height = `${docH}px`;

    redraw();
  }

  function observeSize(reading) {
    if (state.resizeObserver) state.resizeObserver.disconnect();
    if (!window.ResizeObserver) return;
    state.resizeObserver = new ResizeObserver(scheduleCanvasSize);
    state.resizeObserver.observe(reading);
  }

  // ---------- dibujo vectorial ----------

  function eachStroke(fn) {
    const seen = new Set();
    const walk = list => {
      list.forEach(stroke => {
        if (seen.has(stroke)) return;
        seen.add(stroke);
        fn(stroke);
      });
    };
    walk(state.strokes);
    state.undoStack.forEach(walk);
    state.redoStack.forEach(walk);
  }

  function boundsOf(stroke) {
    const cached = boundsCache.get(stroke);
    if (cached) return cached;
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    stroke.p.forEach(([x, y]) => {
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    });
    const pad = stroke.s * 0.8 + 2;
    const bounds = { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad };
    boundsCache.set(stroke, bounds);
    return bounds;
  }

  function hasPressureData(points) {
    return points.some(point => point.length > 2 && Number.isFinite(Number(point[2])));
  }

  function applyStrokeStyle(ctx, stroke) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (stroke.t === "er") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.fillStyle = "rgba(0,0,0,1)";
    } else {
      ctx.globalCompositeOperation = "source-over";
      const color = colorValue(stroke.c);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.globalAlpha = stroke.t === "hl" ? (isDark() ? 0.28 : 0.48) : 1;
    }
    ctx.lineWidth = stroke.s;
  }

  function drawSmoothStroke(ctx, stroke) {
    const points = stroke.p;
    if (points.length === 1) {
      ctx.beginPath();
      ctx.arc(points[0][0], points[0][1], Math.max(0.6, stroke.s / 2), 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length - 1; index++) {
      const next = points[index + 1];
      const midX = (points[index][0] + next[0]) / 2;
      const midY = (points[index][1] + next[1]) / 2;
      ctx.quadraticCurveTo(points[index][0], points[index][1], midX, midY);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last[0], last[1]);
    ctx.stroke();
  }

  function drawPressureStroke(ctx, stroke) {
    const points = stroke.p;
    if (points.length === 1) {
      const pressure = points[0].length > 2 ? points[0][2] : 0.5;
      ctx.beginPath();
      ctx.arc(points[0][0], points[0][1], Math.max(0.6, pressureWidth(stroke, pressure) / 2), 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // Agrupa segmentos por grosor para hacer pocas llamadas a stroke().
    if (typeof Path2D === "function") {
      const buckets = new Map();
      for (let index = 1; index < points.length; index++) {
        const from = points[index - 1];
        const to = points[index];
        const pressure = to.length > 2 ? to[2] : 0.5;
        const width = Math.max(0.5, Math.round(pressureWidth(stroke, pressure) * 2) / 2);
        let path = buckets.get(width);
        if (!path) {
          path = new Path2D();
          buckets.set(width, path);
        }
        path.moveTo(from[0], from[1]);
        path.lineTo(to[0], to[1]);
      }
      for (const [width, path] of buckets) {
        ctx.lineWidth = width;
        ctx.stroke(path);
      }
      return;
    }

    for (let index = 1; index < points.length; index++) {
      const from = points[index - 1];
      const to = points[index];
      const pressure = to.length > 2 ? to[2] : 0.5;
      ctx.lineWidth = Math.max(0.5, pressureWidth(stroke, pressure));
      ctx.beginPath();
      ctx.moveTo(from[0], from[1]);
      ctx.lineTo(to[0], to[1]);
      ctx.stroke();
    }
  }

  function drawStroke(ctx, stroke) {
    const points = stroke.p;
    if (!points.length) return;
    ctx.save();
    applyStrokeStyle(ctx, stroke);
    if (stroke.t === "pen" && state.settings.pressure && hasPressureData(points)) {
      drawPressureStroke(ctx, stroke);
    } else {
      drawSmoothStroke(ctx, stroke);
    }
    ctx.restore();
  }

  function redraw() {
    const ctx = state.ctx;
    if (!ctx) return;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.clearRect(0, 0, state.docW, state.docH);
    for (const stroke of state.strokes) drawStroke(ctx, stroke);
  }

  function redrawRegion(x0, y0, x1, y1) {
    const ctx = state.ctx;
    if (!ctx) return;
    const left = clamp(Math.floor(x0), 0, state.docW);
    const top = clamp(Math.floor(y0), 0, state.docH);
    const right = clamp(Math.ceil(x1), 0, state.docW);
    const bottom = clamp(Math.ceil(y1), 0, state.docH);
    if (right - left < 1 || bottom - top < 1) return;

    ctx.save();
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.clip();
    ctx.clearRect(left, top, right - left, bottom - top);

    for (const stroke of state.strokes) {
      const bounds = boundsOf(stroke);
      if (bounds.x1 < left || bounds.x0 > right || bounds.y1 < top || bounds.y0 > bottom) continue;
      drawStroke(ctx, stroke);
    }
    ctx.restore();
  }

  function drawLiveSegment(stroke, from, to, pressure) {
    const ctx = state.ctx;
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    applyStrokeStyle(ctx, stroke);
    if (stroke.t === "pen" && state.settings.pressure) {
      ctx.lineWidth = Math.max(0.5, pressureWidth(stroke, pressure));
    }
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  }

  function drawDot(stroke, point, pressure) {
    const ctx = state.ctx;
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    applyStrokeStyle(ctx, stroke);
    if (stroke.t === "pen" && state.settings.pressure) {
      ctx.lineWidth = Math.max(0.5, pressureWidth(stroke, pressure));
    }
    ctx.beginPath();
    ctx.arc(point.x, point.y, Math.max(0.6, ctx.lineWidth / 2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- punteros ----------

  function cancelPanAnimation() {
    if (state.panRaf) {
      cancelAnimationFrame(state.panRaf);
      state.panRaf = 0;
    }
    if (state.momentumRaf) {
      cancelAnimationFrame(state.momentumRaf);
      state.momentumRaf = 0;
    }
    if (state.panning) state.panning.deltaY = 0;
    restorePanScroll();
  }

  function beginPanScroll() {
    if (state.panScrollRestore !== null) return;
    const root = document.documentElement;
    state.panScrollRestore = root.style.scrollBehavior || "";
    root.style.scrollBehavior = "auto";
  }

  function restorePanScroll() {
    if (state.panScrollRestore === null) return;
    document.documentElement.style.scrollBehavior = state.panScrollRestore;
    state.panScrollRestore = null;
  }

  function touchCentroid() {
    const points = [...state.touchPoints.values()];
    if (!points.length) return null;
    return {
      x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
      y: points.reduce((sum, point) => sum + point.y, 0) / points.length
    };
  }

  function startPan() {
    cancelPanAnimation();
    const centroid = touchCentroid();
    if (!centroid) return;
    beginPanScroll();
    state.panning = {
      lastX: centroid.x,
      lastY: centroid.y,
      moved: false,
      velocity: 0,
      lastTime: performance.now(),
      deltaY: 0
    };
  }

  function updatePan(event) {
    const point = state.touchPoints.get(event.pointerId);
    if (!point || !state.panning) return;
    point.x = event.clientX;
    point.y = event.clientY;
    const centroid = touchCentroid();
    if (!centroid) return;

    const dx = centroid.x - state.panning.lastX;
    const dy = centroid.y - state.panning.lastY;
    if (!state.panning.moved && Math.hypot(dx, dy) < 3) return;
    state.panning.moved = true;
    state.panning.deltaY += dy;

    const now = performance.now();
    const dt = Math.max(8, now - state.panning.lastTime);
    state.panning.velocity = state.panning.velocity * 0.75 + (dy / dt) * 0.25;
    state.panning.lastTime = now;
    state.panning.lastX = centroid.x;
    state.panning.lastY = centroid.y;

    if (!state.panRaf) state.panRaf = requestAnimationFrame(applyPanFrame);
    event.preventDefault();
    event.stopPropagation();
  }

  function applyPanFrame() {
    state.panRaf = 0;
    const panning = state.panning;
    if (!panning) return;
    const delta = panning.deltaY;
    panning.deltaY = 0;
    if (Math.abs(delta) < 0.1) return;
    const scroller = document.scrollingElement || document.documentElement;
    scroller.scrollTop -= delta;
  }

  function endPan(event) {
    if (state.panRaf) {
      cancelAnimationFrame(state.panRaf);
      state.panRaf = 0;
    }
    const panning = state.panning;
    state.panning = null;

    if (panning) {
      const scroller = document.scrollingElement || document.documentElement;
      if (panning.deltaY) {
        scroller.scrollTop -= panning.deltaY;
        panning.deltaY = 0;
      }
      if (panning.moved && Math.abs(panning.velocity) > 0.05) {
        let velocity = panning.velocity;
        const step = () => {
          velocity *= 0.92;
          if (Math.abs(velocity) < 0.01) {
            state.momentumRaf = 0;
            restorePanScroll();
            return;
          }
          const scrolling = document.scrollingElement || document.documentElement;
          scrolling.scrollTop -= velocity * 16;
          state.momentumRaf = requestAnimationFrame(step);
        };
        state.momentumRaf = requestAnimationFrame(step);
      } else {
        restorePanScroll();
      }
    } else {
      restorePanScroll();
    }

    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function enforceScrollLock() {
    const lock = state.scrollLock;
    if (!lock) return;
    if (Math.abs(window.scrollX - lock.x) > 0.5 || Math.abs(window.scrollY - lock.y) > 0.5) {
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(lock.x, lock.y);
      root.style.scrollBehavior = previous;
    }
  }

  function pointFromEvent(event) {
    const canvas = state.canvas;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = rect.width ? state.docW / rect.width : 1;
    const scaleY = rect.height ? state.docH / rect.height : 1;
    return {
      x: clamp((event.clientX - rect.left) * scaleX, 0, state.docW || rect.width),
      y: clamp((event.clientY - rect.top) * scaleY, 0, state.docH || rect.height)
    };
  }

  function bindCanvas() {
    const canvas = state.canvas;
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerCancel);
    canvas.addEventListener("contextmenu", event => {
      if (state.active) event.preventDefault();
    });
    canvas.addEventListener("dragstart", event => event.preventDefault());
  }

  function onPointerDown(event) {
    if (!state.active) return;
    if (state.settingsOpen) {
      closeSettings();
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (event.pointerType === "touch") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (state.drawing) return;

    event.preventDefault();
    event.stopPropagation();

    const isPen = event.pointerType === "pen" || event.pointerType === "eraser";
    if (isPen) {
      cancelPanAnimation();
      state.panning = null;
      state.touchIds.clear();
      state.touchPoints.clear();
      state.penActive = true;
      state.scrollLock = state.settings.locked
        ? { x: window.scrollX, y: window.scrollY }
        : null;
      syncToolClasses();
    }

    const tool = state.tool;
    const type = tool === "highlight" ? "hl" : tool === "eraser" ? "er" : "pen";
    const straightMode = state.straight || event.shiftKey;
    const point = pointFromEvent(event);
    const pressure = normalizePressure(event);
    const pressurePoint = isPen
      ? [point.x, point.y, pressure]
      : [point.x, point.y];

    const stroke = {
      t: type,
      c: tool === "eraser" ? "ink" : currentColor(),
      s: currentWidth(tool),
      p: [pressurePoint]
    };

    state.strokes.push(stroke);
    state.drawing = {
      id: event.pointerId,
      stroke,
      last: point,
      smooth: { x: point.x, y: point.y },
      start: point,
      startPressure: pressure,
      straight: straightMode,
      horizontalOnly: straightMode && type === "hl",
      pointerType: event.pointerType,
      snapshot: state.strokes.slice(0, -1)
    };

    try {
      state.canvas.setPointerCapture(event.pointerId);
    } catch (error) {}

    drawDot(stroke, point, pressure);
  }

  function onPointerMove(event) {
    if (!state.active) return;

    enforceScrollLock();

    const drawing = state.drawing;
    if (!drawing || event.pointerId !== drawing.id) return;

    event.preventDefault();
    event.stopPropagation();

    const events = typeof event.getCoalescedEvents === "function"
      ? event.getCoalescedEvents()
      : [];
    const batch = events.length ? events : [event];

    if (drawing.straight) {
      const lastEvent = batch[batch.length - 1];
      const point = pointFromEvent(lastEvent);
      const pressure = normalizePressure(lastEvent);
      const oldBounds = boundsOf(drawing.stroke);
      const endY = drawing.horizontalOnly ? drawing.start.y : point.y;
      const end = drawing.pointerType === "pen"
        ? [point.x, endY, pressure]
        : [point.x, endY];
      drawing.stroke.p = [
        drawing.pointerType === "pen"
          ? [drawing.start.x, drawing.start.y, drawing.startPressure]
          : [drawing.start.x, drawing.start.y],
        end
      ];
      boundsCache.delete(drawing.stroke);
      const newBounds = boundsOf(drawing.stroke);
      redrawRegion(
        Math.min(oldBounds.x0, newBounds.x0),
        Math.min(oldBounds.y0, newBounds.y0),
        Math.max(oldBounds.x1, newBounds.x1),
        Math.max(oldBounds.y1, newBounds.y1)
      );
      drawing.last = point;
      return;
    }

    for (const item of batch) {
      const raw = pointFromEvent(item);
      const smooth = smoothPoint(raw, drawing.smooth, state.settings.smoothing);
      const last = drawing.last;
      if (Math.hypot(smooth.x - last.x, smooth.y - last.y) < 0.35) continue;

      const includePressure = drawing.pointerType === "pen";
      const pressure = normalizePressure(item);
      const point = includePressure ? [smooth.x, smooth.y, pressure] : [smooth.x, smooth.y];
      drawing.stroke.p.push(point);
      boundsCache.delete(drawing.stroke);
      drawLiveSegment(drawing.stroke, last, smooth, pressure);
      drawing.last = smooth;
      drawing.smooth = smooth;
    }
  }

  function onPointerUp(event) {
    enforceScrollLock();

    const drawing = state.drawing;
    if (drawing && event.pointerId === drawing.id) {
      event.preventDefault();
      event.stopPropagation();

      if (drawing.straight) {
        const point = pointFromEvent(event);
        const pressure = normalizePressure(event);
        const oldBounds = boundsOf(drawing.stroke);
        const endY = drawing.horizontalOnly ? drawing.start.y : point.y;
        drawing.stroke.p = [
          drawing.pointerType === "pen"
            ? [drawing.start.x, drawing.start.y, drawing.startPressure]
            : [drawing.start.x, drawing.start.y],
          drawing.pointerType === "pen"
            ? [point.x, endY, pressure]
            : [point.x, endY]
        ];
        boundsCache.delete(drawing.stroke);
        const newBounds = boundsOf(drawing.stroke);
        redrawRegion(
          Math.min(oldBounds.x0, newBounds.x0),
          Math.min(oldBounds.y0, newBounds.y0),
          Math.max(oldBounds.x1, newBounds.x1),
          Math.max(oldBounds.y1, newBounds.y1)
        );
      } else {
        const point = pointFromEvent(event);
        const pressure = normalizePressure(event);
        const end = drawing.pointerType === "pen" ? [point.x, point.y, pressure] : [point.x, point.y];
        const last = drawing.stroke.p[drawing.stroke.p.length - 1];
        if (!last || Math.hypot(point.x - last[0], point.y - last[1]) > 0.35) {
          drawing.stroke.p.push(end);
        }
      }
      boundsCache.delete(drawing.stroke);
      finishStroke();
    }
  }

  function onPointerCancel(event) {
    if (state.drawing && event.pointerId === state.drawing.id) {
      // Si el sistema cancela el gesto, conservamos lo escrito.
      finishStroke();
    }
  }

  // ---------- desplazamiento con dos dedos ----------

  function isBoardChrome(target) {
    return target instanceof Element && Boolean(
      target.closest(".board-bar, .board-settings, .topbar, .side, .mobile-classbar, .drawer, .search-modal, .scrim")
    );
  }

  function onTouchPanDown(event) {
    if (!state.active || !state.settings.locked) return;
    if (event.pointerType !== "touch") return;
    if (state.penActive) return;
    if (isBoardChrome(event.target)) return;

    event.preventDefault();
    event.stopPropagation();
    if (!state.panning && state.momentumRaf) cancelPanAnimation();

    state.touchIds.add(event.pointerId);
    state.touchPoints.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (state.touchIds.size >= 2) startPan();
  }

  function onTouchPanMove(event) {
    if (!state.panning || event.pointerType !== "touch") return;
    if (!state.touchPoints.has(event.pointerId)) return;
    event.preventDefault();
    event.stopPropagation();
    updatePan(event);
  }

  function onTouchPanEnd(event) {
    if (event.pointerType !== "touch") return;
    if (!state.touchPoints.has(event.pointerId)) return;
    event.preventDefault();
    event.stopPropagation();

    const point = state.touchPoints.get(event.pointerId);
    if (point) {
      point.x = event.clientX;
      point.y = event.clientY;
    }
    state.touchIds.delete(event.pointerId);
    state.touchPoints.delete(event.pointerId);
    if (state.panning) endPan(event);
  }

  function onTouchPanCancel(event) {
    if (event.pointerType !== "touch") return;
    if (!state.touchPoints.has(event.pointerId)) return;
    state.touchIds.delete(event.pointerId);
    state.touchPoints.delete(event.pointerId);
    if (state.panning) endPan(event);
  }

  function finishStroke() {
    const drawing = state.drawing;
    if (!drawing) return;
    state.drawing = null;

    boundsCache.delete(drawing.stroke);
    const bounds = boundsOf(drawing.stroke);

    if (drawing.stroke.p.length) {
      state.undoStack.push(drawing.snapshot);
      if (state.undoStack.length > MAX_UNDO) state.undoStack.shift();
      state.redoStack = [];
      saveSoon();
    }

    releaseStrokePointer(drawing.id);
    redrawRegion(bounds.x0, bounds.y0, bounds.x1, bounds.y1);
    updateToolbar();
  }

  function cancelStroke() {
    const drawing = state.drawing;
    if (!drawing) return;
    state.drawing = null;
    const index = state.strokes.lastIndexOf(drawing.stroke);
    if (index >= 0) state.strokes.splice(index, 1);
    boundsCache.delete(drawing.stroke);
    const bounds = boundsOf(drawing.stroke);
    releaseStrokePointer(drawing.id);
    redrawRegion(bounds.x0, bounds.y0, bounds.x1, bounds.y1);
  }

  function releaseStrokePointer(pointerId) {
    state.penActive = false;
    state.scrollLock = null;
    syncToolClasses();
    try {
      if (state.canvas && state.canvas.hasPointerCapture(pointerId)) {
        state.canvas.releasePointerCapture(pointerId);
      }
    } catch (error) {}
  }

  // ---------- barra de herramientas ----------

  function buildToolbar() {
    if (state.toolbar) return;
    const bar = document.createElement("div");
    bar.className = "board-bar";
    bar.id = "boardBar";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Herramientas del modo pizarrón");
    bar.hidden = true;
    bar.innerHTML = `
      <button class="board-tool" data-tool="pen" type="button" aria-pressed="true" title="Lápiz" aria-label="Lápiz">${icon("pen")}</button>
      <button class="board-tool" data-tool="highlight" type="button" aria-pressed="false" title="Resaltador" aria-label="Resaltador">${icon("highlight")}</button>
      <button class="board-tool" data-tool="eraser" type="button" aria-pressed="false" title="Borrador" aria-label="Borrador">${icon("eraser")}</button>
      <button class="board-act board-straight" data-action="straight" type="button" aria-pressed="false" title="Enderezar línea (Shift). En el resaltador, horizontal." aria-label="Enderezar línea">${icon("straight")}</button>
      <span class="board-sep" aria-hidden="true"></span>
      <div class="board-colors" data-board-colors role="group" aria-label="Color del trazo"></div>
      <div class="board-widths" data-board-widths role="group" aria-label="Grosor del trazo">
        ${[0, 1, 2].map(index => `
          <button class="board-width" data-width="${index}" type="button"
            aria-label="${["Trazo fino", "Trazo medio", "Trazo grueso"][index]}"
            title="${["Trazo fino", "Trazo medio", "Trazo grueso"][index]}">
            <span></span>
          </button>
        `).join("")}
      </div>
      <span class="board-sep" aria-hidden="true"></span>
      <button class="board-act" data-action="undo" type="button" title="Deshacer (Ctrl+Z)" aria-label="Deshacer" disabled>${icon("undo")}</button>
      <button class="board-act" data-action="redo" type="button" title="Rehacer (Ctrl+Y)" aria-label="Rehacer" disabled>${icon("redo")}</button>
      <button class="board-act" data-action="clear" type="button" title="Borrar todas las marcas" aria-label="Borrar todas las marcas" disabled>${icon("trash")}</button>
      <button class="board-act" data-action="settings" type="button" title="Ajustes del pizarrón" aria-label="Ajustes del pizarrón" aria-pressed="false">${icon("settings")}</button>
      <button class="board-act board-lock" data-action="lock" type="button" title="Bloqueo: un dedo no desplaza; dos dedos desplazan" aria-label="Bloqueo: un dedo fijo, dos dedos desplazan" aria-pressed="${state.settings.locked}" hidden>${icon(state.settings.locked ? "lock" : "unlock")}<span>Bloqueo</span></button>
      <button class="board-exit" data-action="exit" type="button" title="Salir del pizarrón" aria-label="Salir del pizarrón">${icon("close")}<span>Salir</span></button>
    `;
    document.body.appendChild(bar);
    state.toolbar = bar;
    const lockButton = $('[data-action="lock"]', bar);
    if (lockButton) lockButton.hidden = !isTouchDevice();
    bar.addEventListener("click", onToolbarClick);

    const panel = document.createElement("div");
    panel.className = "board-settings";
    panel.id = "boardSettings";
    panel.hidden = true;
    panel.innerHTML = `
      <div class="board-settings-head">
        <b>Ajustes del pizarrón</b>
        <button class="board-settings-close" data-action="close-settings" type="button" aria-label="Cerrar ajustes">×</button>
      </div>
      <label class="board-setting-range">
        <span>Suavizado <output data-smoothing-out>35%</output></span>
        <input type="range" min="0" max="100" step="5" value="35" data-setting="smoothing">
        <small>Más suave = trazo más parejo; menos = respuesta más directa.</small>
      </label>
      <label class="board-setting-range">
        <span>Sensibilidad a la presión <output data-pressure-out>60%</output></span>
        <input type="range" min="0" max="100" step="5" value="60" data-setting="pressure">
        <small>0% = ancho fijo; más alto = más variación con la presión del lápiz.</small>
      </label>
      <p class="board-settings-note board-setting-touch">Con el bloqueo activo, un dedo no mueve la vista y dos dedos desplazan. Sin bloqueo, un dedo desplaza de forma nativa.</p>
    `;
    document.body.appendChild(panel);
    state.settingsPanel = panel;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Ajustes del pizarrón");
    $$(".board-setting-touch", panel).forEach(el => { el.hidden = !isTouchDevice(); });
    panel.addEventListener("click", event => {
      if (event.target.closest('[data-action="close-settings"]')) closeSettings();
    });
    panel.addEventListener("input", onSettingsInput);
    updateToolbar();
    updateSettingsControls();
  }

  function onToolbarClick(event) {
    const toolButton = event.target.closest("[data-tool]");
    if (toolButton) {
      setTool(toolButton.dataset.tool);
      return;
    }

    const colorButton = event.target.closest("[data-color]");
    if (colorButton) {
      state.colors[state.tool] = colorButton.dataset.color;
      updateToolbar();
      return;
    }

    const widthButton = event.target.closest("[data-width]");
    if (widthButton) {
      state.widths[state.tool] = Number(widthButton.dataset.width);
      updateToolbar();
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const action = actionButton.dataset.action;
    if (action === "undo") undo();
    if (action === "redo") redo();
    if (action === "clear") clearAll();
    if (action === "straight") setStraight(!state.straight);
    if (action === "settings") toggleSettings();
    if (action === "lock") setLocked(!state.settings.locked);
    if (action === "exit") exit();
  }

  function onSettingsInput(event) {
    const input = event.target;
    if (!input || !input.dataset) return;
    const key = input.dataset.setting;
    if (key === "smoothing") {
      state.settings.smoothing = clamp(Number(input.value) / 100, 0, 1);
      const output = $("[data-smoothing-out]", state.settingsPanel);
      if (output) output.textContent = `${Math.round(state.settings.smoothing * 100)}%`;
      saveSettings();
      return;
    }
    if (key === "pressure") {
      state.settings.pressure = clamp(Number(input.value) / 100, 0, 1);
      const output = $("[data-pressure-out]", state.settingsPanel);
      if (output) output.textContent = `${Math.round(state.settings.pressure * 100)}%`;
      redraw();
    }
    saveSettings();
  }

  function updateSettingsControls() {
    const panel = state.settingsPanel;
    if (!panel) return;
    const smoothing = $('[data-setting="smoothing"]', panel);
    const smoothingOut = $("[data-smoothing-out]", panel);
    if (smoothing) smoothing.value = String(Math.round(state.settings.smoothing * 100));
    if (smoothingOut) smoothingOut.textContent = `${Math.round(state.settings.smoothing * 100)}%`;
    const pressure = $('[data-setting="pressure"]', panel);
    const pressureOut = $("[data-pressure-out]", panel);
    if (pressure) pressure.value = String(Math.round(state.settings.pressure * 100));
    if (pressureOut) pressureOut.textContent = `${Math.round(state.settings.pressure * 100)}%`;
  }

  function positionSettings() {
    if (!state.settingsOpen || !state.settingsPanel || !state.toolbar) return;
    const barRect = state.toolbar.getBoundingClientRect();
    const bottom = Math.max(8, window.innerHeight - barRect.top + 8);
    state.settingsPanel.style.bottom = `${bottom}px`;
  }

  function openSettings() {
    if (!state.settingsPanel) return;
    state.settingsOpen = true;
    state.settingsPanel.hidden = false;
    updateSettingsControls();
    positionSettings();
    updateToolbar();
  }

  function closeSettings() {
    if (!state.settingsOpen) return;
    state.settingsOpen = false;
    if (state.settingsPanel) state.settingsPanel.hidden = true;
    updateToolbar();
  }

  function toggleSettings() {
    if (state.settingsOpen) closeSettings();
    else openSettings();
  }

  function renderColors() {
    const bar = state.toolbar;
    if (!bar) return;
    const wrap = $("[data-board-colors]", bar);
    if (!wrap) return;
    const palette = state.tool === "highlight" ? PALETTES.highlight : PALETTES.pen;
    const selected = state.colors[state.tool];
    wrap.innerHTML = palette.map(item => `
      <button class="board-swatch ${item.key === selected ? "active" : ""}" data-color="${item.key}" type="button"
        style="--swatch:${isDark() ? item.swatchDark : item.swatch}"
        title="${item.label}" aria-label="${item.label}" aria-pressed="${item.key === selected}"></button>
    `).join("");
  }

  function updateToolbar() {
    const bar = state.toolbar;
    if (!bar) return;

    $$(".board-tool", bar).forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.tool === state.tool));
    });

    const showColors = state.tool === "pen" || state.tool === "highlight";
    const showWidths = true;
    const colors = $("[data-board-colors]", bar);
    const widths = $("[data-board-widths]", bar);
    if (colors) colors.hidden = !showColors;
    if (widths) {
      widths.hidden = !showWidths;
      $$("[data-width]", widths).forEach(button => {
        button.setAttribute("aria-pressed", String(Number(button.dataset.width) === state.widths[state.tool]));
      });
    }
    if (showColors) renderColors();

    const undoButton = $('[data-action="undo"]', bar);
    const redoButton = $('[data-action="redo"]', bar);
    const clearButton = $('[data-action="clear"]', bar);
    const straightButton = $('[data-action="straight"]', bar);
    const settingsButton = $('[data-action="settings"]', bar);
    const lockButton = $('[data-action="lock"]', bar);
    if (undoButton) undoButton.disabled = !state.undoStack.length;
    if (redoButton) redoButton.disabled = !state.redoStack.length;
    if (clearButton) clearButton.disabled = !state.strokes.length;
    if (straightButton) straightButton.setAttribute("aria-pressed", String(state.straight));
    if (settingsButton) settingsButton.setAttribute("aria-pressed", String(state.settingsOpen));
    if (lockButton) {
      lockButton.setAttribute("aria-pressed", String(state.settings.locked));
      lockButton.innerHTML = `${icon(state.settings.locked ? "lock" : "unlock")}<span>Bloqueo</span>`;
    }
    if (state.settingsOpen) positionSettings();
  }

  function setTool(tool) {
    if (!["pen", "highlight", "eraser"].includes(tool)) return;
    if (state.drawing) finishStroke();
    state.tool = tool;
    state.straight = tool === "highlight";
    syncToolClasses();
    updateToolbar();
  }

  function setStraight(enabled) {
    if (state.drawing) finishStroke();
    state.straight = enabled;
    updateToolbar();
  }

  function setLocked(enabled) {
    if (state.drawing) finishStroke();
    state.settings.locked = enabled;
    if (!enabled) {
      cancelPanAnimation();
      state.panning = null;
      state.touchIds.clear();
      state.touchPoints.clear();
      state.scrollLock = null;
    }
    saveSettings();
    syncToolClasses();
    updateToolbar();
    toast(enabled
      ? "Bloqueo activo: un dedo no desplaza; usá dos dedos para mover la vista."
      : "Bloqueo desactivado: un dedo vuelve a desplazar de forma nativa.");
  }

  function syncToolClasses() {
    if (!state.layer) return;
    state.layer.dataset.tool = state.tool;
    state.layer.classList.toggle("is-active", state.active);
    document.body.classList.toggle("board-locked", state.active && state.settings.locked);
  }

  function undo() {
    if (state.drawing) finishStroke();
    if (!state.undoStack.length) return;
    state.redoStack.push(state.strokes.slice());
    state.strokes = state.undoStack.pop();
    redraw();
    updateToolbar();
    saveSoon();
  }

  function redo() {
    if (state.drawing) finishStroke();
    if (!state.redoStack.length) return;
    state.undoStack.push(state.strokes.slice());
    state.strokes = state.redoStack.pop();
    redraw();
    updateToolbar();
    saveSoon();
  }

  function clearAll() {
    if (state.drawing) finishStroke();
    if (!state.strokes.length) return;
    state.undoStack.push(state.strokes.slice());
    if (state.undoStack.length > MAX_UNDO) state.undoStack.shift();
    state.redoStack = [];
    state.strokes = [];
    redraw();
    updateToolbar();
    saveSoon();
    toast("Pizarrón borrado.", "Deshacer", undo);
  }

  // ---------- capa y ciclo de vida ----------

  function ensureLayer() {
    if (!state.classId) return false;
    const reading = document.getElementById("reading");
    if (!reading || !reading.isConnected) return false;

    const needsNew = state.reading !== reading ||
      !state.layer ||
      !state.layer.isConnected ||
      !reading.contains(state.layer);

    if (needsNew) {
      if (state.layer && state.layer.parentNode) {
        state.layer.parentNode.removeChild(state.layer);
      }
      if (state.reading && state.reading !== reading) {
        state.reading.classList.remove("board-host");
      }

      reading.classList.add("board-host");
      const layer = document.createElement("div");
      layer.className = "board-layer";
      layer.id = "boardLayer";
      layer.setAttribute("aria-hidden", "true");
      const canvas = document.createElement("canvas");
      canvas.className = "board-canvas";
      canvas.setAttribute("aria-label", "Anotaciones a mano del modo pizarrón");
      layer.appendChild(canvas);
      reading.appendChild(layer);

      state.layer = layer;
      state.canvas = canvas;
      state.ctx = canvas.getContext("2d");
      bindCanvas();
    } else {
      reading.classList.add("board-host");
    }

    state.reading = reading;
    observeSize(reading);
    syncToolClasses();
    syncCanvasSize(true);
    return true;
  }

  function unmountLayer() {
    if (state.resizeObserver) {
      state.resizeObserver.disconnect();
      state.resizeObserver = null;
    }
    cancelPanAnimation();
    state.panning = null;
    state.touchIds.clear();
    state.touchPoints.clear();
    state.scrollLock = null;
    document.body.classList.remove("board-locked");
    if (state.layer && state.layer.parentNode) {
      state.layer.parentNode.removeChild(state.layer);
    }
    if (state.reading) state.reading.classList.remove("board-host");
    state.reading = null;
    state.layer = null;
    state.canvas = null;
    state.ctx = null;
    state.docW = 0;
    state.docH = 0;
    state.dpr = 1;
    state.drawing = null;
    state.penActive = false;
  }

  function onClassRender(classId) {
    if (state.drawing) finishStroke();
    if (state.classId) flushSave();
    state.classId = classId || null;
    state.undoStack = [];
    state.redoStack = [];

    if (!state.classId) {
      unmountLayer();
      if (state.active) exit({ silent: true });
      return;
    }

    loadDoc();

    // Si la clase no tiene marcas y el pizarrón está apagado, no hace falta
    // reservar el lienzo grande.
    if (!state.strokes.length && !state.active) {
      unmountLayer();
      updateToolbar();
      return;
    }

    if (!ensureLayer()) {
      if (state.active) exit({ silent: true });
      return;
    }
    updateToolbar();
    if (state.active) syncCanvasSize(true);
  }

  function onTabChange(tabId) {
    if (tabId === "teoria") {
      if (state.classId && (state.strokes.length || state.active)) {
        ensureLayer();
        syncCanvasSize(true);
      }
      return;
    }
    if (state.active) exit({ silent: true });
  }

  function updateButton() {
    const button = document.getElementById("boardBtn");
    if (!button) return;
    button.setAttribute("aria-pressed", String(state.active));
    button.title = state.active ? "Salir del modo pizarrón" : "Modo pizarrón (Teoría)";
    const label = $(".board-btn-label", button);
    if (label) label.textContent = state.active ? "Salir" : "Pizarrón";
  }

  function hideOtherUi() {
    $$(".selection-toolbar.show").forEach(el => el.classList.remove("show"));
    const popover = document.getElementById("commentPopover");
    if (popover) popover.classList.remove("show");
    const hint = document.getElementById("hint");
    if (hint) hint.style.display = "none";
    const selection = window.getSelection && window.getSelection();
    if (selection && selection.removeAllRanges) selection.removeAllRanges();
  }

  function enter() {
    if (!state.classId && window.EcoApp && typeof window.EcoApp.getClassId === "function") {
      state.classId = window.EcoApp.getClassId();
    }
    if (!state.classId) {
      toast("Abrí una clase para usar el pizarrón.");
      return;
    }
    if (window.EcoApp && typeof window.EcoApp.getTab === "function" && window.EcoApp.getTab() !== "teoria") {
      window.EcoApp.switchTab("teoria");
    }
    if (!ensureLayer()) {
      toast("No se encontró la teoría de esta clase.");
      return;
    }

    buildToolbar();
    state.active = true;
    document.body.classList.add("board-mode");
    if (state.toolbar) state.toolbar.hidden = false;
    state.layer.classList.add("is-active");
    syncToolClasses();
    updateButton();
    updateToolbar();
    syncCanvasSize(true);
    hideOtherUi();
    closeSettings();

    if (!state.hintSeen) {
      state.hintSeen = true;
      try { localStorage.setItem(HINT_KEY, "1"); } catch (error) {}
      toast(isTouchDevice()
        ? "Bloqueo: un dedo queda fijo y dos dedos desplazan. El resaltador activa la línea recta."
        : "Dibujá con el mouse o el lápiz · Shift endereza la línea · Ajustes en la barra.");
    }
  }

  function exit(options = {}) {
    if (!state.active) return;
    if (state.drawing) finishStroke();
    closeSettings();
    flushSave();
    state.active = false;
    state.penActive = false;
    state.scrollLock = null;
    cancelPanAnimation();
    state.panning = null;
    state.touchIds.clear();
    state.touchPoints.clear();
    document.body.classList.remove("board-mode", "board-locked");
    if (state.layer) {
      state.layer.classList.remove("is-active");
    }
    if (state.toolbar) state.toolbar.hidden = true;
    updateButton();
    if (!state.strokes.length) unmountLayer();
    if (!options.silent) toast("Saliste del pizarrón. Ya podés usar los labs.");
  }

  function toggle() {
    if (state.active) exit();
    else enter();
  }

  function onKeydown(event) {
    if (!state.active) return;
    if (document.body.classList.contains("search-open")) return;
    const drawer = document.getElementById("drawer");
    if (drawer && drawer.classList.contains("open")) return;

    const key = event.key.toLowerCase();
    const meta = event.ctrlKey || event.metaKey;

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (state.settingsOpen) closeSettings();
      else exit();
      return;
    }
    if (meta && key === "z") {
      event.preventDefault();
      event.stopPropagation();
      if (event.shiftKey) redo();
      else undo();
      return;
    }
    if (meta && key === "y") {
      event.preventDefault();
      event.stopPropagation();
      redo();
      return;
    }
    if (meta || event.altKey) return;
    if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable='true']")) return;

    if (key === "p" || key === "1") setTool("pen");
    if (key === "h" || key === "2") setTool("highlight");
    if (key === "e" || key === "3") setTool("eraser");
    if (key === "l") setStraight(!state.straight);
    if (key === "k" && isTouchDevice()) setLocked(!state.settings.locked);
  }

  function init() {
    loadSettings();
    try { state.hintSeen = localStorage.getItem(HINT_KEY) === "1"; } catch (error) {}

    const button = document.getElementById("boardBtn");
    if (button) button.addEventListener("click", toggle);

    buildToolbar();
    syncToolClasses();
    if (state.layer) redraw();
    updateButton();

    document.addEventListener("keydown", onKeydown, true);
    document.addEventListener("pointerdown", onTouchPanDown, { capture: true, passive: false });
    document.addEventListener("pointermove", onTouchPanMove, { capture: true, passive: false });
    document.addEventListener("pointerup", onTouchPanEnd, { capture: true, passive: false });
    document.addEventListener("pointercancel", onTouchPanCancel, { capture: true, passive: true });
    window.addEventListener("scroll", enforceScrollLock, { passive: true });
    document.addEventListener("pointerdown", event => {
      if (!state.settingsOpen) return;
      if (event.target.closest("#boardSettings, #boardBar, .board-layer")) return;
      closeSettings();
    }, true);
    window.addEventListener("resize", scheduleCanvasSize);
    window.addEventListener("resize", positionSettings);
    window.addEventListener("orientationchange", scheduleCanvasSize);
    window.addEventListener("load", scheduleCanvasSize);
    window.addEventListener("pagehide", flushSave);
    window.addEventListener("blur", () => {
      if (state.drawing) finishStroke();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        if (state.drawing) finishStroke();
        flushSave();
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleCanvasSize).catch(() => {});
    }

    if (window.MutationObserver) {
      new MutationObserver(() => {
        updateToolbar();
        redraw();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    scheduleCanvasSize();
  }

  window.BoardMode = {
    enter,
    exit: () => exit(),
    toggle,
    onClassRender,
    onTabChange,
    isActive: () => state.active,
    _debug: () => ({
      active: state.active,
      penActive: state.penActive,
      locked: state.settings.locked,
      drawing: Boolean(state.drawing),
      panning: Boolean(state.panning),
      scrollLock: state.scrollLock ? { ...state.scrollLock } : null,
      scrollY: window.scrollY
    })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
