/**
 * Real-video comparison catalog and verified benchmark tables for VDOT++ (arXiv:2610.03221).
 * Includes:
 *  - T2V: 3 cases × 6 methods (Wan2.1-14B Teacher, AccVideo, CausVid, DMD2, VDOT, VDOT++)
 *  - I2V: 3 cases × 6 methods (Wan2.1-I2V-14B, AccVideo, CausVid, DMD2, VDOT, VDOT++)
 *  - VACE (UVCBench): 9 tasks (#1-#7 single + #8-#9 composite, using GAN VDOT++)
 *  - Quantitative Booktabs Benchmarks (VBench, VBench-I2V, UVCBench & VACE, Controlled Ablations)
 */
window.VDOTPP_DATA = {
  // 1. Text-to-Video (T2V) — 3 Cases × 6 Methods (3×2 grid)
  t2vComparisons: [
    {
      id: "t2v-case1",
      shortTitle: "Alpine Railway Viaduct",
      prompt: "EXT. ALPINE RAILWAY VIADUCT - WINTER DAWN. A black steam locomotive pulls six dark green passenger cars across a tall stone bridge during steady snowfall. The train approaches from the left, rounds a gentle curve, and passes the camera as its wheels, connecting rods, and pistons move in precise mechanical synchronization. Thick white steam rolls beneath the bridge and is blown sideways by mountain wind, briefly revealing the frozen river below. Pale sunrise light breaks through clouds and travels across the locomotive's wet metal body. The camera begins with a wide elevated view, then performs a smooth parallel tracking move without cutting. Stable carriage count, coherent rail geometry, realistic snow accumulation, physically plausible smoke and wheel motion, no people, no text, no logos.",
      cols: 3,
      items: [
        { label: "Wan2.1-14B Teacher", spec: "50×2 NFE · CFG 5.0", src: "static/videos/t2v/case1/wan14b.mp4" },
        { label: "AccVideo", spec: "10 NFE · CFG 1.0", src: "static/videos/t2v/case1/accvideo.mp4" },
        { label: "CausVid", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case1/causvid.mp4" },
        { label: "DMD2", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case1/dmd2.mp4" },
        { label: "VDOT (Balanced L2)", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case1/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/t2v/case1/auot.mp4", isOurs: true }
      ]
    },
    {
      id: "t2v-case2",
      shortTitle: "Golden Wheat Windmill",
      prompt: "EXT. WHEAT FIELD AND OLD WINDMILL - LATE SUMMER AFTERNOON. A solitary wooden windmill stands in a vast golden wheat field as a dark storm front advances across the horizon. The blades begin rotating slowly, then accelerate as waves of wind travel visibly through the wheat from left to right. A flock of small birds rises from the field and curves around the windmill while loose leaves and dust cross the foreground. Sunlight narrows into a moving golden strip that illuminates the windmill before the landscape falls into cool storm shadow. The camera performs a slow forward crane movement from wheat height to a wide elevated view. Stable windmill geometry, coherent blade rotation, consistent horizon and field layout, realistic wind propagation, no people, no buildings appearing, no text.",
      cols: 3,
      items: [
        { label: "Wan2.1-14B Teacher", spec: "50×2 NFE · CFG 5.0", src: "static/videos/t2v/case2/wan14b.mp4" },
        { label: "AccVideo", spec: "10 NFE · CFG 1.0", src: "static/videos/t2v/case2/accvideo.mp4" },
        { label: "CausVid", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case2/causvid.mp4" },
        { label: "DMD2", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case2/dmd2.mp4" },
        { label: "VDOT (Balanced L2)", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case2/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/t2v/case2/auot.mp4", isOurs: true }
      ]
    },
    {
      id: "t2v-case3",
      shortTitle: "Rainy Cobblestone Boat",
      prompt: "EXT. OLD COBBLESTONE STREET - JUST AFTER RAIN. A small yellow paper boat floats along a narrow stream of rainwater beside the curb of an empty European street. The current carries it around fallen leaves, beneath a bicycle wheel, and through ripples created by large droplets falling from striped awnings. The boat tilts and briefly catches against a stone, then is released by a stronger flow and continues toward a warm reflection from a shop window. The camera tracks at water level in an intimate macro perspective while the same doorways, bicycles, flower boxes, and wet cobblestones move consistently through the background. Realistic folded-paper structure, persistent yellow color, physically plausible buoyancy and water interaction, no people, no cars, no readable signs.",
      cols: 3,
      items: [
        { label: "Wan2.1-14B Teacher", spec: "50×2 NFE · CFG 5.0", src: "static/videos/t2v/case3/wan14b.mp4" },
        { label: "AccVideo", spec: "10 NFE · CFG 1.0", src: "static/videos/t2v/case3/accvideo.mp4" },
        { label: "CausVid", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case3/causvid.mp4" },
        { label: "DMD2", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case3/dmd2.mp4" },
        { label: "VDOT (Balanced L2)", spec: "4 NFE · CFG 1.0", src: "static/videos/t2v/case3/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/t2v/case3/auot.mp4", isOurs: true }
      ]
    }
  ],

  // 2. Image-to-Video (I2V) — 3 Cases × 6 Methods (3×2 grid, VBench-I2V samples 0016, 0020, 0040)
  i2vComparisons: [
    {
      id: "i2v-case1",
      shortTitle: "San Francisco Sunset",
      prompt: "VBench-I2V (#0016) — \"San Francisco skyline at sunset.\"",
      cols: 3,
      items: [
        { label: "Wan2.1-I2V Teacher", spec: "50×2 NFE · CFG 5.0", src: "static/videos/i2v/case1/wan14b.mp4" },
        { label: "AccVideo", spec: "10 NFE · CFG 1.0", src: "static/videos/i2v/case1/accvideo.mp4" },
        { label: "CausVid", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case1/causvid.mp4" },
        { label: "DMD2", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case1/dmd2.mp4" },
        { label: "VDOT (Balanced L2)", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case1/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/i2v/case1/auot.mp4", isOurs: true }
      ]
    },
    {
      id: "i2v-case2",
      shortTitle: "Old European Alleyway",
      prompt: "VBench-I2V (#0020) — \"An alleyway in an old European city.\"",
      cols: 3,
      items: [
        { label: "Wan2.1-I2V Teacher", spec: "50×2 NFE · CFG 5.0", src: "static/videos/i2v/case2/wan14b.mp4" },
        { label: "AccVideo", spec: "10 NFE · CFG 1.0", src: "static/videos/i2v/case2/accvideo.mp4" },
        { label: "CausVid", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case2/causvid.mp4" },
        { label: "DMD2", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case2/dmd2.mp4" },
        { label: "VDOT (Balanced L2)", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case2/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/i2v/case2/auot.mp4", isOurs: true }
      ]
    },
    {
      id: "i2v-case3",
      shortTitle: "Night Snowstorm Street",
      prompt: "VBench-I2V (#0040) — \"A city street at night during a snow storm.\"",
      cols: 3,
      items: [
        { label: "Wan2.1-I2V Teacher", spec: "50×2 NFE · CFG 5.0", src: "static/videos/i2v/case3/wan14b.mp4" },
        { label: "AccVideo", spec: "10 NFE · CFG 1.0", src: "static/videos/i2v/case3/accvideo.mp4" },
        { label: "CausVid", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case3/causvid.mp4" },
        { label: "DMD2", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case3/dmd2.mp4" },
        { label: "VDOT (Balanced L2)", spec: "4 NFE · CFG 1.0", src: "static/videos/i2v/case3/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/i2v/case3/auot.mp4", isOurs: true }
      ]
    }
  ],

  // 3. Controllable Video Creation — UVCBench (9 Tasks: #1-#7 Single + #8-#9 Composite, VDOT++ with GAN)
  vaceComparisons: [
    {
      id: "vace-depth",
      shortTitle: "#1 Depth",
      taskLabel: "Depth V2V (UVCBench #000003)",
      prompt: "Inside a grand cathedral with towering Gothic arches: a lone visitor walks slowly down the central nave toward the altar, sunlight streaming through stained-glass windows.",
      cols: 5,
      items: [
        { label: "Input Depth", spec: "Condition", src: "static/videos/vace/depth/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/depth/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/depth/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/depth/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/depth/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-pose",
      shortTitle: "#2 Pose",
      taskLabel: "Pose V2V (UVCBench #000098)",
      prompt: "An elderly man with white hair sits on a park bench practicing tai chi, dressed in a navy blue cotton-linen practice outfit, moving slowly and fluidly.",
      cols: 5,
      items: [
        { label: "Input Pose", spec: "Condition", src: "static/videos/vace/pose/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/pose/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/pose/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/pose/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/pose/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-flow",
      shortTitle: "#3 Flow",
      taskLabel: "Flow V2V (UVCBench #000020)",
      prompt: "An orange tabby cat darts across a sun-drenched living room with hardwood floors and scattered toys, intensely chasing a tiny red laser dot.",
      cols: 5,
      items: [
        { label: "Input Optical Flow", spec: "Condition", src: "static/videos/vace/flow/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/flow/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/flow/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/flow/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/flow/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-grey",
      shortTitle: "#4 Greyscale",
      taskLabel: "Greyscale Colorization (UVCBench #000041)",
      prompt: "An elderly sculptor in a dusty atelier chisels a marble bust by north-facing window light—fine stone dust floating in sunbeams, sharp highlights on emerging cheekbones.",
      cols: 5,
      items: [
        { label: "Input Greyscale", spec: "Condition", src: "static/videos/vace/grey/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/grey/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/grey/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/grey/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/grey/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-scribble",
      shortTitle: "#5 Scribble",
      taskLabel: "Scribble V2V (UVCBench #000062)",
      prompt: "A paper airplane glides in a smooth arc across a sunlit classroom—simple folded-wing shape tumbling gently in front of a chalkboard and rows of empty desks.",
      cols: 5,
      items: [
        { label: "Input Scribble", spec: "Condition", src: "static/videos/vace/scribble/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/scribble/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/scribble/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/scribble/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/scribble/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-extension",
      shortTitle: "#6 Extension",
      taskLabel: "Temporal Extension (UVCBench #000100)",
      prompt: "A basketball player in a dimly lit gym takes a deep breath, steps back beyond the three-point line, and launches a high-arcing shot with smooth backspin.",
      cols: 5,
      items: [
        { label: "Observed Prefix", spec: "Condition", src: "static/videos/vace/extension/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/extension/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/extension/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/extension/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/extension/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-outpainting",
      shortTitle: "#7 Outpainting",
      taskLabel: "Video Outpainting (UVCBench #000131)",
      prompt: "A street performer plays violin in a subway station—original clip crops only the instrument and hands; outpainting reveals tiled walls, ads, and passing commuters.",
      cols: 5,
      items: [
        { label: "Masked Source", spec: "Condition", src: "static/videos/vace/outpainting/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/outpainting/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/outpainting/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/outpainting/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/outpainting/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-ff-pose",
      shortTitle: "#8 FirstFrame+Pose",
      taskLabel: "Composite FirstFrame + Pose (UVCBench #000245)",
      prompt: "A futuristic cyborg with glowing blue ocular implants and a sleek black exoskeleton walks deliberately through a ruined metropolis overgrown with bioluminescent vines.",
      cols: 5,
      items: [
        { label: "FirstFrame + Pose", spec: "Composite Cond.", src: "static/videos/vace/ff_pose/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/ff_pose/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/ff_pose/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/ff_pose/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/ff_pose/vdotpp.mp4", isOurs: true }
      ]
    },
    {
      id: "vace-ref-scribble",
      shortTitle: "#9 Ref+Scribble",
      taskLabel: "Composite Reference + Scribble (UVCBench #000372)",
      prompt: "A jellyfish pulses rhythmically in deep blue ocean water, its translucent bell contracting and expanding with each beat as long tentacles trail behind in undulating motion.",
      cols: 3,
      items: [
        { label: "Reference Image", spec: "Subject Ref.", img: "static/videos/vace/ref_scribble/ref_img.png", isCond: true },
        { label: "Input Scribble", spec: "Motion Cond.", src: "static/videos/vace/ref_scribble/src.mp4", isCond: true },
        { label: "VACE-LTX-0.9B", spec: "80 NFE", src: "static/videos/vace/ref_scribble/vace_ltx.mp4" },
        { label: "VACE-Wan-14B", spec: "100 NFE", src: "static/videos/vace/ref_scribble/vace_14b.mp4" },
        { label: "VDOT (CVPR'26)", spec: "4 NFE", src: "static/videos/vace/ref_scribble/vdot.mp4" },
        { label: "VDOT++ (Ours)", spec: "4 NFE · 25×", src: "static/videos/vace/ref_scribble/vdotpp.mp4", isOurs: true }
      ]
    }
  ],

  // 4. Verified Quantitative Tables from arXiv:2610.03221
  benchmarks: {
    t2v: {
      caption: "Table 3 — VBench (Text-to-Video). 4-NFE VDOT++ surpasses both few-step baselines and the 100-NFE Wan2.1-14B teacher.",
      headers: ["Method", "Backbone", "#NFE ↓", "Aesthetic", "Bg. Cons.", "Dynamic ↑", "Imaging ↑", "Smooth.", "Subj. Cons.", "Norm. Avg ↑"],
      rows: [
        { name: "HunyuanVideo", base: "13B", nfe: "50×2", vals: ["65.11", "95.16", "47.67", "65.70", "99.07", "92.66"], avg: 77.56 },
        { name: "Wan2.1-T2V (Teacher)", base: "Wan-14B", nfe: "50×2", vals: ["68.76", "97.49", "36.20", "68.20", "98.59", "96.99"], avg: 77.70 },
        { name: "CausVid", base: "Wan-14B", nfe: "4", vals: ["68.54", "97.17", "34.17", "69.14", "98.36", "97.34"], avg: 77.45 },
        { name: "AccVideo", base: "Wan-14B", nfe: "10", vals: ["69.32", "97.85", "30.06", "62.29", "98.85", "97.13"], avg: 75.92 },
        { name: "rCM", base: "Wan-14B", nfe: "4", vals: ["69.87", "97.20", "32.54", "69.30", "98.66", "96.92"], avg: 77.42 },
        { name: "DMD2", base: "Wan-14B", nfe: "4", vals: ["68.00", "96.16", "40.66", "70.54", "98.36", "95.38"], avg: 78.18 },
        { name: "VDOT (CVPR'26)", base: "Wan-14B", nfe: "4", vals: ["69.03", "97.73", "32.52", "70.25", "99.01", "97.18"], avg: 77.62, kind: "vdot" },
        { name: "VDOT++ (Ours)", base: "Wan-14B", nfe: "4", vals: ["69.14", "97.22", "54.91", "72.83", "98.56", "96.89"], avg: 81.59, kind: "ours" }
      ]
    },
    i2v: {
      caption: "Table 4 — VBench-I2V (Image-to-Video). Relaxing uncertain future frames substantially boosts motion dynamics over balanced OTD.",
      headers: ["Method", "Backbone", "#NFE ↓", "Aesthetic", "Bg. Cons.", "Dynamic ↑", "Imaging ↑", "Smooth.", "Subj. Cons.", "Norm. Avg ↑"],
      rows: [
        { name: "CogVideoX1.5", base: "5B", nfe: "50×2", vals: ["62.20", "95.13", "34.49", "69.44", "98.35", "94.53"], avg: 75.69 },
        { name: "Step-Video-TI2V", base: "30B", nfe: "50×2", vals: ["63.74", "96.12", "37.34", "68.38", "97.40", "95.36"], avg: 76.39 },
        { name: "Wan2.1-I2V (Teacher)", base: "Wan-14B", nfe: "50×2", vals: ["65.03", "96.05", "42.54", "70.47", "98.19", "95.23"], avg: 77.92 },
        { name: "CausVid", base: "Wan-14B", nfe: "4", vals: ["64.87", "95.03", "38.12", "70.85", "97.35", "94.32"], avg: 76.76 },
        { name: "AccVideo", base: "Wan-14B", nfe: "10", vals: ["63.09", "96.02", "18.21", "69.28", "97.88", "95.62"], avg: 73.35 },
        { name: "DMD2", base: "Wan-14B", nfe: "4", vals: ["63.74", "95.00", "38.59", "69.64", "97.47", "94.00"], avg: 76.40 },
        { name: "VDOT (CVPR'26)", base: "Wan-14B", nfe: "4", vals: ["65.42", "96.95", "21.41", "70.07", "98.53", "96.76"], avg: 74.86, kind: "vdot" },
        { name: "VDOT++ (Ours)", base: "Wan-14B", nfe: "4", vals: ["65.25", "95.38", "45.07", "71.64", "97.91", "95.03"], avg: 78.38, kind: "ours" }
      ]
    },
    vace: {
      caption: "Tables 2 & 12 — Controllable Generation (Normalized Average % across UVCBench & VACE-Benchmark). VDOT++ matches VDOT on dense controls and excels on partially constrained tasks (Outpaint, Extension, R2V).",
      headers: ["Method", "Backbone", "#NFE ↓", "Pose", "Flow", "Depth (VACE)", "Extension (VACE)", "Outpaint (UVC)", "R2V (UVC)", "R2V (VACE) ↑"],
      rows: [
        { name: "VACE-LTX", base: "LTX-0.9B", nfe: "80", vals: ["77.06", "77.41", "78.69", "75.07", "74.86", "71.95"], avg: 74.60 },
        { name: "VACE (Teacher)", base: "Wan-14B", nfe: "100", vals: ["79.56", "80.35", "80.85", "79.59", "75.49", "82.54"], avg: 74.83 },
        { name: "VDOT (CVPR'26)", base: "Wan-14B", nfe: "4", vals: ["80.54", "80.18", "80.98", "77.52", "76.54", "81.32"], avg: 75.63, kind: "vdot" },
        { name: "VDOT++ (Ours)", base: "Wan-14B", nfe: "4", vals: ["80.55", "80.29", "81.19", "80.81", "77.71", "82.94"], avg: 78.20, kind: "ours" }
      ]
    }
  }
};
