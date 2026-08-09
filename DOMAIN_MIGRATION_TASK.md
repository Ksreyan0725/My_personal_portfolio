# Future Task: Migrate GitHub Pages URL to User Root Domain

## Overview

This document outlines the step-by-step procedure to migrate the portfolio URL from the current subfolder structure (`https://ksreyan0725.github.io/My_personal_portfolio/`) to the clean, root user domain (`https://ksreyan0725.github.io/`).

---

## Migration Steps

### Step 1: Rename GitHub Repository

1. Navigate to: `https://github.com/Ksreyan0725/My_personal_portfolio/settings`
2. Under **Repository name**, change `My_personal_portfolio` to:
   `Ksreyan0725.github.io`
3. Click **Rename**.

---

### Step 2: Update Local Git Remote

Execute the following command in terminal:

```bash
git remote set-url origin https://github.com/Ksreyan0725/Ksreyan0725.github.io.git
```

---

### Step 3: Update Codebase References

#### 1. Base Tag URL Logic

In HTML files (`index.html`, `contact.html`, `pages/*.html`), update the dynamic base tag handler so `baseTag.href = '/'` or `./`.

#### 2. Manifest File

Update PWA scope and start URLs in `manifest.json`:

* `"start_url": "/"`
* `"scope": "/"`

#### 3. Sitemap & Robots Files

Update all `<loc>` entries from `https://ksreyan0725.github.io/My_personal_portfolio/` to `https://ksreyan0725.github.io/`.

#### 4. Readme File

Update live site URL link to `https://ksreyan0725.github.io/`.
