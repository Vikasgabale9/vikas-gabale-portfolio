# Vikas Gabale — Industrial Future Portfolio

A React + Vite personal portfolio for [vikasgabale.in](https://vikasgabale.in/). The design direction combines an industrial-future visual language, digital blueprint layouts and restrained engineering visualization.

## Local development

```bash
npm install
npm run dev
```

Windows PowerShell alternative when `npm.ps1` is blocked:

```powershell
npm.cmd install
npm.cmd run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deployment

Deploy this `portfolio/` directory to Vercel. Use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Connect `vikasgabale.in` in Vercel project settings and configure only the DNS records Vercel provides. Do not alter the existing `hourbook.vikasgabale.in` DNS records while connecting the portfolio domain.

## Main implementation files

- `src/App.jsx` — page structure, blueprint hero, interactive skill clusters, case studies and freelance inquiry
- `src/data.js` — contact links, skills and project information
- `src/styles.css` — industrial blueprint visual system, responsive layouts and reduced-motion behavior
- `public/profile.webp` — user-supplied profile portrait, used without face alteration
- `public/resume.pdf` — downloadable resume
- `public/robots.txt` and `public/sitemap.xml` — crawler discovery
- `index.html` — SEO metadata and Person/ProfilePage/WebSite structured data

## Design and performance choices

The hero uses CSS and inline SVG wireframe geometry rather than a WebGL scene. This keeps the main visual lightweight and avoids making a 3D runtime a requirement on a lower-spec laptop. Interface movement uses CSS transitions/animation with `prefers-reduced-motion` support. No additional animation framework or 3D dependency was introduced.

## Project verification notes

- HourBook, StockGuard and Hotel Rating Microservices are included using the supplied resume/project details and existing project links.
- ShadowBase is intentionally not published as a case study yet. Its source repository/code was not supplied for this review, and the project brief requires feature claims to be verified against implementation before publishing.
- Dentex Mart is not included.

## Inquiry form behavior

The project inquiry form validates required fields in the browser and opens a prefilled `mailto:` draft. It does not send, store or process inquiries on a server. The visitor must review and send the email using their own email application.

## Before publishing

1. Run `npm install` and `npm run build` locally.
2. Verify every external project URL and the custom domain.
3. Test the inquiry form using a configured email application.
4. Test navigation, keyboard focus and mobile layouts.
5. Add the deployed site to Google Search Console and submit `/sitemap.xml`.
