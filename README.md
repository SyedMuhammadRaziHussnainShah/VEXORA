# VEXORA DIGITAL — Website Project Guide

**Tagline:** BUILD • INNOVATE • GROW  
**Slogan:** Your Vision, Our Expertise  
**Business Model:** Remote-Based Digital Solutions Agency (Pakistan — Serving Clients Online / Remotely)

---

## Pages Included

1. **Home (`/`)** — Cinematic workspace hero, agency introduction, 6 core services, Why Choose VEXORA DIGITAL, featured portfolio projects (including NOIRÉ CONSTRUCTION), 4-step working process, dual-market pricing preview, inquiry CTA, and footer.
2. **About Us (`/about`)** — Agency introduction, official promotional banner showcase, remote international collaboration, Mission & Vision, 4 Core Values, and the 4-member team (`Syed Razi Hussnain Shah`, `Arman`, `Umar Islam`, `Abdul Rahman`).
3. **Services (`/services`)** — Detailed breakdown of all 6 services (deliverables + business benefits), direct **Get a Quote** buttons that pre-select the service on Contact, and the full **Pakistan (PKR) / International (USD)** pricing section.
4. **Portfolio (`/portfolio`)** — Category filter tabs (`All Projects`, `Websites`, `Branding`, `Graphic Design`, `Other Digital Solutions`), featured **NOIRÉ CONSTRUCTION** live demo (`https://noireconstruction.razi85512.workers.dev/`), concept project previews, and `"New Projects Coming Soon"` handling.
5. **Contact Us (`/contact`)** — Remote agency contact info, working hours, direct Email / Call / WhatsApp buttons, and a validated project inquiry form (including Country, Budget, and pre-selected Package/Service) that prepares a structured WhatsApp message for visitor review before sending.

---

## Easy-to-Edit Business Information

All editable business data lives in **`src/config/agencyConfig.ts`**:

- **Business Email, Phone & WhatsApp**: Edit `AGENCY_INFO.email`, `AGENCY_INFO.phoneDisplay`, `AGENCY_INFO.phoneHref`, `AGENCY_INFO.whatsappDisplay`, `AGENCY_INFO.whatsappDigits`, and `AGENCY_INFO.whatsappUrl`.
- **Working Hours**: Edit `AGENCY_INFO.workingHours` (`weekdays`, `sunday`, `timezone`).
- **Pricing Packages**: Edit `PRICING_PACKAGES` (`pkrPrice`, `usdPrice`, `features`, `isPopular`) and `PRICING_DISCLOSURES`.
- **Social Media Links**: Edit `SOCIAL_LINKS` (`TikTok`, `Instagram`, `Facebook`, `LinkedIn`, `WhatsApp`).
- **Team Member Photos & Details**: Edit `TEAM_MEMBERS` (add `photoUrl` when profile photos are ready).
- **Portfolio Projects**: Edit `PORTFOLIO_PROJECTS` to add live client projects, images (`imageUrl`), and live links (`projectUrl`). Set `isConcept: false` for real commercial work.

Official brand assets are preserved untouched in `public/assets/aistudio/`:
- Logo: `public/assets/aistudio/Logo_ac5265d1.PNG`
- Promotional Banner: `public/assets/aistudio/Banner_61f9aa6f.PNG`

---

## Deploying to Netlify

1. Push this project to a GitHub, GitLab, or Bitbucket repository (or drag-and-drop the built `dist/` folder).
2. In Netlify, create a new site from Git:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. `netlify.toml` is already included so clean page URLs (`/about`, `/services`, `/portfolio`, `/contact`) route cleanly to `index.html`.

---

## Deploying to Cloudflare Workers

1. Connect your Git repository in the **Cloudflare Dashboard → Workers & Pages → Create → Workers**.
2. Configure build settings:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/`
3. `wrangler.toml` configures Cloudflare Workers Static Assets (`directory = "./dist"` and `not_found_handling = "single-page-application"`) so all routes resolve cleanly without a `_redirects` file. If your existing Cloudflare Worker uses a different name in the dashboard, update `name` in `wrangler.toml` to match it.
