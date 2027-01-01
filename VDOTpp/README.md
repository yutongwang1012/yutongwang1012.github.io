# VDOT++ Project Webpage

Standalone static project website for **VDOT++: Unified Few-Step Video Generation via Unbalanced Optimal Transport Distillation** (`arXiv:2610.03221`), ready for direct GitHub Pages deployment (no build tools required).

## Local Preview

```bash
cd webpage
python -m http.server 8080
# Open http://localhost:8080 in your browser
```

## Replacing Video Placeholders

All visual slots, prompts, and target file paths are centrally configured in [`static/js/gallery-data.js`](static/js/gallery-data.js).

- When an `.mp4` file is not yet present under `static/videos/...`, the page automatically displays an animated placeholder card showing the target path, task badge, and `832×480 · 81f` spec.
- Once you drop an H.264 `.mp4` file into the matching path (e.g., `static/videos/hero/t2v_vdotpp.mp4`, `static/videos/vace/pose_vdotpp.mp4`, etc.), the placeholder automatically disappears and upgrades to synchronized looping video playback.
