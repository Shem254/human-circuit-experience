# THE HUMAN CIRCUIT — Website

A responsive, static documentary website built from the 700-page *THE HUMAN CIRCUIT* research archive.

## What is included

- `index.html` — complete website structure and documentary landing page
- `styles.css` — responsive dark cinematic design
- `script.js` — 14-movement navigation and mobile menu
- `research/THE_HUMAN_CIRCUIT_700_PAGE_ARCHIVE.pdf` — your supplied 700-page research document
- `CNAME` — custom-domain placeholder (currently `b10.online`, update if your domain is different)

## Run locally

No Node.js, database, API key or paid framework is required.

1. Extract this folder.
2. Open the folder in Visual Studio Code.
3. In VS Code, open `index.html`.
4. If you have the Live Server extension, right-click `index.html` and choose **Open with Live Server**. Otherwise, double-click `index.html` to open it in a browser.

## Publish with GitHub Pages

1. Create a new empty repository on GitHub, for example `human-circuit`.
2. Open Git Bash inside this project folder.
3. Run:

```bash
git init
git add .
git commit -m "Build The Human Circuit documentary website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/human-circuit.git
git push -u origin main
```

4. On GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub Pages will provide a temporary `github.io` address.

## Connect your domain

The included `CNAME` currently contains `b10.online`, which appears in the research archive as the proposed Binary Phoenix website domain. Replace it if you intend to use another domain.

In your domain registrar's DNS settings, configure the records recommended in the official GitHub Pages documentation for your domain. In GitHub, open **Settings → Pages → Custom domain**, enter your domain and save. Enable **Enforce HTTPS** when the option becomes available.

DNS propagation can take time. Do not delete existing email-related DNS records when configuring the website.

## Important next development stages

This is the first working website foundation, not yet the complete research publishing system. The 700-page PDF is included and accessible. The next stages should:

1. Extract and edit each of the 14 movements into individual, searchable web chapters.
2. Add archive entries with page references and original journal fragments.
3. Add verified external research and references, clearly separated from personal archive material.
4. Add an editorial submission workflow before publishing community contributions.
5. Add accessibility checks, privacy information, contact details and consent review.

## Editorial principle

The source manuscript distinguishes EXPERIENCE, ARCHIVE, MODEL and BOUNDARY. Preserve those distinctions in every chapter. Do not present dreams, spiritual interpretations, analogies or speculative ideas as established scientific facts. Mental-health content should remain educational and documentary, not diagnostic or a replacement for professional care.
