/**
 * Interactive controllers for VDOT++ project page:
 *  - Dark mode toggle (persisted + prefers-color-scheme, syncs pre-paint html.dark-init)
 *  - Reliable scroll reveal (.reveal) & top-nav scroll-spy
 *  - Synchronized multi-method video carousels for T2V (3×2), I2V (3×2), and VACE UVCBench (9 tasks)
 *  - Centered LaTeX booktabs quantitative tables with best & second-best highlighting
 *  - One-click BibTeX copy
 */
(function () {
  "use strict";

  const DATA = window.VDOTPP_DATA;
  if (!DATA) return;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ===== 1. Theme Toggle =====
  function initTheme() {
    const saved = localStorage.getItem("vdotpp-theme");
    const preferDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (saved === "dark" || (!saved && preferDark) || document.documentElement.classList.contains("dark-init")) {
      document.body.classList.add("dark-mode");
    }
    document.documentElement.classList.remove("dark-init");

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("vdotpp-theme", isDark ? "dark" : "light");
      });
    }
  }

  // ===== 2. Reliable Scroll Reveal & Nav Scroll-Spy =====
  function initRevealAndNav() {
    const els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("revealed");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px -20px 0px" }
      );
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add("revealed"));
    }

    const nav = document.getElementById("nav-top");
    const sections = document.querySelectorAll("section[id]");
    const links = document.querySelectorAll(".nav-link");
    function onScroll() {
      const y = window.scrollY;
      if (nav) nav.classList.toggle("scrolled", y > 220);

      const probe = y + 160;
      let cur = y < 220 ? "abstract" : "hero";
      sections.forEach((s) => {
        if (s.offsetTop <= probe) cur = s.id;
      });
      if (y < 220) cur = "abstract";
      links.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${cur}`);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ===== 3. Unified Video / Image Comparison Grid Builder =====
  function renderItemHTML(slot) {
    const headCls = slot.isOurs ? "qgrid-head ours" : "qgrid-head";
    const cellCls = slot.isOurs ? "qcell ours" : "qcell";
    const spec = esc(slot.spec || "4 NFE");
    const label = esc(slot.label || "");

    // Pure reference image tile (e.g. #9 Ref+Scribble subject image)
    if (slot.img) {
      const imgSrc = esc(slot.img);
      return `
        <div class="qitem">
          <div class="${headCls}" title="${label}">${label}</div>
          <div class="${cellCls} is-ref">
            <img class="qposter qposter-contain" src="${imgSrc}" alt="${label}" loading="lazy">
            <span class="qbadge">${spec}</span>
          </div>
        </div>
      `;
    }

    const src = esc(slot.src || "");
    const poster = slot.poster ? esc(slot.poster) : "";
    const posterLayer = poster
      ? `<img class="qposter" src="${poster}" alt="${label}" loading="lazy">`
      : "";

    return `
      <div class="qitem">
        <div class="${headCls}" title="${label}">${label}</div>
        <div class="${cellCls}">
          ${posterLayer}
          <video
            src="${src}"
            ${poster ? `poster="${poster}"` : ""}
            autoplay
            loop
            muted
            playsinline
            preload="auto"
            onloadeddata="this.classList.add('ready')"
            onerror="this.remove()"
          ></video>
          <span class="qbadge">${spec}</span>
        </div>
      </div>
    `;
  }

  function renderComparisonGridHTML(items, cols) {
    const colCount = cols || Math.min(items.length, 4);
    return `<div class="qgrid" style="--cols:${colCount}">${items.map(renderItemHTML).join("")}</div>`;
  }

  function syncRestartVideos(container) {
    if (!container) return;
    const vids = container.querySelectorAll("video");
    vids.forEach((v) => {
      try {
        v.currentTime = 0;
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } catch (e) {}
    });
  }

  // ===== 4. Reusable Carousel Controller (T2V, I2V, VACE) =====
  function bindComparisonCarousel(cfg) {
    const stage = document.getElementById(cfg.stageId);
    const tabsWrap = document.getElementById(cfg.tabsId);
    const promptEl = document.getElementById(cfg.promptId);
    const countEl = document.getElementById(cfg.countId);
    const prevBtn = document.getElementById(cfg.prevId);
    const nextBtn = document.getElementById(cfg.nextId);
    const syncBtn = document.getElementById(cfg.syncId);
    const list = cfg.list || [];
    if (!stage || !list.length) return;

    let idx = 0;

    if (tabsWrap) {
      tabsWrap.innerHTML = list
        .map(
          (it, i) =>
            `<button type="button" class="tb-grp ${i === 0 ? "on" : ""}" data-idx="${i}" data-t="${esc(it.shortTitle)}">${esc(it.shortTitle)}</button>`
        )
        .join("");
      tabsWrap.querySelectorAll("[data-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          idx = parseInt(btn.dataset.idx, 10);
          draw();
        });
      });
    }

    function draw() {
      const item = list[idx];
      stage.innerHTML = renderComparisonGridHTML(item.items, item.cols);
      const title = item.taskLabel || item.shortTitle;
      if (promptEl) {
        promptEl.innerHTML = `<strong>${esc(title)}:</strong> ${esc(item.prompt)}`;
      }
      if (countEl) {
        countEl.textContent = `${idx + 1} / ${list.length}`;
      }
      if (tabsWrap) {
        tabsWrap.querySelectorAll("[data-idx]").forEach((b, bi) => b.classList.toggle("on", bi === idx));
      }
      syncRestartVideos(stage);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        idx = (idx - 1 + list.length) % list.length;
        draw();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        idx = (idx + 1) % list.length;
        draw();
      });
    }
    if (syncBtn) {
      syncBtn.addEventListener("click", () => syncRestartVideos(stage));
    }

    draw();
  }

  // ===== 5. Booktabs Quantitative Tables =====
  function initBooktabsTables() {
    const root = document.getElementById("quant-table-root");
    const capEl = document.getElementById("quant-table-cap");
    const tabs = document.querySelectorAll("[data-qtab]");
    if (!root) return;

    const ablationBench = {
      caption:
        "Tables 5 & 6 — Controlled factorial ablation (matching × ground cost on VACE and T2V) and marginal-relaxation direction (τ_s, τ_t) on T2V under identical adversarial settings.",
      headers: ["Variant", "Setting", "#NFE ↓", "VACE Strong ↑", "T2V Dynamic ↑", "T2V Imaging ↑", "T2V Norm. Avg ↑"],
      rows: [
        { name: "Balanced + Squared-L2 (VDOT)", base: "(∞, ∞), L2", nfe: "4", vals: ["78.31", "32.52", "70.25"], avg: 77.62 },
        { name: "Balanced + L1", base: "(∞, ∞), L1", nfe: "4", vals: ["78.08", "45.84", "70.73"], avg: 80.41 },
        { name: "Partial + Squared-L2", base: "(0.1, 10), L2", nfe: "4", vals: ["78.11", "—", "—"], avg: 79.47 },
        { name: "Symmetric UOT + L1", base: "(0.1, 0.1), L1", nfe: "4", vals: ["—", "29.75", "72.95"], avg: 78.26 },
        { name: "Target-Relaxed UOT + L1", base: "(10, 0.1), L1", nfe: "4", vals: ["—", "35.89", "69.49"], avg: 77.84 },
        { name: "VDOT++ (Source-Relaxed + L1)", base: "(0.1, 10), L1", nfe: "4", vals: ["78.56", "54.91", "72.83"], avg: 81.59, kind: "ours" }
      ]
    };

    function drawTable(key) {
      const tbl = key === "ablation" ? ablationBench : DATA.benchmarks[key];
      if (!tbl) return;

      const numCols = tbl.rows[0].vals.length + 1;
      const colRankings = Array.from({ length: numCols }, (_, ci) => {
        const nums = tbl.rows
          .map((r) => {
            const raw = ci < r.vals.length ? parseFloat(r.vals[ci]) : r.avg;
            return Number.isFinite(raw) ? raw : -Infinity;
          })
          .filter((v) => v > -Infinity);
        const uniq = Array.from(new Set(nums)).sort((a, b) => b - a);
        return { best: uniq[0], second: uniq[1] };
      });

      const thead = `<thead><tr>${tbl.headers
        .map((h, i) => `<th class="${i < 2 ? "tb-l" : ""}">${esc(h)}</th>`)
        .join("")}</tr></thead>`;

      const tbody = `<tbody>${tbl.rows
        .map((r, ri) => {
          const isTeacher = /Teacher|Hunyuan|CogVideo|Step-Video|VACE-LTX/i.test(r.name);
          const nextIsFewStep =
            isTeacher && ri + 1 < tbl.rows.length && !/Teacher|Hunyuan|CogVideo|Step-Video|VACE-LTX/i.test(tbl.rows[ri + 1].name);
          const trCls = [isTeacher ? "tb-ref" : "", nextIsFewStep ? "tb-mid" : ""]
            .filter(Boolean)
            .join(" ");

          const allVals = [...r.vals, r.avg.toFixed(2)];
          const tds = allVals
            .map((vStr, ci) => {
              const num = parseFloat(vStr);
              const rk = colRankings[ci];
              let cls = "";
              if (Number.isFinite(num) && rk) {
                if (Math.abs(num - rk.best) < 1e-6) cls = "tb-best";
                else if (rk.second !== undefined && Math.abs(num - rk.second) < 1e-6) cls = "tb-second";
              }
              return `<td class="${cls}">${esc(vStr)}</td>`;
            })
            .join("");

          const nameHTML = r.kind === "ours" ? `<strong>${esc(r.name)}</strong>` : esc(r.name);
          return `<tr class="${trCls}">
            <td class="tb-l">${nameHTML}</td>
            <td class="tb-l">${esc(r.base)}</td>
            <td>${esc(r.nfe)}</td>
            ${tds}
          </tr>`;
        })
        .join("")}</tbody>`;

      root.innerHTML = `<div class="tb-wrap"><table class="tb-table">${thead}${tbody}</table></div>`;
      if (capEl) {
        capEl.innerHTML = `${esc(tbl.caption)} The <span class="tb-key tb-best"><strong>best</strong></span> and <span class="tb-key tb-second"><u>second-best</u></span> results in each column are highlighted; shaded rows denote many-step teachers and baselines.`;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => b.classList.toggle("on", b === btn));
        drawTable(btn.dataset.qtab);
      });
    });
    drawTable("t2v");
  }

  // ===== 7. BibTeX Copy =====
  function initBibCopy() {
    const btn = document.getElementById("btn-copy-bib");
    const pre = document.getElementById("bibtex-content");
    if (!btn || !pre) return;
    btn.addEventListener("click", () => {
      navigator.clipboard.writeText(pre.textContent.trim()).then(() => {
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1600);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initRevealAndNav();

    bindComparisonCarousel({
      list: DATA.t2vComparisons,
      stageId: "t2v-car-stage",
      tabsId: "t2v-tabs",
      promptId: "t2v-car-prompt",
      countId: "t2v-car-count",
      prevId: "t2v-prev",
      nextId: "t2v-next",
      syncId: "t2v-sync"
    });
    bindComparisonCarousel({
      list: DATA.i2vComparisons,
      stageId: "i2v-car-stage",
      tabsId: "i2v-tabs",
      promptId: "i2v-car-prompt",
      countId: "i2v-car-count",
      prevId: "i2v-prev",
      nextId: "i2v-next",
      syncId: "i2v-sync"
    });
    bindComparisonCarousel({
      list: DATA.vaceComparisons,
      stageId: "vace-car-stage",
      tabsId: "vace-tabs",
      promptId: "vace-car-prompt",
      countId: "vace-car-count",
      prevId: "vace-prev",
      nextId: "vace-next",
      syncId: "vace-sync"
    });

    initBooktabsTables();
    initBibCopy();

    if (window.renderMathInElement) {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  });
})();
