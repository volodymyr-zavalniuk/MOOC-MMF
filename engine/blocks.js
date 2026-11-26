/* blocks.js - lesson body processing: hidden "more" blocks opened by a highlighted word, inline activities and plot slots.
   Author markup (in lesson.body and in block bodies):
     {{more:ID|text}}    the highlighted trigger word/phrase (may contain HTML/LaTeX; must not contain "}}")
     {{block:ID}}        optional: where the block appears. Default: right after the paragraph holding the first trigger.
     {{plot:ID}}         a plot of lesson.plots        {{activity:ID}}   an activity of lesson.activities, shown inline
   Blocks are defined in lesson.blocks: { id, kind?, color?, markColor?, markStyle?: "dashed" | "text", close?: "corner" | "side", title?, body }.
   Style fields not set on the block come from its kind (course.blockStyles[kind]), lesson.blockStyle, course.blockStyle, then defaults. */
(function (M) {
  "use strict";
  const t = M.t, esc = M.Render.esc;
  const open = new Set();                        // "lessonId/blockId" currently shown (memory only, never saved)
  const SAFE = /^[#\w(),.%\s+-]+$/;              // characters allowed in author colours
  const MORE = /\{\{more:([\w-]+)\|([\s\S]*?)\}\}/g, BLOCK = /\{\{block:([\w-]+)\}\}/g, ACT = /\{\{activity:([\w-]+)\}\}/g;
  const allText = l => [l.body || "", ...(l.blocks || []).map(b => b.body || "")].join("\n");
  const bid = (lesson, id) => `blk-${lesson}-${id}`;
  const DEFAULTS = { markStyle: "dashed", close: "corner" };
  const FIELDS = ["color", "markColor", "markStyle", "close"];
  const pick = o => Object.fromEntries(FIELDS.filter(k => o && o[k] !== undefined).map(k => [k, o[k]]));
  /* Style of a block, most specific first: the block itself, its kind (course.blockStyles), the lesson (lesson.blockStyle),
     the course (course.blockStyle), then the engine defaults. */
  function styleOf(b, l) {
    const c = M.course || {}, kind = b.kind && (c.blockStyles || {})[b.kind];
    return { ...DEFAULTS, ...pick(c.blockStyle), ...pick(l && l.blockStyle), ...pick(kind), ...pick(b) };
  }
  function checkStyle(st, what, w) {
    if (!st) return;
    ["color", "markColor"].forEach(k => { if (st[k] && !SAFE.test(st[k])) w(`${what}: ${k} has unsupported characters`); });
    if (st.markStyle && !["text", "dashed"].includes(st.markStyle)) w(`${what}: markStyle must be "dashed" or "text"`);
    if (st.close && !["corner", "side"].includes(st.close)) w(`${what}: close must be "corner" or "side"`);
  }
  /* Problems in the course-level styles (course.blockStyle and course.blockStyles). */
  function checkCourse() {
    const out = [], w = m => out.push("Course: " + m), c = M.course || {};
    checkStyle(c.blockStyle, "blockStyle", w);
    Object.entries(c.blockStyles || {}).forEach(([k, v]) => checkStyle(v, `blockStyles.${k}`, w));
    return out;
  }

  /* Problems in the block markup of one lesson (author-facing, English). */
  function check(l) {
    const out = [], blocks = l.blocks || [], ids = new Set(), text = allText(l), w = m => out.push(`Lesson "${l.id}": ${m}`);
    blocks.forEach(b => {
      if (!/^[\w-]+$/.test(b.id || "")) { w(`block has a bad id “${b.id}”`); return; }
      if (ids.has(b.id)) w(`duplicate block id “${b.id}”`);
      ids.add(b.id);
      checkStyle(b, `block “${b.id}”`, w);
      if (b.kind && !((M.course.blockStyles || {})[b.kind])) w(`block “${b.id}”: unknown kind “${b.kind}” (define it in course.blockStyles)`);
    });
    checkStyle(l.blockStyle, "lesson blockStyle", w);
    const triggers = new Set([...text.matchAll(MORE)].map(m => m[1]));
    triggers.forEach(id => { if (!ids.has(id)) w(`trigger refers to unknown block “${id}”`); });
    ids.forEach(id => { if (!triggers.has(id)) w(`block “${id}” has no trigger word: write {{more:${id}|word}} in the text`); });
    [...text.matchAll(BLOCK)].forEach(m => { if (!ids.has(m[1])) w(`{{block:${m[1]}}} refers to an unknown block`); });
    const acts = new Set((l.activities || []).map(a => a.id));
    [...text.matchAll(ACT)].forEach(m => { if (!acts.has(m[1])) w(`{{activity:${m[1]}}} refers to an activity that is not in this lesson`); });
    return out;
  }

  /* render(lesson, base, mode) -> { html, ctx }. mode "live" (default) makes interactive markup, "export" static markup. */
  function render(l, base, mode) {
    const live = mode !== "export", blocks = l.blocks || [], byId = Object.fromEntries(blocks.map(b => [b.id, b]));
    const ctx = { plots: new Set(), activities: new Set(), placed: new Set() };
    const explicit = new Set([...allText(l).matchAll(BLOCK)].map(m => m[1]));
    const exp = html => M.Render.expand(html, base);

    function trigger(b, text) {
      const st = styleOf(b, l), style = st.markColor && SAFE.test(st.markColor) ? ` style="--mk:${esc(st.markColor)}"` : "";
      const cls = "reveal-mark " + (st.markStyle === "text" ? "mk-text" : "mk-dash");
      return live
        ? `<span class="${cls}"${style} role="button" tabindex="0" data-lesson="${esc(l.id)}" data-reveal="${esc(b.id)}" aria-expanded="false" aria-controls="${esc(bid(l.id, b.id))}">${text}</span>`
        : `<span class="${cls}"${style} data-reveal="${esc(b.id)}">${text}</span>`;
    }
    function blockHTML(b, depth) {
      const inner = proc(exp(b.body || ""), depth + 1), title = b.title ? `<h4 class="reveal-title">${b.title}</h4>` : "";
      const st = styleOf(b, l), color = st.color && SAFE.test(st.color) ? ` style="--blk:${esc(st.color)}"` : "";
      if (!live) return `<aside class="reveal-static"${color}>${title}${inner}</aside>`;
      const side = st.close === "side", label = esc(t("block.hide"));
      const btn = `<button type="button" class="reveal-close no-print" data-lesson="${esc(l.id)}" data-hide="${esc(b.id)}" aria-label="${label}" title="${label}">×</button>`;
      return `<div class="reveal-block ${side ? "close-side" : "close-corner"}" id="${esc(bid(l.id, b.id))}" data-lesson="${esc(l.id)}" data-block="${esc(b.id)}"${color} hidden><div class="reveal-body">${title}${inner}${side ? "" : btn}</div>${side ? btn : ""}</div>`;
    }
    function place(id, depth) {
      const b = byId[id];
      if (!b || ctx.placed.has(id) || depth > 3) return "";
      ctx.placed.add(id);
      return blockHTML(b, depth);
    }
    function proc(html, depth) {
      html = html.replace(MORE, (m, id, text) => (byId[id] ? trigger(byId[id], text) : text));
      html = html.replace(BLOCK, (m, id) => place(id, depth));
      const inserts = [];   // blocks without {{block:id}} go after the paragraph that holds their first trigger
      blocks.forEach(b => {
        if (explicit.has(b.id) || ctx.placed.has(b.id)) return;
        const at = html.indexOf(`data-reveal="${b.id}"`);
        if (at < 0) return;
        const p = html.indexOf("</p>", at);
        inserts.push({ pos: p < 0 ? html.length : p + 4, id: b.id });
      });
      inserts.sort((x, y) => x.pos - y.pos);
      for (let k = inserts.length - 1; k >= 0; k--) html = html.slice(0, inserts[k].pos) + place(inserts[k].id, depth) + html.slice(inserts[k].pos);
      html = html.replace(/\{\{plot:([\w-]+)\}\}/g, (m, id) => {
        const p = (l.plots || []).find(x => x.id === id); ctx.plots.add(id);
        return !p ? "" : live ? `<div class="plot-slot" data-plot="${esc(id)}"></div>` : M.Plot.figure(p);
      });
      return html.replace(ACT, (m, id) => {
        const a = (l.activities || []).find(x => x.id === id); ctx.activities.add(id);
        return !a ? "" : live ? `<div class="activity-slot" data-activity="${esc(id)}"></div>` : `<p class="meta"><em>${esc(t("block.activityNote", { title: a.title }))}</em></p>`;
      });
    }
    return { html: proc(exp(l.body || ""), 0), ctx };
  }

  function setOpen(lesson, id, on, scroll) {
    const block = document.getElementById(bid(lesson, id));
    if (!block) return;
    block.hidden = !on;
    if (on) open.add(lesson + "/" + id); else open.delete(lesson + "/" + id);
    document.querySelectorAll(`[data-reveal="${CSS.escape(id)}"]`).forEach(el => { if (el.dataset.lesson === lesson) el.setAttribute("aria-expanded", String(on)); });
    if (on && scroll) block.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  /* After the lesson HTML is in the page: mount plots and inline activities, restore blocks that were open. */
  function mount(root, l) {
    root.querySelectorAll(".plot-slot").forEach(s => { const p = (l.plots || []).find(x => x.id === s.dataset.plot); if (p) M.Plot.mount(s, p); });
    root.querySelectorAll(".activity-slot").forEach(s => { const a = (l.activities || []).find(x => x.id === s.dataset.activity); if (a) M.Quiz.mountInline(s, a); });
    root.querySelectorAll(".reveal-block").forEach(b => { if (open.has(b.dataset.lesson + "/" + b.dataset.block)) setOpen(b.dataset.lesson, b.dataset.block, true, false); });
  }

  const toggle = el => setOpen(el.dataset.lesson, el.dataset.reveal, !open.has(el.dataset.lesson + "/" + el.dataset.reveal), true);
  document.addEventListener("click", e => {
    const tr = e.target.closest("[data-reveal][data-lesson]"), hd = e.target.closest("[data-hide]");
    if (tr && tr.getAttribute("role") === "button") toggle(tr);
    else if (hd) {
      setOpen(hd.dataset.lesson, hd.dataset.hide, false, false);
      const f = Array.from(document.querySelectorAll(`[data-reveal="${CSS.escape(hd.dataset.hide)}"]`)).find(el => el.dataset.lesson === hd.dataset.lesson);
      if (f) f.focus();
    }
  });
  document.addEventListener("keydown", e => {
    const tr = e.target.closest && e.target.closest("[data-reveal][data-lesson]");
    if (tr && tr.getAttribute("role") === "button" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(tr); }
  });

  const exportCSS = ".reveal-mark{color:var(--mk,#2457c5)}.reveal-mark.mk-dash{color:inherit;border:1.5px dashed var(--mk,#2457c5);border-radius:5px;padding:0 4px}.reveal-static{margin:1em 0;padding:.6em 1.1em;border-radius:10px;background:var(--blk,#f3f3f3)}";
  M.Blocks = { render, mount, check, checkCourse, styleOf, setOpen, exportCSS, isOpen: (lesson, id) => open.has(lesson + "/" + id) };
})(window.MOOC = window.MOOC || {});
