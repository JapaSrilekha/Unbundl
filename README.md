# Unbundl — Landing Page (Figma Test Assignment)

This repository contains a beginner-friendly, responsive landing page built with HTML, CSS and Vanilla JavaScript based on the Figma assignment brief.

What you'll find
- index.html — single-page layout with 6 sections (Hero, Features, About, Testimonials, Pricing, Footer)
- css/style.css — responsive, mobile-first styles
- js/script.js — mobile menu, smooth scroll, back-to-top, year set
- images/ — placeholder images used for demonstration

How to run locally
1. Open `index.html` in your browser (double-click) or run a simple HTTP server.

Quick test with Python (Windows PowerShell):
```
# start a simple HTTP server and open in a browser
python -m http.server 8000; 
# then open http://localhost:8000 in your browser
```

Deployment (GitHub Pages)
1. Make sure your work is committed and pushed to GitHub on branch `main`.
```
git init
git add -A
git commit -m "Initial landing page"
# create repo on GitHub web UI and then link it (example shown using origin)
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
2. Go to your repository on GitHub → Settings → Pages → Branch: choose `main` and folder `/ (root)` and then Save. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a few minutes.

Alternative deploy options
- Vercel / Netlify: drag-and-drop the folder, or follow their quick import from GitHub.


Notes
- This is intentionally framework-free (no React, Tailwind, Bootstrap)
- Use the Figma design linked in the assignment to match the visual pattern and refine styles
