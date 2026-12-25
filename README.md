# Consider This · nataliamacias.com

Portfolio and CV of **Natalia Martín Macías** (*by nat*), designed as a magazine: **Consider This**.

- **Two ways to read it:** *Scroll* (a normal web page, the default) and *Book* (a magazine whose pages turn by dragging or clicking the folded corners). The choice is remembered (`localStorage`) and `?view=book` / `?view=scroll` forces one.
- **Bilingual EN / ES**, remembered between visits.
- **Contents:** cover, editor's letter, six projects (Berillela, Botánica Curada, Madres Sin Límites, Late Batch, Phydelta, Inés Macías), next project (brand·it club, *coming soon*), *What I'm loving*, colophon and contact.
- **Printable CV** at `/cv/` (`?lang=en` / `?lang=es`): an A4 sheet with a *Download PDF* button (a ready-made PDF in the language shown, `src/assets/pdf/cv/`) and a *Print* button. After changing the CV, rebuild the PDFs with `bash scripts/build-cv-pdf.sh` (headless Chromium in Docker). The CV button, always visible (in the top bar; at the bottom right on phones), opens it in the language of the site.
- Fully static: HTML, CSS and JavaScript, no build step and no external requests (self-hosted fonts, SIL OFL). The only third party is the optional YouTube video of a project (`youtube-nocookie.com`).

## Structure

```
src/                     the website (served as-is)
  index.html             the magazine (Scroll and Book views)
  cv/index.html          the CV
  404.html               error page (nginx serves it with a 404 status)
  css/                   base, scroll, book, pages, cv, 404
  js/
    content.js           ALL the texts, projects and photos (EN + ES): edit this one to change the site
    render.js            builds the magazine pages from content.js
    scroll.js            builds the Scroll view from content.js
    book.js, pages.js    page turning and layout of the Book view
    view.js, lang.js     SCROLL | BOOK and EN | ES switches
    boot.js, cv-boot.js  run before painting: saved language and view
    cv.js                CV language switch, "Download PDF" and "Print"
  fonts/                 Anton, Playfair Display, Urbanist, Manrope (WOFF2 + OFL licences)
  assets/
    img/<project>/       project photos
    logo/                by nat logos
    pdf/<project>/       downloadable documents (brand books, plans…)
nginx/default.conf       nginx: security headers, cache, /healthz
Dockerfile               nginxinc/nginx-unprivileged:alpine-slim, non-root, port 8080
docker-compose.yml       local test
portainer/               Portainer stacks (PROD with Traefik, staging on the LAN)
.gitea/                  workflow that builds and publishes the Docker image
scripts/build-cv-pdf.sh  rebuilds the CV PDFs (EN + ES) from src/cv/
```

Pictures and documents that no page uses stay out of the repository (see `.gitignore`).

## Run locally

Without Docker, any static server pointing at `src/`:

```bash
python -m http.server 8000 -d src
# http://localhost:8000
```

With Docker (the same image as production):

```bash
docker compose up -d --build
# http://localhost:8080   ·   CV: http://localhost:8080/cv/
docker compose down
```

Health check endpoint: `/healthz`. Unknown paths and missing files return a real 404 with the site's own error page (`src/404.html`).

## Deploy (Docker + Portainer + Traefik)

The site ships as a Docker image built from the `Dockerfile`. The private details of the hosting (registry address, credentials) are **not** stored in this repository: they live as variables in the CI and in Portainer.

Changes are made here on GitHub. A Gitea instance keeps a **pull mirror** of this repository; when it syncs new commits it builds and publishes the image, and Portainer deploys it.

### 1 · Image

`.gitea/workflows/docker.yml` runs on the Gitea mirror (GitHub ignores it), builds the image and pushes it to the registry set in `IMAGE_NAME`:

- every new commit on `main` → `latest`, `main` and the short SHA;
- a `vX.Y.Z` tag → `X.Y.Z`, `X.Y` (and `latest`);
- pull requests only build; it keeps the last 10 versions.

One-time setup in the Gitea mirror:

- Settings → Repository → enable **Actions**.
- Settings → Actions → Variables: **`IMAGE_NAME`** = `<registry host>/<owner>/nataliamacias-web` (optional: `REGISTRY_USER`, default the repository owner).
- Settings → Actions → Secrets: **`REGISTRY_TOKEN`**, a Gitea token with `write:package`.

### 2 · Stack

Portainer: Stacks → Add stack → **Repository** (this repository or its mirror), reference `refs/heads/main`:

| Environment | Compose path | Access | Variables |
|---|---|---|---|
| PROD | `portainer/stack.yml` | Traefik (external `web` network, `websecure`, certresolver `le`): `https://nataliamacias.com`, `www.nataliamacias.com` → 301 to `nataliamacias.com` | **`IMAGE`**, `VERSION`, `SITE_HOST`, `WWW_HOST` |
| Staging (LAN) | `portainer/staging.stack.yml` | Host port, default `8092` | **`IMAGE`**, `VERSION`, `WEB_PORT` |

`IMAGE` is the same value as `IMAGE_NAME` (without tag). The registry must be added in Portainer → Registries (and trusted by the Docker host if it is served over HTTP).

### 3 · DNS

`nataliamacias.com` and `www.nataliamacias.com` must point to the PROD Traefik host for the Let's Encrypt certificates.

## Licences

Fonts under the SIL Open Font License (`src/fonts/OFL-*.txt`). Texts, photos and documents © Natalia Martín Macías; project materials belong to their respective brands.
