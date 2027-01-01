/**
 * Publication-Grade Interactive Vector & Hybrid Figures for VDOT++ (Light & Dark Mode Native):
 *  0. Abstract Borderless Vector SVG: Bimodal Densities & Couplings — (a) DMD vs. (b) VDOT vs. (c) VDOT++
 *  1. Method Stage 1 (2-Tier Vector SVG): Isometric Video Frame Stacks + Unobstructed Bipartite Couplings +
 *     Dedicated 8×8 Sinkhorn Matrix T*, (u, r)/(μ, c) Marginal Strips & Live Bar Charts (Algorithm 2)
 *  2. Method Stage 2 (Hybrid Contour Canvas + Vector SVG): 2D Iso-Cost Potential Landscape & Bounded-Force Pull
 *     (Squared-ℓ₂ Weighted Mean Bowl vs. ℓ₁ Polyhedral Median Valley, Propositions 2 & 4)
 *  3. Method Stage 3 (Orthogonal Schematic + M(t) Profiler SVG): Two-Pass Sequential Backward, Layers {15,25,35,39}
 *     K=4 Register Discriminator, and Scrubbable 14B Activation Memory Curve (Algorithm 1)
 *  4. Results Sampling Efficiency: 3-Row Photographic Denoising Race (100-NFE Teacher vs. 4-NFE VDOT++, 25×)
 */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const XL = "http://www.w3.org/1999/xlink";
  const SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Lato", "Helvetica Neue", sans-serif';
  const SERIF = '"STIX Two Math", "Cambria Math", "Times New Roman", Times, serif';
  const MONO = '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "href") {
          el.setAttribute("href", String(v));
          el.setAttributeNS(XL, "xlink:href", String(v));
        } else {
          el.setAttribute(k, String(v));
        }
      }
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function svgText(str, x, y, attrs, parent) {
    const el = svgEl("text", Object.assign({ x, y }, attrs), parent);
    el.textContent = str;
    return el;
  }

  function getPalette() {
    const dark = document.body.classList.contains("dark-mode");
    if (dark) {
      return {
        dark: true,
        bg: "#0f151d",
        panel: "#151d28",
        panel2: "#1b2533",
        border: "#2b3544",
        hairline: "rgba(255, 255, 255, 0.10)",
        grid: "rgba(255, 255, 255, 0.055)",
        ink: "#f5f5f7",
        muted: "#9da4b0",
        faint: "#636b78",
        blue: "#6aa8ff",
        blueRgb: "106, 168, 255",
        coral: "#ff8a5c",
        coralRgb: "255, 138, 92",
        green: "#7cc4a1",
        greenRgb: "124, 196, 161",
        amber: "#f0b24a",
        amberRgb: "240, 178, 74"
      };
    }
    return {
      dark: false,
      bg: "#ffffff",
      panel: "#f6f7fa",
      panel2: "#eef1f6",
      border: "#d4d7df",
      hairline: "rgba(0, 0, 0, 0.09)",
      grid: "rgba(0, 0, 0, 0.048)",
      ink: "#1d1d1f",
      muted: "#6e6e73",
      faint: "#a1a1aa",
      blue: "#2563eb",
      blueRgb: "37, 99, 235",
      coral: "#e0532f",
      coralRgb: "224, 83, 47",
      green: "#2f7d5b",
      greenRgb: "47, 125, 91",
      amber: "#c26d0a",
      amberRgb: "194, 109, 10"
    };
  }

  function logSumExp(arr) {
    let m = -Infinity;
    for (let i = 0; i < arr.length; i++) if (arr[i] > m) m = arr[i];
    let s = 0;
    for (let i = 0; i < arr.length; i++) s += Math.exp(arr[i] - m);
    return m + Math.log(s + 1e-18);
  }

  function clamp(x, a, b) {
    return x < a ? a : x > b ? b : x;
  }

  // =========================================================================
  // 0. ABSTRACT BORDERLESS VECTOR SVG DIAGRAM (3 OPEN COLUMNS)
  // =========================================================================
  function initAbstractSVG() {
    const svg = document.getElementById("abstract-svg");
    if (!svg) return;

    let builtDark = null;
    const animRefs = { pulse: null, particles: [] };

    function build() {
      const P = getPalette();
      builtDark = P.dark;
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      animRefs.particles = [];

      [360, 720].forEach((x) => {
        svgEl("line", { x1: x, y1: 18, x2: x, y2: 262, stroke: P.hairline, "stroke-width": 1 }, svg);
      });

      const cols = [
        {
          cx: 180,
          title: "(a) DMD (Reverse KL)",
          sub: "Global score diff · mode-seeking",
          foot: "Misses uncovered modes; unstable on outliers",
          footColor: P.muted,
          kind: "dmd"
        },
        {
          cx: 540,
          title: "(b) Balanced OTD (VDOT)",
          sub: "Hard marginals (r = u, c = μ) · squared-ℓ₂",
          foot: "Forces outlier mass & averages distinct modes",
          footColor: P.coral,
          kind: "vdot"
        },
        {
          cx: 900,
          title: "(c) Asymmetric UOT (VDOT++)",
          sub: "Relaxed student (τs ≪ τt) · ℓ₁ median cost",
          foot: "Attenuates student outliers; covers teacher modes",
          footColor: P.green,
          kind: "vdotpp"
        }
      ];

      const stuY = [94, 134, 174, 214];
      const tchY = [94, 134, 174, 214];

      cols.forEach((col) => {
        const g = svgEl("g", {}, svg);
        const sx = col.cx - 104;
        const tx = col.cx + 104;

        svgText(col.title, col.cx, 26, {
          "text-anchor": "middle", "font-family": SANS, "font-size": 15.5, "font-weight": 700,
          fill: col.kind === "vdotpp" ? P.green : P.ink
        }, g);

        svgText(col.sub, col.cx, 46, {
          "text-anchor": "middle", "font-family": SANS, "font-size": 12.5, fill: P.muted
        }, g);

        svgText("Student A", sx, 68, {
          "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 13.5, fill: P.blue
        }, g);
        svgText("Teacher B", tx, 68, {
          "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 13.5,
          fill: col.kind === "vdotpp" ? P.green : P.ink
        }, g);

        if (col.kind === "dmd") {
          [0, 1].forEach((i) => {
            svgEl("line", {
              x1: sx + 12, y1: stuY[i], x2: tx - 12, y2: tchY[i],
              stroke: `rgba(${P.blueRgb}, 0.45)`, "stroke-width": 1.6, "stroke-dasharray": "5 4"
            }, g);
          });
          animRefs.pulse = svgEl("circle", {
            cx: sx, cy: stuY[3], r: 12, fill: "none", stroke: P.coral, "stroke-width": 1.6
          }, g);
          svgText("gradient spike", sx + 22, stuY[3] + 4, {
            "text-anchor": "start", "font-family": SANS, "font-size": 11.5, "font-weight": 600, fill: P.coral
          }, g);
          svgText("missed modes", tx - 20, (tchY[2] + tchY[3]) / 2 + 4, {
            "text-anchor": "end", "font-family": SANS, "font-size": 11.5, fill: P.muted
          }, g);
        } else if (col.kind === "vdot") {
          const edges = [
            [0, 0, P.blueRgb, 0.62, 2.2],
            [1, 1, P.blueRgb, 0.50, 1.8],
            [1, 2, P.coralRgb, 0.46, 1.7],
            [2, 2, P.blueRgb, 0.45, 1.7],
            [2, 3, P.coralRgb, 0.50, 1.8],
            [3, 1, P.coralRgb, 0.42, 1.5],
            [3, 3, P.coralRgb, 0.65, 2.1]
          ];
          edges.forEach(([i, j, rgb, a, w]) => {
            svgEl("path", {
              d: `M ${sx + 11} ${stuY[i]} C ${col.cx - 24} ${stuY[i]}, ${col.cx + 24} ${tchY[j]}, ${tx - 11} ${tchY[j]}`,
              fill: "none", stroke: `rgba(${rgb}, ${a})`, "stroke-width": w
            }, g);
          });
          const mx = col.cx + 34, my = 166;
          svgEl("circle", {
            cx: mx, cy: my, r: 10, fill: P.bg, stroke: P.coral, "stroke-width": 1.6, "stroke-dasharray": "3 2"
          }, g);
          svgEl("path", { d: `M ${mx - 5} ${my} H ${mx + 5} M ${mx} ${my - 5} V ${my + 5}`, stroke: P.coral, "stroke-width": 1.6 }, g);
          svgText("b̄ᵢ (ℓ₂ mean blur)", mx - 14, my - 13, {
            "text-anchor": "end", "font-family": SANS, "font-size": 11.5, "font-weight": 600, fill: P.coral
          }, g);
        } else {
          const good = [
            { i: 0, j: 0, w: 2.6, a: 0.86 },
            { i: 1, j: 1, w: 2.6, a: 0.86 },
            { i: 2, j: 2, w: 2.5, a: 0.82 },
            { i: 2, j: 3, w: 1.8, a: 0.56 }
          ];
          good.forEach((e, idx) => {
            const x1 = sx + 11, y1 = stuY[e.i], x2 = tx - 11, y2 = tchY[e.j];
            const c1x = col.cx - 28, c2x = col.cx + 28;
            svgEl("path", {
              d: `M ${x1} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${x2} ${y2}`,
              fill: "none", stroke: `rgba(${P.greenRgb}, ${e.a})`, "stroke-width": e.w
            }, g);
            const dot = svgEl("circle", { r: 3.1, fill: P.green }, g);
            animRefs.particles.push({ dot, x1, y1, c1x, c1y: y1, c2x, c2y: y2, x2, y2, phase: idx * 0.26 });
          });
          svgEl("rect", {
            x: sx - 13, y: stuY[3] - 13, width: 26, height: 26, rx: 6,
            fill: "none", stroke: P.coral, "stroke-width": 1.3, "stroke-dasharray": "3 2.5"
          }, g);
          svgText("r₄ ≪ u₄ (attenuated)", sx + 22, stuY[3] + 4, {
            "text-anchor": "start", "font-family": SANS, "font-size": 11.5, "font-weight": 500, fill: P.muted
          }, g);
        }

        stuY.forEach((y, i) => {
          const isOut = i === 3;
          svgEl("circle", {
            cx: sx, cy: y, r: 8.2, fill: isOut ? P.coral : P.blue,
            opacity: col.kind === "vdotpp" && isOut ? 0.28 : 0.94
          }, g);
          svgText(isOut ? "a₄*" : `a${["₁", "₂", "₃"][i]}`, sx - 17, y + 4, {
            "text-anchor": "end", "font-family": SERIF, "font-style": "italic", "font-size": 13,
            fill: isOut ? P.coral : P.muted
          }, g);
        });

        tchY.forEach((y, j) => {
          svgEl("circle", {
            cx: tx, cy: y, r: 8.2, fill: col.kind === "vdotpp" ? P.green : P.ink,
            opacity: col.kind === "dmd" && j >= 2 ? 0.22 : 0.92
          }, g);
          svgText(`b${["₁", "₂", "₃", "₄"][j]}`, tx + 17, y + 4, {
            "text-anchor": "start", "font-family": SERIF, "font-style": "italic", "font-size": 13, fill: P.muted
          }, g);
        });

        svgText(col.foot, col.cx, 258, {
          "text-anchor": "middle", "font-family": SANS, "font-size": 12.5, "font-style": "italic",
          "font-weight": col.kind === "vdotpp" ? 600 : 400, fill: col.footColor
        }, g);
      });
    }

    function tick(now) {
      if (builtDark !== document.body.classList.contains("dark-mode")) build();
      const t = now * 0.001;
      if (animRefs.pulse) {
        const p = (t * 0.85) % 1;
        animRefs.pulse.setAttribute("r", (9 + p * 16).toFixed(2));
        animRefs.pulse.setAttribute("opacity", (1 - p).toFixed(3));
      }
      for (const item of animRefs.particles) {
        const u = (t * 0.46 + item.phase) % 1;
        const m = 1 - u;
        const x = m * m * m * item.x1 + 3 * m * m * u * item.c1x + 3 * m * u * u * item.c2x + u * u * u * item.x2;
        const y = m * m * m * item.y1 + 3 * m * m * u * item.c1y + 3 * m * u * u * item.c2y + u * u * u * item.y2;
        item.dot.setAttribute("cx", x.toFixed(2));
        item.dot.setAttribute("cy", y.toFixed(2));
      }
      requestAnimationFrame(tick);
    }

    build();
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 1. METHOD STAGE 1: 2-TIER SPATIAL-TOKEN ASYMMETRIC SINKHORN STAGE
  //    Tier 1 (Top): Isometric Video Frame Stacks + 4×2 Token Patch Heatmaps + Unobstructed Bipartite Ribbons
  //    Tier 2 (Bottom): Student Mass Chart (r_i/u_i) | Optimal Plan Matrix T* + Marginals | Teacher Coverage (c_j/μ_j)
  // =========================================================================
  function initSinkhornStage() {
    const svg = document.getElementById("sinkhorn-svg");
    if (!svg) return;

    // 8 spatial tokens arranged on a 4×2 video frame grid (gx in 0..3, gy in 0..1)
    const studentTokens = [
      { id: 0, sym: "a₁", gx: 0, gy: 0, feat: [0.22, 0.25], outlier: false },
      { id: 1, sym: "a₂", gx: 1, gy: 0, feat: [0.35, 0.46], outlier: false },
      { id: 2, sym: "a₃", gx: 1, gy: 1, feat: [0.46, 0.70], outlier: false },
      { id: 3, sym: "a₄", gx: 0, gy: 1, feat: [0.18, 0.60], outlier: false },
      { id: 4, sym: "a₅", gx: 2, gy: 1, feat: [0.70, 0.20], outlier: false },
      { id: 5, sym: "a₆*", gx: 2, gy: 0, feat: [1.55, 1.42], outlier: true },
      { id: 6, sym: "a₇*", gx: 3, gy: 0, feat: [1.48, -0.58], outlier: true },
      { id: 7, sym: "a₈*", gx: 3, gy: 1, feat: [-0.62, 1.45], outlier: true }
    ];

    const teacherTokens = [
      { id: 0, sym: "b₁", gx: 0, gy: 0, feat: [0.24, 0.23], hard: false },
      { id: 1, sym: "b₂", gx: 1, gy: 0, feat: [0.37, 0.44], hard: false },
      { id: 2, sym: "b₃", gx: 1, gy: 1, feat: [0.48, 0.68], hard: false },
      { id: 3, sym: "b₄", gx: 0, gy: 1, feat: [0.20, 0.58], hard: false },
      { id: 4, sym: "b₅", gx: 2, gy: 1, feat: [0.68, 0.21], hard: false },
      { id: 5, sym: "b₆", gx: 2, gy: 0, feat: [0.66, 0.78], hard: true },
      { id: 6, sym: "b₇", gx: 3, gy: 0, feat: [0.84, 0.56], hard: true },
      { id: 7, sym: "b₈", gx: 3, gy: 1, feat: [0.33, 0.86], hard: true }
    ];

    const N = 8, M = 8;

    const state = {
      mode: "vdotpp",
      tauS: 0.1,
      tauT: 10.0,
      eps: 0.1,
      costType: "l1",
      hoverS: -1,
      hoverT: -1,
      targetPlan: Array.from({ length: N }, () => new Float64Array(M)),
      dispPlan: Array.from({ length: N }, () => new Float64Array(M)),
      targetRow: new Float64Array(N),
      dispRow: new Float64Array(N),
      targetCol: new Float64Array(M),
      dispCol: new Float64Array(M),
      totalMass: 1.0,
      rhoS: 0.5,
      rhoT: 0.99
    };

    const modeBtns = document.querySelectorAll("[data-ot-mode]");
    const sTauS = document.getElementById("slider-tau-s");
    const sTauT = document.getElementById("slider-tau-t");
    const sEps = document.getElementById("slider-eps");
    const vTauS = document.getElementById("val-tau-s");
    const vTauT = document.getElementById("val-tau-t");
    const vEps = document.getElementById("val-eps");
    const capEl = document.getElementById("ot-mode-caption");

    function solveSinkhorn(snapImmediate) {
      const eps = state.eps;
      const isBal = state.mode === "vdot";
      state.rhoS = isBal ? 1.0 : state.tauS / (state.tauS + eps);
      state.rhoT = isBal ? 1.0 : state.tauT / (state.tauT + eps);

      if (state.mode === "dmd") {
        state.totalMass = 0;
        for (let i = 0; i < N; i++) {
          state.targetRow[i] = 1.0 / N;
          for (let j = 0; j < M; j++) state.targetPlan[i][j] = 0;
        }
        for (let j = 0; j < M; j++) {
          state.targetCol[j] = j >= 5 ? (0.08 / M) : (0.96 / M);
        }
      } else {
        const C = Array.from({ length: N }, (_, i) => {
          const row = new Float64Array(M);
          const si = studentTokens[i].feat;
          for (let j = 0; j < M; j++) {
            const tj = teacherTokens[j].feat;
            const dx = si[0] - tj[0], dy = si[1] - tj[1];
            row[j] = state.costType === "l1" ? Math.abs(dx) + Math.abs(dy) : 0.5 * (dx * dx + dy * dy);
          }
          return row;
        });

        const logU = Math.log(1.0 / N), logMu = Math.log(1.0 / M);
        const f = new Float64Array(N), g = new Float64Array(M);
        const tmpR = new Float64Array(M), tmpC = new Float64Array(N);

        for (let it = 0; it < 60; it++) {
          for (let i = 0; i < N; i++) {
            for (let j = 0; j < M; j++) tmpR[j] = -C[i][j] / eps + g[j];
            f[i] = state.rhoS * (logU - logSumExp(tmpR));
          }
          for (let j = 0; j < M; j++) {
            for (let i = 0; i < N; i++) tmpC[i] = -C[i][j] / eps + f[i];
            g[j] = state.rhoT * (logMu - logSumExp(tmpC));
          }
        }

        let tot = 0;
        state.targetRow.fill(0);
        state.targetCol.fill(0);
        for (let i = 0; i < N; i++) {
          for (let j = 0; j < M; j++) {
            const p = Math.exp(f[i] + g[j] - C[i][j] / eps);
            state.targetPlan[i][j] = p;
            state.targetRow[i] += p;
            state.targetCol[j] += p;
            tot += p;
          }
        }
        state.totalMass = tot;
      }

      if (snapImmediate) {
        for (let i = 0; i < N; i++) {
          state.dispRow[i] = state.targetRow[i];
          for (let j = 0; j < M; j++) state.dispPlan[i][j] = state.targetPlan[i][j];
        }
        for (let j = 0; j < M; j++) state.dispCol[j] = state.targetCol[j];
      }

      if (vTauS) vTauS.textContent = isBal ? "∞" : state.tauS.toFixed(2);
      if (vTauT) vTauT.textContent = isBal ? "∞" : state.tauT.toFixed(2);
      if (vEps) vEps.textContent = state.eps.toFixed(2);

      const u0 = 1.0 / N, mu0 = 1.0 / M;
      const outPct = (((state.targetRow[5] + state.targetRow[6] + state.targetRow[7]) / 3 / u0) * 100).toFixed(0);
      const tchPct = (((state.targetCol[5] + state.targetCol[6] + state.targetCol[7]) / 3 / mu0) * 100).toFixed(0);

      if (!capEl) return;
      if (state.mode === "dmd") {
        capEl.innerHTML =
          "<strong>(a) DMD (Reverse KL):</strong> Video-level score difference without an explicit spatial plan <em>T*</em>. Uncovered teacher regions (<em>b</em><sub>6</sub>–<em>b</em><sub>8</sub>) receive vanishing pull, whereas unsupported student patches (<em>a</em><sub>6</sub>*–<em>a</em><sub>8</sub>*) cause unstable local gradients.";
      } else if (isBal) {
        capEl.innerHTML =
          `<strong>(b) Balanced OTD / VDOT (τ<sub>s</sub>, τ<sub>t</sub> → ∞, ρ<sub>s</sub> = ρ<sub>t</sub> = 1):</strong> Total mass κ = 1.00. Hard marginals force outlier patches to retain <strong>${outPct}%</strong> mass, creating mismatched cross-region couplings when valid frames differ in layout.`;
      } else if (state.mode === "sym") {
        capEl.innerHTML =
          `<strong>(c) Symmetric UOT (τ<sub>s</sub> = τ<sub>t</sub> = 0.10):</strong> Total mass κ = ${state.totalMass.toFixed(2)}. Relaxing both marginals suppresses student outliers (${outPct}%) but simultaneously drops diverse teacher modes to <strong>${tchPct}%</strong> coverage, degrading motion freedom.`;
      } else {
        capEl.innerHTML =
          `<strong>(d) Asymmetric UOT / VDOT++ (ρ<sub>s</sub> = ${state.rhoS.toFixed(2)}, ρ<sub>t</sub> = ${state.rhoT.toFixed(2)}):</strong> Total mass κ = ${state.totalMass.toFixed(2)} · Unreliable student mass <em>r<sub>i</sub>/u<sub>i</sub></em> = <strong>${outPct}%</strong> · Diverse teacher coverage <em>c<sub>j</sub>/μ<sub>j</sub></em> = <strong>${tchPct}%</strong>. Hover over any video patch, token, or matrix cell to inspect.`;
      }
    }

    function setPreset(mode, snap) {
      state.mode = mode;
      modeBtns.forEach((b) => b.classList.toggle("on", b.dataset.otMode === mode));
      const lock = mode === "dmd" || mode === "vdot";
      if (sTauS) sTauS.disabled = lock;
      if (sTauT) sTauT.disabled = lock;
      if (sEps) sEps.disabled = mode === "dmd";

      if (mode === "vdot") {
        state.tauS = 12; state.tauT = 12; state.eps = 0.1; state.costType = "l2";
      } else if (mode === "sym") {
        state.tauS = 0.1; state.tauT = 0.1; state.eps = 0.1; state.costType = "l1";
      } else if (mode === "vdotpp") {
        state.tauS = 0.1; state.tauT = 10.0; state.eps = 0.1; state.costType = "l1";
      }
      if (sTauS && mode !== "vdot") sTauS.value = state.tauS;
      if (sTauT && mode !== "vdot") sTauT.value = state.tauT;
      if (sEps) sEps.value = state.eps;
      solveSinkhorn(!!snap);
    }

    modeBtns.forEach((b) => b.addEventListener("click", () => setPreset(b.dataset.otMode, false)));
    [sTauS, sTauT, sEps].forEach((el) => {
      if (!el) return;
      el.addEventListener("input", () => {
        state.mode = "custom";
        modeBtns.forEach((b) => b.classList.remove("on"));
        state.tauS = parseFloat(sTauS.value);
        state.tauT = parseFloat(sTauT.value);
        state.eps = parseFloat(sEps.value);
        state.costType = "l1";
        solveSinkhorn(false);
      });
    });

    // Build reusable SVG DOM structure once per theme so transitions interpolate at 60 FPS!
    let builtDark = null;
    let dom = null;

    const portLY = (i) => 42 + i * 26.5;
    const portRY = (j) => 42 + j * 26.5;
    const portLX = 294;
    const portRX = 746;

    function buildDOM() {
      const P = getPalette();
      builtDark = P.dark;
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      const defs = svgEl("defs", {}, svg);
      const cpStu = svgEl("clipPath", { id: "clip-stu-frame" }, defs);
      svgEl("rect", { x: 18, y: 58, width: 208, height: 120, rx: 7 }, cpStu);
      const cpTch = svgEl("clipPath", { id: "clip-tch-frame" }, defs);
      svgEl("rect", { x: 814, y: 58, width: 208, height: 120, rx: 7 }, cpTch);

      // Matrix colorbar gradient
      const gradCB = svgEl("linearGradient", { id: "mat-cb-grad", x1: "0", y1: "1", x2: "0", y2: "0" }, defs);
      svgEl("stop", { offset: "0%", "stop-color": P.panel }, gradCB);
      svgEl("stop", { offset: "50%", "stop-color": `rgba(${P.greenRgb}, 0.52)` }, gradCB);
      svgEl("stop", { offset: "100%", "stop-color": P.green }, gradCB);

      // ---- TIER 1: ISOMETRIC VIDEO STACKS (LEFT & RIGHT) + UNOBSTRUCTED BIPARTITE STAGE (CENTER) ----
      // Left Student Frame Stack (q-2, q-1 slabs behind active frame q)
      svgText("Student Frame Aₜ,q", 122, 22, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 13.5, "font-weight": 700, fill: P.ink
      }, svg);
      const stuSub = svgEl("text", {
        x: 122, y: 40, "text-anchor": "middle", "font-family": SANS, "font-size": 11.5, fill: P.muted
      }, svg);
      stuSub.innerHTML = `<tspan font-family="${SERIF}" font-style="italic">x̂</tspan><tspan font-size="8.5" dy="2">0</tspan><tspan font-size="8.5" dy="-6">fake</tspan><tspan dy="4"> · 4×2 spatial tokens</tspan>`;

      [2, 1].forEach((k) => {
        svgEl("rect", {
          x: 18 + k * 7, y: 58 - k * 5.5, width: 208, height: 120, rx: 7,
          fill: P.panel2, stroke: P.border, "stroke-width": 1
        }, svg);
      });
      svgEl("image", {
        href: "static/posters/abl_part_l2.jpg",
        x: 18, y: 58, width: 208, height: 120,
        preserveAspectRatio: "xMidYMid slice",
        "clip-path": "url(#clip-stu-frame)"
      }, svg);

      const stuPatches = [];
      const pw = 208 / 4, ph = 120 / 2;
      studentTokens.forEach((tok, i) => {
        const px = 18 + tok.gx * pw, py = 58 + tok.gy * ph;
        const gP = svgEl("g", { style: "cursor:pointer" }, svg);
        const overlay = svgEl("rect", {
          x: px + 0.8, y: py + 0.8, width: pw - 1.6, height: ph - 1.6,
          fill: "transparent", stroke: "rgba(255,255,255,0.45)", "stroke-width": 1
        }, gP);
        const badgeBg = svgEl("rect", {
          x: px + 3, y: py + 3, width: tok.outlier ? 24 : 20, height: 15, rx: 3.5,
          fill: "rgba(0,0,0,0.62)"
        }, gP);
        svgText(tok.sym, px + (tok.outlier ? 15 : 13), py + 14, {
          "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 11,
          "font-weight": 700, fill: tok.outlier ? "#ffb49a" : "#ffffff"
        }, gP);
        gP.addEventListener("mouseenter", () => { state.hoverS = i; });
        gP.addEventListener("mouseleave", () => { state.hoverS = -1; });
        stuPatches.push({ overlay, badgeBg });
      });
      svgEl("rect", {
        x: 18, y: 58, width: 208, height: 120, rx: 7, fill: "none", stroke: P.border, "stroke-width": 1.2
      }, svg);

      const rhoSPill = svgEl("rect", {
        x: 34, y: 192, width: 176, height: 24, rx: 12, fill: P.panel, stroke: P.border, "stroke-width": 1
      }, svg);
      const rhoSText = svgText("", 122, 208, {
        "text-anchor": "middle", "font-family": MONO, "font-size": 11, fill: P.blue
      }, svg);
      svgText("Red contour: attenuated patch (rᵢ/uᵢ < 0.5)", 122, 233, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 10.8, fill: P.muted
      }, svg);

      // Right Teacher Frame Stack
      svgText("Teacher Frame Bₜ,q", 918, 22, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 13.5, "font-weight": 700, fill: P.ink
      }, svg);
      const tchSub = svgEl("text", {
        x: 918, y: 40, "text-anchor": "middle", "font-family": SANS, "font-size": 11.5, fill: P.muted
      }, svg);
      tchSub.innerHTML = `<tspan font-family="${SERIF}" font-style="italic">x̂</tspan><tspan font-size="8.5" dy="2">0</tspan><tspan font-size="8.5" dy="-6">real</tspan><tspan dy="4"> · diverse valid realization</tspan>`;

      [2, 1].forEach((k) => {
        svgEl("rect", {
          x: 814 + k * 7, y: 58 - k * 5.5, width: 208, height: 120, rx: 7,
          fill: P.panel2, stroke: P.border, "stroke-width": 1
        }, svg);
      });
      svgEl("image", {
        href: "static/posters/abl_part_l1.jpg",
        x: 814, y: 58, width: 208, height: 120,
        preserveAspectRatio: "xMidYMid slice",
        "clip-path": "url(#clip-tch-frame)"
      }, svg);

      const tchPatches = [];
      teacherTokens.forEach((tok, j) => {
        const px = 814 + tok.gx * pw, py = 58 + tok.gy * ph;
        const gP = svgEl("g", { style: "cursor:pointer" }, svg);
        const overlay = svgEl("rect", {
          x: px + 0.8, y: py + 0.8, width: pw - 1.6, height: ph - 1.6,
          fill: "transparent", stroke: "rgba(255,255,255,0.45)", "stroke-width": 1
        }, gP);
        svgEl("rect", {
          x: px + 3, y: py + 3, width: 20, height: 15, rx: 3.5, fill: "rgba(0,0,0,0.62)"
        }, gP);
        svgText(tok.sym, px + 13, py + 14, {
          "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 11,
          "font-weight": 700, fill: "#c8f7dc"
        }, gP);
        gP.addEventListener("mouseenter", () => { state.hoverT = j; });
        gP.addEventListener("mouseleave", () => { state.hoverT = -1; });
        tchPatches.push({ overlay });
      });
      svgEl("rect", {
        x: 814, y: 58, width: 208, height: 120, rx: 7, fill: "none", stroke: P.border, "stroke-width": 1.2
      }, svg);

      svgEl("rect", {
        x: 830, y: 192, width: 176, height: 24, rx: 12, fill: P.panel, stroke: P.border, "stroke-width": 1
      }, svg);
      const rhoTText = svgText("", 918, 208, {
        "text-anchor": "middle", "font-family": MONO, "font-size": 11, fill: P.green
      }, svg);
      svgText("All teacher modes preserved (cⱼ ≈ μⱼ)", 918, 233, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 10.8, fill: P.muted
      }, svg);

      // Center Unobstructed Bipartite Ribbon Stage (x = 264..776)
      svgText("Within-Frame Spatial Transport Couplings T*ᵢⱼ", 520, 22, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 13, "font-weight": 700, fill: P.ink
      }, svg);

      const gRibbons = svgEl("g", {}, svg);
      const ribbons = Array.from({ length: N }, (_, i) =>
        Array.from({ length: M }, (__, j) => {
          const y1 = portLY(i), y2 = portRY(j);
          const c1x = portLX + 148, c2x = portRX - 148;
          const path = svgEl("path", {
            d: `M ${portLX + 10} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${portRX - 10} ${y2}`,
            fill: "none", stroke: "transparent", "stroke-width": 1, "stroke-linecap": "round"
          }, gRibbons);
          const dot = svgEl("circle", { r: 2.6, fill: P.green, opacity: 0 }, gRibbons);
          return { path, dot, x1: portLX + 10, y1, c1x, c1y: y1, c2x, c2y: y2, x2: portRX - 10, y2, phase: (i * 0.21 + j * 0.13) % 1 };
        })
      );

      // DMD local dashed lines + outlier pulses
      const gDmd = svgEl("g", { opacity: 0 }, svg);
      for (let i = 0; i < 5; i++) {
        svgEl("line", {
          x1: portLX + 10, y1: portLY(i), x2: portRX - 10, y2: portRY(i),
          stroke: `rgba(${P.blueRgb}, 0.36)`, "stroke-width": 1.4, "stroke-dasharray": "5 4"
        }, gDmd);
      }
      const dmdPulses = [5, 6, 7].map((i) =>
        svgEl("circle", { cx: portLX, cy: portLY(i), r: 10, fill: "none", stroke: P.coral, "stroke-width": 1.5 }, gDmd)
      );
      svgText("Pointwise score difference only (no spatial transport plan T*)", 520, 136, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 12, "font-style": "italic", fill: P.muted
      }, gDmd);

      // Student & Teacher Token Ports
      const stuNodes = studentTokens.map((tok, i) => {
        const y = portLY(i);
        const gN = svgEl("g", { style: "cursor:pointer" }, svg);
        const ring = svgEl("rect", {
          x: portLX - 11, y: y - 11, width: 22, height: 22, rx: 5,
          fill: "none", stroke: P.coral, "stroke-width": 1.1, "stroke-dasharray": "2.5 2", opacity: 0
        }, gN);
        const circ = svgEl("circle", { cx: portLX, cy: y, r: 7.5, fill: tok.outlier ? P.coral : P.blue }, gN);
        svgText(tok.sym, portLX - 15, y + 4, {
          "text-anchor": "end", "font-family": SERIF, "font-style": "italic", "font-size": 12.5,
          fill: tok.outlier ? P.coral : P.ink
        }, gN);
        gN.addEventListener("mouseenter", () => { state.hoverS = i; });
        gN.addEventListener("mouseleave", () => { state.hoverS = -1; });
        return { circ, ring };
      });

      const tchNodes = teacherTokens.map((tok, j) => {
        const y = portRY(j);
        const gN = svgEl("g", { style: "cursor:pointer" }, svg);
        const circ = svgEl("circle", { cx: portRX, cy: y, r: 7.5, fill: P.green }, gN);
        svgText(tok.sym, portRX + 15, y + 4, {
          "text-anchor": "start", "font-family": SERIF, "font-style": "italic", "font-size": 12.5, fill: P.ink
        }, gN);
        gN.addEventListener("mouseenter", () => { state.hoverT = j; });
        gN.addEventListener("mouseleave", () => { state.hoverT = -1; });
        return { circ };
      });

      // ---- TIER 2: DEDICATED QUANTITATIVE DOCK (y = 258..436) ----
      svgEl("line", { x1: 18, y1: 254, x2: 1022, y2: 254, stroke: P.hairline, "stroke-width": 1 }, svg);
      svgEl("line", { x1: 348, y1: 266, x2: 348, y2: 430, stroke: P.hairline, "stroke-width": 1 }, svg);
      svgEl("line", { x1: 692, y1: 266, x2: 692, y2: 430, stroke: P.hairline, "stroke-width": 1 }, svg);

      // Dock 1 (Left): Student Relative Token Mass Bar Chart r_i / u_i
      svgText("Student Relative Token Mass  rᵢ / uᵢ", 180, 276, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 12.5, "font-weight": 700, fill: P.ink
      }, svg);
      const chartL = { x: 34, y: 294, w: 292, h: 102 };
      const refYL = chartL.y + chartL.h - (1.0 / 1.35) * chartL.h;
      svgEl("line", {
        x1: chartL.x, y1: refYL, x2: chartL.x + chartL.w, y2: refYL,
        stroke: P.border, "stroke-width": 1, "stroke-dasharray": "3 3"
      }, svg);
      svgText("1.0", chartL.x - 5, refYL + 3.5, {
        "text-anchor": "end", "font-family": MONO, "font-size": 9.5, fill: P.muted
      }, svg);
      svgEl("line", {
        x1: chartL.x, y1: chartL.y + chartL.h, x2: chartL.x + chartL.w, y2: chartL.y + chartL.h,
        stroke: P.border, "stroke-width": 1
      }, svg);

      const stuBars = studentTokens.map((tok, i) => {
        const colW = chartL.w / N;
        const bx = chartL.x + i * colW + 7, bw = colW - 14;
        const rect = svgEl("rect", {
          x: bx, y: chartL.y + chartL.h - 2, width: bw, height: 2, rx: 2.5, fill: P.blue, style: "cursor:pointer"
        }, svg);
        const valTxt = svgText("", bx + bw / 2, chartL.y + chartL.h - 6, {
          "text-anchor": "middle", "font-family": MONO, "font-size": 9.5, fill: P.muted
        }, svg);
        svgText(tok.sym, bx + bw / 2, chartL.y + chartL.h + 15, {
          "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 12,
          fill: tok.outlier ? P.coral : P.ink
        }, svg);
        rect.addEventListener("mouseenter", () => { state.hoverS = i; });
        rect.addEventListener("mouseleave", () => { state.hoverS = -1; });
        return { rect, valTxt, bx, bw };
      });

      // Dock 2 (Center): Dedicated 8×8 Matrix T* + (u, r) left strips + (μ, c) top strips + Colorbar
      svgText("Optimal Transport Plan  T* (8×8)", 520, 276, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 12.5, "font-weight": 700, fill: P.ink
      }, svg);

      const mat = { x: 460, y: 312, s: 108 };
      const cell = (mat.s - 8) / M;

      // Top μ & c strips (labels placed cleanly to the right of the horizontal strips)
      svgText("μ", mat.x + mat.s + 5, mat.y - 15.5, {
        "text-anchor": "start", "font-family": SERIF, "font-style": "italic", "font-size": 10.5, fill: P.muted
      }, svg);
      svgText("c", mat.x + mat.s + 5, mat.y - 6.5, {
        "text-anchor": "start", "font-family": SERIF, "font-style": "italic", "font-size": 10.5, fill: P.ink
      }, svg);
      const topStripC = Array.from({ length: M }, (_, j) => {
        const cx = mat.x + 4 + j * cell + 0.8, cw = cell - 1.6;
        svgEl("rect", { x: cx, y: mat.y - 21, width: cw, height: 6.5, rx: 1, fill: `rgba(${P.greenRgb},0.22)`, stroke: P.border, "stroke-width": 0.6 }, svg);
        return svgEl("rect", { x: cx, y: mat.y - 12, width: cw, height: 6.5, rx: 1, fill: P.green }, svg);
      });

      // Left u & r strips (labels placed cleanly above the two vertical columns)
      svgText("u", mat.x - 18.5, mat.y - 3, {
        "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 10.5, fill: P.muted
      }, svg);
      svgText("r", mat.x - 9.5, mat.y - 3, {
        "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 10.5, fill: P.ink
      }, svg);
      const leftStripR = Array.from({ length: N }, (_, i) => {
        const cy = mat.y + 4 + i * cell + 0.8, ch = cell - 1.6;
        svgEl("rect", { x: mat.x - 22, y: cy, width: 6.5, height: ch, rx: 1, fill: `rgba(${P.blueRgb},0.22)`, stroke: P.border, "stroke-width": 0.6 }, svg);
        return svgEl("rect", { x: mat.x - 13, y: cy, width: 6.5, height: ch, rx: 1, fill: P.blue }, svg);
      });

      svgEl("rect", { x: mat.x, y: mat.y, width: mat.s, height: mat.s, rx: 5, fill: P.panel, stroke: P.border, "stroke-width": 1 }, svg);
      const matCells = Array.from({ length: N }, (_, i) =>
        Array.from({ length: M }, (__, j) => {
          const r = svgEl("rect", {
            x: (mat.x + 4 + j * cell + 0.8).toFixed(1),
            y: (mat.y + 4 + i * cell + 0.8).toFixed(1),
            width: (cell - 1.6).toFixed(1),
            height: (cell - 1.6).toFixed(1),
            rx: 1.5, fill: "transparent", style: "cursor:pointer"
          }, svg);
          r.addEventListener("mouseenter", () => { state.hoverS = i; state.hoverT = j; });
          r.addEventListener("mouseleave", () => { state.hoverS = -1; state.hoverT = -1; });
          return r;
        })
      );

      // Colorbar right of matrix
      svgEl("rect", { x: mat.x + mat.s + 18, y: mat.y, width: 8, height: mat.s, rx: 2, fill: "url(#mat-cb-grad)", stroke: P.border, "stroke-width": 0.7 }, svg);
      svgText("1", mat.x + mat.s + 30, mat.y + 8, { "font-family": MONO, "font-size": 9.5, fill: P.muted }, svg);
      svgText("0", mat.x + mat.s + 30, mat.y + mat.s, { "font-family": MONO, "font-size": 9.5, fill: P.muted }, svg);

      const matSummary = svgText("", 520, 434, {
        "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 12.5, fill: P.ink
      }, svg);

      // Dock 3 (Right): Teacher Mode Coverage Bar Chart c_j / μ_j
      svgText("Teacher Mode Coverage  cⱼ / μⱼ", 860, 276, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 12.5, "font-weight": 700, fill: P.ink
      }, svg);
      const chartR = { x: 718, y: 294, w: 292, h: 102 };
      svgEl("line", {
        x1: chartR.x, y1: refYL, x2: chartR.x + chartR.w, y2: refYL,
        stroke: P.border, "stroke-width": 1, "stroke-dasharray": "3 3"
      }, svg);
      svgText("1.0", chartR.x - 5, refYL + 3.5, {
        "text-anchor": "end", "font-family": MONO, "font-size": 9.5, fill: P.muted
      }, svg);
      svgEl("line", {
        x1: chartR.x, y1: chartR.y + chartR.h, x2: chartR.x + chartR.w, y2: chartR.y + chartR.h,
        stroke: P.border, "stroke-width": 1
      }, svg);

      const tchBars = teacherTokens.map((tok, j) => {
        const colW = chartR.w / M;
        const bx = chartR.x + j * colW + 7, bw = colW - 14;
        const rect = svgEl("rect", {
          x: bx, y: chartR.y + chartR.h - 2, width: bw, height: 2, rx: 2.5, fill: P.green, style: "cursor:pointer"
        }, svg);
        const valTxt = svgText("", bx + bw / 2, chartR.y + chartR.h - 6, {
          "text-anchor": "middle", "font-family": MONO, "font-size": 9.5, fill: P.muted
        }, svg);
        svgText(tok.sym, bx + bw / 2, chartR.y + chartR.h + 15, {
          "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 12, fill: P.ink
        }, svg);
        rect.addEventListener("mouseenter", () => { state.hoverT = j; });
        rect.addEventListener("mouseleave", () => { state.hoverT = -1; });
        return { rect, valTxt, bx, bw };
      });

      dom = {
        P, stuPatches, tchPatches, rhoSPill, rhoSText, rhoTText,
        ribbons, gRibbons, gDmd, dmdPulses, stuNodes, tchNodes,
        stuBars, tchBars, chartL, chartR, topStripC, leftStripR, matCells, matSummary
      };
    }

    function tick(now) {
      if (builtDark !== document.body.classList.contains("dark-mode") || !dom) buildDOM();
      const P = dom.P;
      const t = now * 0.001;
      const u0 = 1.0 / N, mu0 = 1.0 / M;

      // Smooth exponential interpolation toward target Sinkhorn solution
      const easeK = 0.2;
      for (let i = 0; i < N; i++) {
        state.dispRow[i] += (state.targetRow[i] - state.dispRow[i]) * easeK;
        for (let j = 0; j < M; j++) {
          state.dispPlan[i][j] += (state.targetPlan[i][j] - state.dispPlan[i][j]) * easeK;
        }
      }
      for (let j = 0; j < M; j++) {
        state.dispCol[j] += (state.targetCol[j] - state.dispCol[j]) * easeK;
      }

      const isDmd = state.mode === "dmd";
      dom.gDmd.setAttribute("opacity", isDmd ? "1" : "0");
      dom.gRibbons.setAttribute("opacity", isDmd ? "0" : "1");

      dom.rhoSText.textContent = isDmd ? "No OT damping" : `ρs = τs/(τs+ε) = ${state.rhoS.toFixed(2)}`;
      dom.rhoTText.textContent = isDmd ? "Mode-seeking KL" : `ρt = τt/(τt+ε) = ${state.rhoT.toFixed(2)}`;

      if (isDmd) {
        dom.dmdPulses.forEach((c, k) => {
          const p = (t * 0.8 + k * 0.3) % 1;
          c.setAttribute("r", (8 + p * 14).toFixed(1));
          c.setAttribute("opacity", (1 - p).toFixed(2));
        });
      }

      // Update ribbons & flowing mass particles
      for (let i = 0; i < N; i++) {
        const bad = studentTokens[i].outlier;
        for (let j = 0; j < M; j++) {
          const rb = dom.ribbons[i][j];
          const w = state.dispPlan[i][j] * N;
          if (isDmd || w < 0.035) {
            rb.path.setAttribute("stroke", "transparent");
            rb.dot.setAttribute("opacity", "0");
            continue;
          }
          const focused =
            (state.hoverS === -1 && state.hoverT === -1) ||
            state.hoverS === i ||
            state.hoverT === j;
          const fade = focused ? 1 : 0.1;
          const rgb = bad ? P.coralRgb : state.mode === "vdotpp" ? P.greenRgb : P.blueRgb;
          const alpha = Math.min(0.86, 0.14 + w * 0.68) * fade;
          rb.path.setAttribute("stroke", `rgba(${rgb}, ${alpha.toFixed(3)})`);
          rb.path.setAttribute("stroke-width", Math.max(1.0, Math.min(4.2, w * 3.5)).toFixed(2));

          if (w > 0.14 && focused) {
            const u = (t * 0.38 + rb.phase) % 1;
            const m = 1 - u;
            const x = m * m * m * rb.x1 + 3 * m * m * u * rb.c1x + 3 * m * u * u * rb.c2x + u * u * u * rb.x2;
            const y = m * m * m * rb.y1 + 3 * m * m * u * rb.c1y + 3 * m * u * u * rb.c2y + u * u * u * rb.y2;
            rb.dot.setAttribute("cx", x.toFixed(1));
            rb.dot.setAttribute("cy", y.toFixed(1));
            rb.dot.setAttribute("fill", bad ? P.coral : state.mode === "vdotpp" ? P.green : P.blue);
            rb.dot.setAttribute("opacity", "0.95");
          } else {
            rb.dot.setAttribute("opacity", "0");
          }
        }
      }

      // Update Student video frame patches, ports, left matrix strips, and left bar chart
      for (let i = 0; i < N; i++) {
        const ratio = state.dispRow[i] / u0;
        const atten = !isDmd && ratio < 0.48;
        const hov = state.hoverS === i;

        // Frame patch heatmap (Paper Fig. 2 style: red dashed contour when r_i/u_i < 0.5)
        const sp = dom.stuPatches[i];
        if (atten) {
          sp.overlay.setAttribute("fill", "rgba(224, 83, 47, 0.30)");
          sp.overlay.setAttribute("stroke", "#ff6b4a");
          sp.overlay.setAttribute("stroke-width", hov ? "2.4" : "1.8");
          sp.overlay.setAttribute("stroke-dasharray", "4 2.5");
        } else {
          sp.overlay.setAttribute("fill", hov ? `rgba(${P.blueRgb}, 0.24)` : "transparent");
          sp.overlay.setAttribute("stroke", hov ? "#ffffff" : "rgba(255,255,255,0.45)");
          sp.overlay.setAttribute("stroke-width", hov ? "2.2" : "1");
          sp.overlay.removeAttribute("stroke-dasharray");
        }

        // Port node
        dom.stuNodes[i].ring.setAttribute("opacity", atten ? "1" : "0");
        dom.stuNodes[i].circ.setAttribute("opacity", clamp(0.24 + ratio * 0.76, 0.24, 1).toFixed(2));
        dom.stuNodes[i].circ.setAttribute("stroke", hov ? P.ink : "none");
        dom.stuNodes[i].circ.setAttribute("stroke-width", "2");

        // Bar chart
        const bh = Math.max(2, (Math.min(1.35, ratio) / 1.35) * dom.chartL.h);
        const by = dom.chartL.y + dom.chartL.h - bh;
        dom.stuBars[i].rect.setAttribute("y", by.toFixed(1));
        dom.stuBars[i].rect.setAttribute("height", bh.toFixed(1));
        dom.stuBars[i].rect.setAttribute("fill", ratio < 0.5 ? P.coral : P.blue);
        dom.stuBars[i].valTxt.setAttribute("y", (by - 4).toFixed(1));
        dom.stuBars[i].valTxt.textContent = hov || i === 0 || i === 5 ? `${ratio.toFixed(2)}` : "";

        // Matrix left strip & cells
        dom.leftStripR[i].setAttribute("fill", ratio < 0.5 ? P.coral : P.blue);
        dom.leftStripR[i].setAttribute("opacity", isDmd ? "0.15" : clamp(ratio, 0.16, 1).toFixed(2));

        for (let j = 0; j < M; j++) {
          const val = state.dispPlan[i][j] * N;
          const a = isDmd ? 0 : Math.min(0.95, Math.pow(Math.max(0, val), 0.62));
          const badCell = studentTokens[i].outlier && val > 0.14;
          const rgb = badCell ? P.coralRgb : state.mode === "vdotpp" ? P.greenRgb : P.blueRgb;
          dom.matCells[i][j].setAttribute("fill", a > 0.025 ? `rgba(${rgb}, ${a.toFixed(3)})` : "transparent");
        }
      }

      // Update Teacher video frame patches, ports, top matrix strips, and right bar chart
      for (let j = 0; j < M; j++) {
        const ratio = state.dispCol[j] / mu0;
        const missed = ratio < 0.55;
        const hov = state.hoverT === j;

        const tp = dom.tchPatches[j];
        if (missed) {
          tp.overlay.setAttribute("fill", "rgba(0, 0, 0, 0.48)");
          tp.overlay.setAttribute("stroke", P.coral);
          tp.overlay.setAttribute("stroke-width", "1.6");
          tp.overlay.setAttribute("stroke-dasharray", "4 2.5");
        } else {
          tp.overlay.setAttribute("fill", hov ? `rgba(${P.greenRgb}, 0.24)` : "transparent");
          tp.overlay.setAttribute("stroke", hov ? "#ffffff" : "rgba(255,255,255,0.45)");
          tp.overlay.setAttribute("stroke-width", hov ? "2.2" : "1");
          tp.overlay.removeAttribute("stroke-dasharray");
        }

        dom.tchNodes[j].circ.setAttribute("fill", missed ? P.faint : P.green);
        dom.tchNodes[j].circ.setAttribute("opacity", clamp(0.24 + ratio * 0.76, 0.24, 1).toFixed(2));
        dom.tchNodes[j].circ.setAttribute("stroke", hov ? P.ink : "none");
        dom.tchNodes[j].circ.setAttribute("stroke-width", "2");

        const bh = Math.max(2, (Math.min(1.35, ratio) / 1.35) * dom.chartR.h);
        const by = dom.chartR.y + dom.chartR.h - bh;
        dom.tchBars[j].rect.setAttribute("y", by.toFixed(1));
        dom.tchBars[j].rect.setAttribute("height", bh.toFixed(1));
        dom.tchBars[j].rect.setAttribute("fill", ratio > 0.7 ? P.green : P.coral);
        dom.tchBars[j].valTxt.setAttribute("y", (by - 4).toFixed(1));
        dom.tchBars[j].valTxt.textContent = hov || j === 0 || j === 5 ? `${ratio.toFixed(2)}` : "";

        dom.topStripC[j].setAttribute("fill", ratio > 0.7 ? P.green : P.coral);
        dom.topStripC[j].setAttribute("opacity", isDmd ? "0.15" : clamp(ratio, 0.16, 1).toFixed(2));
      }

      dom.matSummary.textContent = isDmd
        ? "No coupling plan T*"
        : state.mode === "vdot"
        ? "r = u,  c = μ  (κ = 1.00)"
        : state.mode === "sym"
        ? `r ≠ u,  c ≠ μ  (κ = ${state.totalMass.toFixed(2)})`
        : `r ≠ u,  c ≈ μ  (κ = ${state.totalMass.toFixed(2)})`;

      requestAnimationFrame(tick);
    }

    setPreset("vdotpp", true);
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 2. METHOD STAGE 2: HYBRID 2D POTENTIAL CONTOUR FIELD + VECTOR FORCE ARENA
  //    Canvas renders true iso-cost contours of J_ℓ1(a) (polyhedral median) vs J_ℓ2(a) (circular mean);
  //    SVG renders razor-sharp clusters, bounded vs unbounded pull vectors, and descent trajectories.
  // =========================================================================
  function initMedianArena() {
    const svg = document.getElementById("median-svg");
    const bgCv = document.getElementById("median-bg-canvas");
    if (!svg || !bgCv) return;
    const W = 520, H = 344;

    const clusterA = [
      { dx: -18, dy: -14, w: 0.14 },
      { dx: 15, dy: -17, w: 0.12 },
      { dx: -6, dy: 5, w: 0.15 },
      { dx: 17, dy: 12, w: 0.11 },
      { dx: -15, dy: 18, w: 0.10 },
      { dx: 5, dy: -5, w: 0.10 }
    ]; // sum w_A = 0.72
    const centerA = { x: 146, y: 204 };
    const centerB = { x: 402, y: 84 };
    const clusterB = [
      { dx: -12, dy: -9, w: 0.15 },
      { dx: 12, dy: 10, w: 0.13 }
    ]; // sum w_B = 0.28

    const startPt = { x: 282, y: 292 };
    const pL2 = { x: startPt.x, y: startPt.y, trail: [] };
    const pL1 = { x: startPt.x, y: startPt.y, trail: [] };
    let contourMode = "l1";
    let fieldDirty = true;
    let dragging = false;
    let builtDark = null;
    let refs = {};

    function reset() {
      pL2.x = startPt.x; pL2.y = startPt.y; pL2.trail = [];
      pL1.x = startPt.x; pL1.y = startPt.y; pL1.trail = [];
    }

    document.querySelectorAll("[data-contour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        contourMode = btn.dataset.contour;
        document.querySelectorAll("[data-contour]").forEach((b) => b.classList.toggle("on", b === btn));
        fieldDirty = true;
      });
    });

    function weightedMedian(vals, wts) {
      const arr = vals.map((v, i) => ({ v, w: wts[i] })).sort((a, b) => a.v - b.v);
      let tot = 0;
      for (const x of arr) tot += x.w;
      let acc = 0;
      for (const x of arr) {
        acc += x.w;
        if (acc >= tot * 0.5) return x.v;
      }
      return arr[arr.length - 1].v;
    }

    // Render crisp iso-cost contour bands on offscreen/background canvas
    function paintContourField(pts, P) {
      fieldDirty = false;
      const STEP = 2;
      const gw = Math.ceil(W / STEP), gh = Math.ceil(H / STEP);
      if (bgCv.width !== W || bgCv.height !== H) {
        bgCv.width = W;
        bgCv.height = H;
      }
      const ctx = bgCv.getContext("2d");
      const vals = new Float32Array(gw * gh);
      let vmin = Infinity, vmax = -Infinity;

      for (let gy = 0; gy < gh; gy++) {
        const y = gy * STEP + STEP * 0.5;
        for (let gx = 0; gx < gw; gx++) {
          const x = gx * STEP + STEP * 0.5;
          let s = 0;
          if (contourMode === "l1") {
            for (let k = 0; k < pts.length; k++) {
              const p = pts[k];
              s += p.w * (Math.abs(x - p.x) + Math.abs(y - p.y));
            }
          } else {
            for (let k = 0; k < pts.length; k++) {
              const p = pts[k];
              const dx = x - p.x, dy = y - p.y;
              s += 0.5 * p.w * (dx * dx + dy * dy);
            }
            s = Math.sqrt(s); // equalize spacing of quadratic bowl rings
          }
          vals[gy * gw + gx] = s;
          if (s < vmin) vmin = s;
          if (s > vmax) vmax = s;
        }
      }

      const img = ctx.createImageData(W, H);
      const data = img.data;
      const span = Math.max(1e-5, vmax - vmin);
      const LEVELS = 13;

      const baseR = P.dark ? 15 : 252;
      const baseG = P.dark ? 21 : 253;
      const baseB = P.dark ? 29 : 254;
      // Tint valley softly toward emerald (L1) or coral (L2)
      const acc = contourMode === "l1" ? (P.dark ? [124, 196, 161] : [47, 125, 91]) : (P.dark ? [255, 138, 92] : [224, 83, 47]);

      for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
          const u = (vals[gy * gw + gx] - vmin) / span; // 0 at minimum .. 1 at corners
          const valley = Math.pow(Math.max(0, 1 - u), 1.9) * (P.dark ? 0.24 : 0.16);

          // Iso-contour line detection via quantized level comparison with right & bottom neighbors
          const lv = Math.floor(u * LEVELS);
          const lvR = gx + 1 < gw ? Math.floor(((vals[gy * gw + gx + 1] - vmin) / span) * LEVELS) : lv;
          const lvD = gy + 1 < gh ? Math.floor(((vals[(gy + 1) * gw + gx] - vmin) / span) * LEVELS) : lv;
          const isLine = lv !== lvR || lv !== lvD;
          const lineMix = isLine ? (P.dark ? 0.22 : 0.17) : 0;
          const mix = Math.min(0.45, valley + lineMix);

          const r = Math.round(baseR * (1 - mix) + acc[0] * mix);
          const g = Math.round(baseG * (1 - mix) + acc[1] * mix);
          const b = Math.round(baseB * (1 - mix) + acc[2] * mix);

          for (let dy = 0; dy < STEP; dy++) {
            const py = gy * STEP + dy;
            if (py >= H) continue;
            for (let dx = 0; dx < STEP; dx++) {
              const px = gx * STEP + dx;
              if (px >= W) continue;
              const idx = (py * W + px) * 4;
              data[idx] = r;
              data[idx + 1] = g;
              data[idx + 2] = b;
              data[idx + 3] = 255;
            }
          }
        }
      }
      ctx.putImageData(img, 0, 0);
    }

    function getPointer(ev) {
      const r = svg.getBoundingClientRect();
      const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
      const cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
      return {
        x: clamp(((cx - r.left) / r.width) * W, 56, W - 56),
        y: clamp(((cy - r.top) / r.height) * H, 54, H - 54)
      };
    }

    svg.addEventListener("mousedown", (ev) => {
      const p = getPointer(ev);
      centerB.x = p.x; centerB.y = p.y;
      dragging = true;
      svg.style.cursor = "grabbing";
      fieldDirty = true;
      reset();
    });
    window.addEventListener("mousemove", (ev) => {
      if (!dragging) return;
      const p = getPointer(ev);
      centerB.x = p.x; centerB.y = p.y;
      fieldDirty = true;
    });
    window.addEventListener("mouseup", () => {
      if (dragging) {
        dragging = false;
        svg.style.cursor = "grab";
      }
    });

    const replayBtn = document.getElementById("btn-replay-median");
    if (replayBtn) replayBtn.addEventListener("click", reset);

    function buildSVG() {
      const P = getPalette();
      builtDark = P.dark;
      fieldDirty = true;
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      const defs = svgEl("defs", {}, svg);
      const mkCoral = svgEl("marker", { id: "arr-coral", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5.5", markerHeight: "5.5", orient: "auto" }, defs);
      svgEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: P.coral }, mkCoral);
      const mkGreen = svgEl("marker", { id: "arr-green", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5.5", markerHeight: "5.5", orient: "auto" }, defs);
      svgEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: P.green }, mkGreen);

      // Subtle axis ticks along edges
      for (let x = 52; x < W; x += 52) {
        svgEl("line", { x1: x, y1: H - 6, x2: x, y2: H, stroke: P.border, "stroke-width": 1 }, svg);
      }
      for (let y = 52; y < H; y += 52) {
        svgEl("line", { x1: 0, y1: y, x2: 6, y2: y, stroke: P.border, "stroke-width": 1 }, svg);
      }

      // Mode A ring & teacher tokens
      svgEl("circle", {
        cx: centerA.x, cy: centerA.y, r: 35,
        fill: `rgba(${P.blueRgb}, 0.08)`, stroke: `rgba(${P.blueRgb}, 0.45)`, "stroke-width": 1.2
      }, svg);
      svgText("Dominant Mode A (72%)", centerA.x, centerA.y + 52, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 11.8, "font-weight": 700, fill: P.blue
      }, svg);
      clusterA.forEach((c) => {
        svgEl("circle", { cx: centerA.x + c.dx, cy: centerA.y + c.dy, r: 4.8, fill: P.blue }, svg);
      });

      // Draggable Mode B group
      const gB = svgEl("g", {}, svg);
      const ringB = svgEl("circle", {
        r: 30, fill: `rgba(${P.amberRgb}, 0.09)`, stroke: P.amber, "stroke-width": 1.4, "stroke-dasharray": "4 3"
      }, gB);
      const labB = svgText("Outlier Mode B (28% · drag)", 0, -37, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 11.8, "font-weight": 700, fill: P.amber
      }, gB);
      const dotsB = clusterB.map(() => svgEl("circle", { r: 4.8, fill: P.amber }, gB));

      // Force-vector decomposition from startPt toward Mode B (L2 unbounded lever arm vs L1 bounded sign)
      const vecL2B = svgEl("line", {
        x1: startPt.x, y1: startPt.y, x2: startPt.x, y2: startPt.y,
        stroke: `rgba(${P.coralRgb}, 0.55)`, "stroke-width": 1.6, "stroke-dasharray": "3 2.5", "marker-end": "url(#arr-coral)"
      }, svg);
      const vecL1B = svgEl("line", {
        x1: startPt.x, y1: startPt.y, x2: startPt.x, y2: startPt.y,
        stroke: `rgba(${P.greenRgb}, 0.72)`, "stroke-width": 1.9, "marker-end": "url(#arr-green)"
      }, svg);

      // Descent trails
      const trailL2 = svgEl("path", { fill: "none", stroke: P.coral, "stroke-width": 2.2, "stroke-dasharray": "5 3" }, svg);
      const trailL1 = svgEl("path", { fill: "none", stroke: P.green, "stroke-width": 2.6 }, svg);

      // Stationary target markers
      const crossL2 = svgEl("path", { stroke: P.coral, "stroke-width": 1.7 }, svg);
      const crossL1 = svgEl("path", { stroke: P.green, "stroke-width": 1.7 }, svg);

      // Initial token a_i
      svgEl("circle", { cx: startPt.x, cy: startPt.y, r: 5.5, fill: P.ink }, svg);
      svgText("aᵢ (start)", startPt.x, startPt.y + 18, {
        "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 12.5, fill: P.ink
      }, svg);

      const dotL2 = svgEl("circle", { r: 6.5, fill: P.coral, stroke: "#fff", "stroke-width": 1.2 }, svg);
      const dotL1 = svgEl("circle", { r: 6.5, fill: P.green, stroke: "#fff", "stroke-width": 1.2 }, svg);

      // Crisp translucent legend card in top-left corner
      svgEl("rect", {
        x: 12, y: 10, width: 258, height: 50, rx: 8,
        fill: P.bg, opacity: 0.86, stroke: P.border, "stroke-width": 0.9
      }, svg);
      svgEl("circle", { cx: 26, cy: 25, r: 5, fill: P.green }, svg);
      svgText("ℓ₁ weighted median (locks onto Mode A)", 38, 29, {
        "font-family": SANS, "font-size": 11.5, "font-weight": 600, fill: P.green
      }, svg);
      svgEl("circle", { cx: 26, cy: 45, r: 5, fill: P.coral }, svg);
      svgText("ℓ₂ weighted mean b̄ᵢ (pulled into gap)", 38, 49, {
        "font-family": SANS, "font-size": 11.5, "font-weight": 600, fill: P.coral
      }, svg);

      refs = { P, ringB, labB, dotsB, vecL2B, vecL1B, trailL2, trailL1, crossL2, crossL1, dotL2, dotL1 };
    }

    function tick() {
      if (builtDark !== document.body.classList.contains("dark-mode")) buildSVG();

      const pts = [];
      clusterA.forEach((c) => pts.push({ x: centerA.x + c.dx, y: centerA.y + c.dy, w: c.w }));
      clusterB.forEach((c) => pts.push({ x: centerB.x + c.dx, y: centerB.y + c.dy, w: c.w }));

      if (fieldDirty) paintContourField(pts, refs.P);

      let mx = 0, my = 0, ws = 0;
      const xs = [], ys = [], wts = [];
      for (const p of pts) {
        mx += p.w * p.x; my += p.w * p.y; ws += p.w;
        xs.push(p.x); ys.push(p.y); wts.push(p.w);
      }
      mx /= ws; my /= ws;
      const medX = weightedMedian(xs, wts), medY = weightedMedian(ys, wts);

      let gx2 = 0, gy2 = 0, gx1 = 0, gy1 = 0;
      for (const p of pts) {
        gx2 += p.w * (pL2.x - p.x);
        gy2 += p.w * (pL2.y - p.y);
        gx1 += p.w * Math.tanh((pL1.x - p.x) * 0.24);
        gy1 += p.w * Math.tanh((pL1.y - p.y) * 0.24);
      }
      pL2.x -= gx2 * 0.08; pL2.y -= gy2 * 0.08;
      pL1.x -= gx1 * 2.8; pL1.y -= gy1 * 2.8;

      pL2.trail.push([pL2.x, pL2.y]);
      pL1.trail.push([pL1.x, pL1.y]);
      if (pL2.trail.length > 56) pL2.trail.shift();
      if (pL1.trail.length > 56) pL1.trail.shift();

      // Mode B update
      refs.ringB.setAttribute("cx", centerB.x.toFixed(1));
      refs.ringB.setAttribute("cy", centerB.y.toFixed(1));
      refs.labB.setAttribute("x", centerB.x.toFixed(1));
      refs.labB.setAttribute("y", (centerB.y > 95 ? centerB.y - 37 : centerB.y + 46).toFixed(1));
      clusterB.forEach((c, idx) => {
        refs.dotsB[idx].setAttribute("cx", (centerB.x + c.dx).toFixed(1));
        refs.dotsB[idx].setAttribute("cy", (centerB.y + c.dy).toFixed(1));
      });

      // Pull vector comparison toward Mode B: L2 scales with distance ||b_B - a_i||, L1 stays capped at fixed length!
      const dxB = centerB.x - startPt.x, dyB = centerB.y - startPt.y;
      const distB = Math.max(1, Math.hypot(dxB, dyB));
      const l2Len = Math.min(distB * 0.42, 115); // grows as Mode B moves further!
      const l1Len = 28; // strictly bounded by 0.28 * sign(.)!
      refs.vecL2B.setAttribute("x2", (startPt.x + (dxB / distB) * l2Len).toFixed(1));
      refs.vecL2B.setAttribute("y2", (startPt.y + (dyB / distB) * l2Len).toFixed(1));
      refs.vecL1B.setAttribute("x2", (startPt.x + (dxB / distB) * l1Len).toFixed(1));
      refs.vecL1B.setAttribute("y2", (startPt.y + (dyB / distB) * l1Len).toFixed(1));

      const toPath = (tr) =>
        tr.length < 2 ? "" : tr.map((pt, i) => `${i === 0 ? "M" : "L"}${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(" ");
      refs.trailL2.setAttribute("d", toPath(pL2.trail));
      refs.trailL1.setAttribute("d", toPath(pL1.trail));

      refs.crossL2.setAttribute("d", `M${(mx - 8).toFixed(1)} ${my.toFixed(1)}H${(mx + 8).toFixed(1)}M${mx.toFixed(1)} ${(my - 8).toFixed(1)}V${(my + 8).toFixed(1)}`);
      refs.crossL1.setAttribute("d", `M${(medX - 8).toFixed(1)} ${medY.toFixed(1)}H${(medX + 8).toFixed(1)}M${medX.toFixed(1)} ${(medY - 8).toFixed(1)}V${(medY + 8).toFixed(1)}`);

      refs.dotL2.setAttribute("cx", pL2.x.toFixed(1));
      refs.dotL2.setAttribute("cy", pL2.y.toFixed(1));
      refs.dotL1.setAttribute("cx", pL1.x.toFixed(1));
      refs.dotL1.setAttribute("cy", pL1.y.toFixed(1));

      requestAnimationFrame(tick);
    }

    buildSVG();
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 3. METHOD STAGE 3: ORTHOGONAL DATAFLOW + CONTINUOUS M(t) MEMORY PROFILER
  //    Left: Orthogonal buses, Pass ① (DMD+AUOT), Pass ② (same z, K=4 registers at layers {15,25,35,39}).
  //    Right: Continuous two-peak sequential memory curve M(t) vs Simultaneous 2-Graph OOM curve (scrubbable).
  // =========================================================================
  function initPipelineSVG() {
    const svg = document.getElementById("pipeline-svg");
    if (!svg) return;

    const PHASES = [
      { name: "① Rollout 1", desc: "Pass ① · x̂₀ ← Gθ(z, c)  (cache trajectory z)" },
      { name: "② L_match", desc: "Pass ① · Fψ & Fϕ compute L_DMD + L_AUOT" },
      { name: "③ Free Graph", desc: "L_match.backward() → free 14B activation graph" },
      { name: "④ Pass ② + Dω", desc: "Re-run same z → Fϕ layers {15,25,35,39} → K=4 reg. Dω" },
      { name: "⑤ AdamW", desc: "L_GAN-G.backward() accumulates into ∇θ → AdamW.step()" }
    ];

    // Smooth piecewise-cubic memory curves M_fused(u) and M_joint(u) for u in [0, 1]
    function evalMemory(u) {
      // Keyframes across u in [0, 1]: [u, fused, joint]
      const kf = [
        [0.00, 0.20, 0.20],
        [0.14, 0.56, 0.58],
        [0.32, 0.88, 0.94],
        [0.43, 0.84, 1.14],
        [0.50, 0.23, 1.26], // sharp drop when Pass 1 graph is freed!
        [0.64, 0.58, 1.35],
        [0.76, 0.82, 1.36], // Pass 2 peak <= 1.0x!
        [0.87, 0.26, 1.18], // Pass 2 graph freed
        [1.00, 0.20, 0.30]
      ];
      for (let i = 0; i < kf.length - 1; i++) {
        const a = kf[i], b = kf[i + 1];
        if (u >= a[0] && u <= b[0]) {
          const t = (u - a[0]) / (b[0] - a[0]);
          const s = t * t * (3 - 2 * t); // smoothstep
          return {
            fused: a[1] + (b[1] - a[1]) * s,
            joint: a[2] + (b[2] - a[2]) * s
          };
        }
      }
      return { fused: 0.2, joint: 0.2 };
    }

    let paused = false;
    let scrubbing = false;
    let uTime = 0.0;
    let last = performance.now();
    let builtDark = null;
    let dom = null;

    const btn = document.getElementById("btn-toggle-pipeline");
    if (btn) {
      btn.addEventListener("click", () => {
        paused = !paused;
        btn.classList.toggle("paused", paused);
      });
    }

    const plot = { x: 616, y: 42, w: 398, h: 172, maxM: 1.45 };
    const mapX = (u) => plot.x + u * plot.w;
    const mapY = (m) => plot.y + plot.h - (m / plot.maxM) * plot.h;

    function buildDOM() {
      const P = getPalette();
      builtDark = P.dark;
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      const defs = svgEl("defs", {}, svg);
      const mkFwd = svgEl("marker", { id: "pl-fwd", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto" }, defs);
      svgEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: P.muted }, mkFwd);
      const mkGrn = svgEl("marker", { id: "pl-grn", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto" }, defs);
      svgEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: P.green }, mkGrn);

      // Vertical separator
      svgEl("line", { x1: 566, y1: 12, x2: 566, y2: 252, stroke: P.hairline, "stroke-width": 1 }, svg);

      // ---- LEFT PANEL: ORTHOGONAL ARCHITECTURE & K=4 REGISTER DISCRIMINATOR ----
      svgText("Two-Pass Sequential Computation Graph", 282, 20, {
        "text-anchor": "middle", "font-family": SANS, "font-size": 12.8, "font-weight": 700, fill: P.ink
      }, svg);

      // Orthogonal routed bus paths
      // Bus 0: z,c -> G_theta -> x_hat_0
      const busGen = svgEl("path", {
        d: "M 60 132 H 84 M 186 132 H 214",
        fill: "none", stroke: P.border, "stroke-width": 1.8, "marker-end": "url(#pl-fwd)"
      }, svg);

      // Bus 1 (Upper Pass ①): x_hat_0 (232,116) -> up to y=62 -> F_psi/F_phi -> L_match -> down to Grad Accumulator (452,118)
      const busPass1Fwd = svgEl("path", {
        d: "M 232 114 V 70 Q 232 62 240 62 H 258 M 368 62 H 386",
        fill: "none", stroke: P.border, "stroke-width": 1.7
      }, svg);
      const busPass1Bwd = svgEl("path", {
        d: "M 464 62 H 492 Q 500 62 500 70 V 102",
        fill: "none", stroke: P.border, "stroke-width": 1.7, "stroke-dasharray": "4 3", "marker-end": "url(#pl-grn)"
      }, svg);

      // Bus 2 (Lower Pass ②): x_hat_0 (232,150) -> down to y=202 -> F_phi {15,25,35,39} + K=4 reg -> D_omega -> up to Grad Accumulator
      const busPass2Fwd = svgEl("path", {
        d: "M 232 150 V 194 Q 232 202 240 202 H 258 M 368 202 H 386",
        fill: "none", stroke: P.border, "stroke-width": 1.7
      }, svg);
      const busPass2Bwd = svgEl("path", {
        d: "M 464 202 H 492 Q 500 202 500 194 V 162",
        fill: "none", stroke: P.border, "stroke-width": 1.7, "stroke-dasharray": "4 3", "marker-end": "url(#pl-grn)"
      }, svg);

      // Noise pill (z, c)
      svgEl("rect", { x: 14, y: 112, width: 46, height: 40, rx: 8, fill: P.panel, stroke: P.border, "stroke-width": 1.2 }, svg);
      svgText("z, c", 37, 130, { "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 13, "font-weight": 700, fill: P.ink }, svg);
      svgText("shared", 37, 144, { "text-anchor": "middle", "font-family": SANS, "font-size": 9.5, fill: P.muted }, svg);

      // Generator G_theta
      const boxGen = svgEl("rect", { x: 86, y: 104, width: 100, height: 56, rx: 9, fill: P.panel, stroke: P.border, "stroke-width": 1.4 }, svg);
      svgText("Generator Gθ", 136, 127, { "text-anchor": "middle", "font-family": SANS, "font-size": 12.2, "font-weight": 700, fill: P.ink }, svg);
      svgText("14B · 4-step", 136, 144, { "text-anchor": "middle", "font-family": SANS, "font-size": 10.8, fill: P.muted }, svg);

      // x_hat_0 latent junction
      const boxX0 = svgEl("rect", { x: 214, y: 114, width: 36, height: 36, rx: 7, fill: P.panel2, stroke: P.border, "stroke-width": 1.2 }, svg);
      svgText("x̂₀", 232, 137, { "text-anchor": "middle", "font-family": SERIF, "font-style": "italic", "font-size": 13.5, "font-weight": 700, fill: P.ink }, svg);

      // Upper Pass ① blocks: F_psi & F_phi -> L_match
      const boxScore = svgEl("rect", { x: 258, y: 36, width: 110, height: 52, rx: 8, fill: P.panel, stroke: P.border, "stroke-width": 1.3 }, svg);
      svgText("Fψ & Fϕ (14B)", 313, 57, { "text-anchor": "middle", "font-family": SANS, "font-size": 11.8, "font-weight": 700, fill: P.ink }, svg);
      svgText("Pass ① · scores", 313, 74, { "text-anchor": "middle", "font-family": SANS, "font-size": 10.5, fill: P.blue }, svg);

      const boxLmatch = svgEl("rect", { x: 386, y: 40, width: 78, height: 44, rx: 8, fill: P.panel, stroke: P.border, "stroke-width": 1.3 }, svg);
      svgText("L_match", 425, 58, { "text-anchor": "middle", "font-family": MONO, "font-size": 11, "font-weight": 700, fill: P.blue }, svg);
      svgText("DMD + AUOT", 425, 73, { "text-anchor": "middle", "font-family": SANS, "font-size": 9.8, fill: P.muted }, svg);

      // Free graph badge between upper and lower buses
      const badgeFree = svgEl("rect", { x: 274, y: 118, width: 162, height: 26, rx: 13, fill: P.panel, stroke: P.border, "stroke-width": 1 }, svg);
      const txtFree = svgText("① backward() → free graph", 355, 135, {
        "text-anchor": "middle", "font-family": MONO, "font-size": 10.2, fill: P.muted
      }, svg);

      // Lower Pass ② blocks: F_phi layers {15,25,35,39} + K=4 register tokens -> D_omega L_GAN-G
      const boxDisc = svgEl("rect", { x: 258, y: 172, width: 110, height: 60, rx: 8, fill: P.panel, stroke: P.border, "stroke-width": 1.3 }, svg);
      svgText("Fϕ + Dω Head", 313, 191, { "text-anchor": "middle", "font-family": SANS, "font-size": 11.8, "font-weight": 700, fill: P.ink }, svg);
      svgText("Layers {15,25,35,39}", 313, 205, { "text-anchor": "middle", "font-family": MONO, "font-size": 9.2, fill: P.muted }, svg);
      // 4 explicit register token squares [r1][r2][r3][r4]
      const regTokens = [0, 1, 2, 3].map((k) =>
        svgEl("rect", {
          x: 277 + k * 19, y: 213, width: 15, height: 12, rx: 2.5,
          fill: `rgba(${P.amberRgb}, 0.25)`, stroke: P.amber, "stroke-width": 1
        }, svg)
      );

      const boxLgan = svgEl("rect", { x: 386, y: 180, width: 78, height: 44, rx: 8, fill: P.panel, stroke: P.border, "stroke-width": 1.3 }, svg);
      svgText("L_GAN-G", 425, 198, { "text-anchor": "middle", "font-family": MONO, "font-size": 11, "font-weight": 700, fill: P.amber }, svg);
      svgText("K=4 registers", 425, 213, { "text-anchor": "middle", "font-family": SANS, "font-size": 9.8, fill: P.muted }, svg);

      // Right merge node: Grad Accumulator & AdamW
      const boxAcc = svgEl("rect", { x: 452, y: 104, width: 96, height: 56, rx: 9, fill: P.panel, stroke: P.border, "stroke-width": 1.4 }, svg);
      svgText("∇θ Buffer", 500, 127, { "text-anchor": "middle", "font-family": SANS, "font-size": 12.2, "font-weight": 700, fill: P.ink }, svg);
      svgText("1× AdamW.step()", 500, 144, { "text-anchor": "middle", "font-family": MONO, "font-size": 9.8, fill: P.green }, svg);

      const packet = svgEl("circle", { r: 4.4, fill: P.green, opacity: 0 }, svg);

      // ---- RIGHT PANEL: CONTINUOUS M(t) ACTIVATION MEMORY PROFILER ----
      const statusText = svgText("", plot.x, 20, {
        "font-family": SANS, "font-size": 12.5, "font-weight": 700, fill: P.green
      }, svg);

      // Plot background + OOM red danger band above 1.0x
      svgEl("rect", { x: plot.x, y: plot.y, width: plot.w, height: plot.h, rx: 6, fill: P.panel, stroke: P.border, "stroke-width": 1 }, svg);
      const yCeil = mapY(1.0);
      svgEl("rect", {
        x: plot.x + 1, y: plot.y + 1, width: plot.w - 2, height: yCeil - plot.y - 1, rx: 5,
        fill: `rgba(${P.coralRgb}, 0.08)`
      }, svg);

      // Horizontal Y-grid & ticks (0.0x, 0.5x, 1.0x, 1.4x)
      [0.0, 0.5, 1.0, 1.4].forEach((m) => {
        const y = mapY(m);
        if (m > 0 && m !== 1.0) {
          svgEl("line", { x1: plot.x, y1: y, x2: plot.x + plot.w, y2: y, stroke: P.grid, "stroke-width": 1 }, svg);
        }
        svgText(`${m.toFixed(1)}×`, plot.x - 7, y + 3.5, {
          "text-anchor": "end", "font-family": MONO, "font-size": 10,
          fill: m === 1.0 ? P.coral : P.muted, "font-weight": m === 1.0 ? 700 : 400
        }, svg);
      });

      // Vertical phase dividers & bottom labels
      const phaseEdges = [0.2, 0.42, 0.54, 0.84, 1.0];
      let prevU = 0;
      phaseEdges.forEach((u, idx) => {
        if (u < 1.0) {
          svgEl("line", { x1: mapX(u), y1: plot.y, x2: mapX(u), y2: plot.y + plot.h, stroke: P.grid, "stroke-width": 1 }, svg);
        }
        const midX = mapX((prevU + u) * 0.5);
        svgText(PHASES[idx].name, midX, plot.y + plot.h + 16, {
          "text-anchor": "middle", "font-family": SANS, "font-size": 10.2, fill: P.muted
        }, svg);
        prevU = u;
      });

      // 1.0x Single-Graph Ceiling dashed line
      svgEl("line", {
        x1: plot.x, y1: yCeil, x2: plot.x + plot.w, y2: yCeil,
        stroke: P.coral, "stroke-width": 1.4, "stroke-dasharray": "5 3"
      }, svg);
      svgText("1.0× ceiling (OOM ↑)", plot.x + plot.w - 8, yCeil - 5, {
        "text-anchor": "end", "font-family": MONO, "font-size": 9.6, "font-weight": 600, fill: P.coral
      }, svg);

      // Sample curves at 120 points
      const SAMPLES = 120;
      let dFused = "", dArea = "", dJoint = "";
      for (let k = 0; k <= SAMPLES; k++) {
        const u = k / SAMPLES;
        const m = evalMemory(u);
        const x = mapX(u).toFixed(1);
        const yf = mapY(m.fused).toFixed(1);
        const yj = mapY(m.joint).toFixed(1);
        dFused += `${k === 0 ? "M" : "L"}${x} ${yf} `;
        dJoint += `${k === 0 ? "M" : "L"}${x} ${yj} `;
        if (k === 0) dArea += `M${x} ${mapY(0).toFixed(1)} L${x} ${yf} `;
        else dArea += `L${x} ${yf} `;
        if (k === SAMPLES) dArea += `L${x} ${mapY(0).toFixed(1)} Z`;
      }

      svgEl("path", { d: dArea, fill: `rgba(${P.greenRgb}, 0.16)` }, svg);
      svgEl("path", { d: dJoint, fill: "none", stroke: P.coral, "stroke-width": 1.9, "stroke-dasharray": "5 3.5" }, svg);
      svgEl("path", { d: dFused, fill: "none", stroke: P.green, "stroke-width": 2.5 }, svg);

      // Top-left curve legend card (clear of the 1.36x peak on the right)
      svgEl("rect", {
        x: plot.x + 6, y: plot.y + 5, width: 148, height: 31, rx: 5,
        fill: P.bg, opacity: 0.88, stroke: P.border, "stroke-width": 0.7
      }, svg);
      svgText("— VDOT++ Sequential", plot.x + 13, plot.y + 18, {
        "text-anchor": "start", "font-family": SANS, "font-size": 10.2, "font-weight": 700, fill: P.green
      }, svg);
      svgText("-- Simultaneous 2-Graph", plot.x + 13, plot.y + 31, {
        "text-anchor": "start", "font-family": SANS, "font-size": 10.2, "font-weight": 600, fill: P.coral
      }, svg);

      // Sweeping playhead cursor & live tracking dots
      const cursorLine = svgEl("line", {
        x1: plot.x, y1: plot.y, x2: plot.x, y2: plot.y + plot.h,
        stroke: P.ink, "stroke-width": 1.2, opacity: 0.55
      }, svg);
      const dotJoint = svgEl("circle", { r: 4.5, fill: P.coral, stroke: P.bg, "stroke-width": 1.3 }, svg);
      const dotFused = svgEl("circle", { r: 5.2, fill: P.green, stroke: P.bg, "stroke-width": 1.5 }, svg);

      const readoutText = svgText("", plot.x + plot.w / 2, 248, {
        "text-anchor": "middle", "font-family": MONO, "font-size": 11, fill: P.muted
      }, svg);

      // Interactive scrubbing overlay over plot
      const hitRect = svgEl("rect", {
        x: plot.x, y: plot.y, width: plot.w, height: plot.h + 24,
        fill: "transparent", style: "cursor:ew-resize"
      }, svg);
      function scrubFromEvent(ev) {
        const r = svg.getBoundingClientRect();
        const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const svgX = ((cx - r.left) / r.width) * 1040;
        uTime = clamp((svgX - plot.x) / plot.w, 0, 0.999);
      }
      hitRect.addEventListener("mousedown", (ev) => {
        scrubbing = true;
        paused = true;
        if (btn) btn.classList.add("paused");
        scrubFromEvent(ev);
      });
      window.addEventListener("mousemove", (ev) => {
        if (scrubbing) scrubFromEvent(ev);
      });
      window.addEventListener("mouseup", () => {
        scrubbing = false;
      });

      dom = {
        P, boxGen, boxX0, boxScore, boxLmatch, badgeFree, txtFree, boxDisc, regTokens, boxLgan, boxAcc,
        busGen, busPass1Fwd, busPass1Bwd, busPass2Fwd, busPass2Bwd, packet,
        statusText, cursorLine, dotJoint, dotFused, readoutText
      };
    }

    function tick(now) {
      const dt = Math.min(0.08, (now - last) * 0.001);
      last = now;
      if (!paused && !scrubbing) {
        uTime = (uTime + dt / 9.5) % 1;
      }
      if (builtDark !== document.body.classList.contains("dark-mode") || !dom) buildDOM();

      const P = dom.P;
      const pIdx = uTime < 0.2 ? 0 : uTime < 0.42 ? 1 : uTime < 0.54 ? 2 : uTime < 0.84 ? 3 : 4;
      dom.statusText.textContent = PHASES[pIdx].desc;

      // Highlight active architecture components
      const hi = (el, on, col) => {
        el.setAttribute("stroke", on ? col : P.border);
        el.setAttribute("stroke-width", on ? "2.1" : "1.3");
      };
      hi(dom.boxGen, pIdx === 0 || pIdx === 3, P.green);
      hi(dom.boxX0, pIdx === 0 || pIdx === 1 || pIdx === 3, P.green);
      hi(dom.boxScore, pIdx === 1, P.blue);
      hi(dom.boxLmatch, pIdx === 1 || pIdx === 2, P.blue);
      hi(dom.badgeFree, pIdx === 2, P.green);
      dom.txtFree.setAttribute("fill", pIdx === 2 ? P.green : P.muted);
      hi(dom.boxDisc, pIdx === 3, P.amber);
      hi(dom.boxLgan, pIdx === 3 || pIdx === 4, P.amber);
      hi(dom.boxAcc, pIdx === 2 || pIdx === 4, P.green);

      dom.regTokens.forEach((rt, k) => {
        const pulseOn = pIdx === 3 && ((Math.floor(now * 0.008) + k) % 2 === 0);
        rt.setAttribute("fill", pulseOn ? P.amber : `rgba(${P.amberRgb}, 0.25)`);
      });

      dom.busPass1Fwd.setAttribute("stroke", pIdx === 1 ? P.blue : P.border);
      dom.busPass1Bwd.setAttribute("stroke", pIdx === 2 ? P.green : P.border);
      dom.busPass2Fwd.setAttribute("stroke", pIdx === 3 ? P.amber : P.border);
      dom.busPass2Bwd.setAttribute("stroke", pIdx === 4 ? P.green : P.border);

      // Animate packet along active bus
      let px = 136, py = 132, showPkt = true, pCol = P.green;
      if (pIdx === 0) {
        const s = uTime / 0.2;
        px = 60 + s * 172; py = 132;
      } else if (pIdx === 1) {
        const s = (uTime - 0.2) / 0.22;
        px = 232 + s * 193; py = 62; pCol = P.blue;
      } else if (pIdx === 2) {
        const s = (uTime - 0.42) / 0.12;
        px = 464 + Math.min(1, s * 1.5) * 36; py = 62 + Math.max(0, s - 0.4) * 66;
      } else if (pIdx === 3) {
        const s = (uTime - 0.54) / 0.30;
        px = 232 + s * 193; py = 202; pCol = P.amber;
      } else {
        const s = (uTime - 0.84) / 0.16;
        px = 464 + Math.min(1, s * 1.5) * 36; py = 202 - Math.max(0, s - 0.4) * 66;
      }
      dom.packet.setAttribute("cx", px.toFixed(1));
      dom.packet.setAttribute("cy", py.toFixed(1));
      dom.packet.setAttribute("fill", pCol);
      dom.packet.setAttribute("opacity", showPkt ? "1" : "0");

      // Update profiler cursor & live memory values
      const mem = evalMemory(uTime);
      const cx = mapX(uTime).toFixed(1);
      dom.cursorLine.setAttribute("x1", cx);
      dom.cursorLine.setAttribute("x2", cx);
      dom.dotFused.setAttribute("cx", cx);
      dom.dotFused.setAttribute("cy", mapY(mem.fused).toFixed(1));
      dom.dotJoint.setAttribute("cx", cx);
      dom.dotJoint.setAttribute("cy", mapY(mem.joint).toFixed(1));

      dom.readoutText.textContent =
        `VDOT++ Fused: ${mem.fused.toFixed(2)}× (≤ 1.0× budget)   ·   Simultaneous 2-Graph: ${mem.joint.toFixed(2)}×${mem.joint > 1.0 ? " [OOM]" : ""}`;

      requestAnimationFrame(tick);
    }

    buildDOM();
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 4. MULTI-ROW PHOTOGRAPHIC DENOISING SPEEDUP RACE (c2s-STYLE, 25× FEWER NFEs)
  // =========================================================================
  function initPhotographicRace() {
    const root = document.getElementById("race-distill");
    if (!root) return;

    const GRAIN = Array.from({ length: 2200 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: 0.26 * (Math.random() - 0.5),
      vy: 0.26 * (Math.random() - 0.5),
      s: 1.6 + 2.4 * Math.random(),
      g: Math.floor(45 + 205 * Math.random())
    }));

    const makeRacePics = (task) =>
      Array.from({ length: 25 }, (_, i) => `static/posters/race/${task}/${String(i).padStart(2, "0")}.jpg`);

    const ROWS = [
      {
        label: "T2V · 14B",
        teacherName: "Wan2.1 Teacher",
        teacherPic: "static/posters/race/t2v/teacher.jpg",
        oursPics: makeRacePics("t2v")
      },
      {
        label: "I2V · 14B",
        teacherName: "Wan2.1-I2V Teacher",
        teacherPic: "static/posters/race/i2v/teacher.jpg",
        oursPics: makeRacePics("i2v")
      },
      {
        label: "VACE · 14B",
        teacherName: "VACE-14B Teacher",
        teacherPic: "static/posters/race/vace/teacher.jpg",
        oursPics: makeRacePics("vace")
      }
    ];

    const TOTAL_TILES = 25;

    root.innerHTML = `
      <div class="anim-bar">
        <div class="anim-title-inline">
          Backbone Evaluations per 81-Frame Clip:
          <span style="color:var(--color-text-secondary); font-weight:400;">100-NFE Teacher (50&times;2 CFG) vs.</span>
          <span class="k-ours">4-NFE CFG-Free VDOT++ (25.0&times; fewer NFEs)</span>
        </div>
        <button type="button" class="play-btn" id="btn-race-play" aria-label="Pause or resume race"></button>
      </div>
      <div id="race-rows-wrap"></div>
      <p class="anim-cap" style="margin-top:12px;">
        <strong>Matched NFE budget.</strong> Because VDOT++ folds guidance into distillation (<code>guide_scale = 1.0</code> at inference), each 4-step rollout uses 4 DiT evaluations instead of 100 (50 steps &times; 2 CFG passes, or 100 steps on VACE-14B) &mdash; completing 25 clips in the backbone evaluation budget of one teacher clip.
      </p>
    `;

    const wrap = document.getElementById("race-rows-wrap");
    const imgCache = new Map();
    function loadImg(url) {
      if (imgCache.has(url)) return imgCache.get(url);
      const im = new Image();
      im.src = url;
      imgCache.set(url, im);
      return im;
    }

    const rowStates = ROWS.map((R, ri) => {
      const rowEl = document.createElement("div");
      rowEl.className = "race-row";
      const tilesHTML = Array.from({ length: TOTAL_TILES }, (_, k) => {
        const thumb = R.oursPics[k % R.oursPics.length];
        return `<div class="race-tile"><i style="background-image:url('${thumb}')"></i></div>`;
      }).join("");

      rowEl.innerHTML = `
        <div class="race-label"><span>${R.label}</span></div>
        <div class="race-cell">
          <div class="race-col-title"><span>${R.teacherName}</span><b>1.0&times;</b></div>
          <div class="race-panel">
            <canvas width="332" height="192"></canvas>
            <span class="race-tag">Step 0 / 100</span>
            <span class="race-cue"></span>
          </div>
          <div class="race-bar"><i></i></div>
        </div>
        <div class="race-cell">
          <div class="race-col-title ours"><span>VDOT++ (Ours)</span><b>25.0&times;</b></div>
          <div class="race-panel ours">
            <canvas width="332" height="192"></canvas>
            <span class="race-tag">4 NFE &middot; CFG-Free</span>
            <span class="race-cue"></span>
          </div>
          <div class="race-bar ours"><i></i></div>
        </div>
        <div class="race-side">
          <div class="race-side-title"><span>Finished by VDOT++ in 100 NFEs</span><b>0 / 25 videos</b></div>
          <div class="race-wall">${tilesHTML}</div>
        </div>
      `;
      wrap.appendChild(rowEl);

      const cvs = rowEl.querySelectorAll("canvas");
      const tags = rowEl.querySelectorAll(".race-tag");
      const cues = rowEl.querySelectorAll(".race-cue");
      const bars = rowEl.querySelectorAll(".race-bar > i");
      return {
        ri,
        tImg: loadImg(R.teacherPic),
        oImgs: R.oursPics.map(loadImg),
        cvT: cvs[0],
        cvO: cvs[1],
        tagT: tags[0],
        tagO: tags[1],
        cues,
        barT: bars[0],
        barO: bars[1],
        wallCount: rowEl.querySelector(".race-side-title b"),
        tiles: rowEl.querySelectorAll(".race-tile")
      };
    });

    function paintDenoise(cv, img, q, seed, nowSec) {
      const W = 332, H = 192;
      const ctx = cv.getContext("2d");
      const ok = img && img.complete && img.naturalWidth > 0;
      const n = Math.max(0, 1 - q);

      ctx.fillStyle = "#6e7178";
      ctx.fillRect(0, 0, W, H);

      if (ok) {
        if (n <= 0.002) {
          ctx.drawImage(img, 0, 0, W, H);
          return;
        }
        const blur = 22 * Math.pow(n, 1.55);
        const pad = blur * 1.8;
        ctx.save();
        ctx.filter = blur > 0.35 ? `blur(${blur.toFixed(1)}px)` : "none";
        ctx.drawImage(img, -pad, -pad, W + 2 * pad, H + 2 * pad);
        ctx.restore();
        ctx.filter = "none";
      }

      ctx.fillStyle = `rgba(116, 120, 128, ${(0.78 * Math.pow(n, 1.45)).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);

      const cnt = Math.floor(GRAIN.length * n);
      const off = (seed * 613) % GRAIN.length;
      for (let i = 0; i < cnt; i++) {
        const p = GRAIN[(i + off) % GRAIN.length];
        const px = (((p.x + p.vx * nowSec) % 1) + 1) % 1;
        const py = (((p.y + p.vy * nowSec) % 1) + 1) % 1;
        ctx.fillStyle = `rgba(${p.g}, ${p.g}, ${p.g}, 0.82)`;
        ctx.fillRect(px * W, py * H, p.s, p.s);
      }
    }

    let paused = false;
    let clock = 5.6;
    let last = performance.now();

    const playBtn = document.getElementById("btn-race-play");
    if (playBtn) {
      playBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        paused = !paused;
        playBtn.classList.toggle("paused", paused);
      });
    }

    const replay = () => {
      clock = 0;
      paused = false;
      if (playBtn) playBtn.classList.remove("paused");
    };
    root.addEventListener("click", replay);
    const hint = document.getElementById("race-replay-hint");
    if (hint) hint.addEventListener("click", replay);

    function tick(now) {
      const dt = Math.min(0.08, (now - last) * 0.001);
      last = now;
      if (!paused) clock += dt;

      const PRE = 1.1, RUN = 10.5, HOLD = 2.6;
      const cyc = clock % (PRE + RUN + HOLD);
      const pre = cyc < PRE;
      const runT = Math.max(0, Math.min(RUN, cyc - PRE));
      const q = runT / RUN;
      const finished = cyc >= PRE + RUN;
      const nowSec = now * 0.001;

      const cue = pre ? (cyc < PRE * 0.45 ? "Ready" : "Set") : runT < 0.38 ? "Go!" : "";

      rowStates.forEach((S) => {
        const teacherStep = finished ? 100 : pre ? 0 : Math.floor(q * 100);
        const doneClips = finished ? TOTAL_TILES : pre ? 0 : Math.min(TOTAL_TILES, Math.floor(q * TOTAL_TILES));
        const subQ = finished ? 1 : pre ? 0 : (q * TOTAL_TILES) % 1;
        const oursStep = finished ? 4 : pre ? 0 : Math.min(4, Math.floor(subQ * 4) + 1);

        S.tagT.textContent = `Step ${teacherStep} / 100`;
        S.tagO.textContent = finished ? "25× · 4 / 4 NFE" : `Step ${oursStep} / 4 NFE`;
        S.barT.style.width = `${(pre ? 0 : q) * 100}%`;
        S.barO.style.width = `${(finished ? 1 : pre ? 0 : subQ) * 100}%`;

        S.cues.forEach((c) => {
          c.textContent = cue;
          c.style.opacity = cue ? "1" : "0";
        });

        S.wallCount.textContent = `${doneClips} / 25 videos`;
        S.tiles.forEach((tile, idx) => tile.classList.toggle("done", idx < doneClips));

        const curOursImg = S.oImgs[Math.min(doneClips, TOTAL_TILES - 1) % S.oImgs.length];
        paintDenoise(S.cvT, S.tImg, pre ? 0 : finished ? 1 : q, 17 + S.ri * 31, nowSec);
        paintDenoise(S.cvO, curOursImg, pre ? 0 : finished ? 1 : subQ, 53 + S.ri * 19 + doneClips * 7, nowSec);
      });

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAbstractSVG();
    initSinkhornStage();
    initMedianArena();
    initPipelineSVG();
    initPhotographicRace();
  });
})();
