# Balanse — accounting site for Filipinos

**[Visit the live website →](https://jo42sites.github.io/Accounting-Services-for-Filos/)**

A responsive multi-page website for an accounting / bookkeeping practice serving Filipino freelancers, small businesses, and families abroad.

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```bash
cd Accounting-Services-for-Filos
python3 serve.py
```

Then visit <http://localhost:4173>. `serve.py` disables browser caching so page changes show immediately.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Short landing page: hero and one four-card visual directory |
| `services.html` | Two-level accordion directory: Services and Who we help start open; expand a row for its name-only sub-list |
| `who-we-help.html` | Redirect that preserves old audience links and sends visitors to the combined page |
| `pricing.html` | Visual plan cards, annual toggle, and one-time services |
| `faq.html` | Accordion answers grouped by onboarding, taxes, working together, and billing |
| `contact.html` | Consult request form, direct contact details, and next steps |
| `styles.css` | Shared design system, layout, and responsive rules |
| `script.js` | Mobile nav, one-open-at-a-time directory dropdowns, pricing toggle, plan prefill, form validation |
| `serve.py` | Local preview server with caching disabled |
| `favicon.svg` | Browser tab icon |
| `dm-sans-latin.woff2` / `fraunces-latin.woff2` | Self-hosted font files |

No build step, framework, or dependencies. It works as a static site on Netlify, Vercel, GitHub Pages, Cloudflare Pages, or any shared host.

## Editing content

- Every page has its own `<head>`, header, main content, and footer.
- When adding a nav item or changing contact details, update the header and footer on each page. They are duplicated on purpose so the site works without JavaScript and is easy to host anywhere.
- The services directory uses two levels: open **Services** or **Who we help**, then open an item to reveal its sub-list. The sub-lists live in `services.html`; edit the `<li>` items there to change what appears.
- The header uses a plain **Contact** link instead of a repeated booking button. Booking actions live in context: the homepage hero, the services directory, the FAQ side card, the pricing plan buttons, or the contact form.
- Pricing plan buttons link to `contact.html?plan=Starter`, `?plan=Growth`, or `?plan=Complete`. `script.js` reads the query string and pre-fills the form note.
- The old `who-we-help.html?audience=ofws` URL redirects to `services.html#service-explorer`.
- The homepage intentionally links out to the four main pages instead of repeating their content.

## Before publishing — replace the placeholders

1. **Brand name** — "Balanse" is a placeholder. Search and replace it in the HTML files and `favicon.svg`.
2. **Contact details**
   - `hello@balanse.ph` in all pages and in `script.js` (`CONTACT_EMAIL`).
   - `+34 614 016 005` in the footer, contact page, and form note.
   - Office hours (currently CET) and service area.
3. **Pricing** — the amounts are sample figures. Update both `data-monthly` and `data-annual` values on each `.price` element in `pricing.html`, plus the one-time service quotes.
4. **Claims and credentials** — review the copy for accuracy. Add your CPA/PRC details, real experience, and any disclaimers your practice requires.
5. **Form delivery** — the form validates on the page and then opens the visitor's email app via a `mailto:` link. For a proper inbox submission, use a form service:
   - [Formspree](https://formspree.io/) — set the form `action` to `https://formspree.io/f/YOUR_ID` and `method="POST"`, then remove the mailto code in `script.js`.
   - [Netlify Forms](https://docs.netlify.com/forms/setup/) — add `data-netlify="true"` and a hidden form-name field.
6. **Social preview** — add an `og:image` and the live URL to the meta tags.
7. **Legal pages** — add a privacy policy and engagement terms if you collect leads.

## Customizing the look

Colors, fonts, spacing, and radii are CSS custom properties at the top of `styles.css`:

```css
:root {
  --ink: #102a43;      /* primary navy */
  --gold: #e9b44c;     /* accent */
  --teal: #1e6f68;     /* secondary accent */
  --paper: #fbf8f2;    /* page background */
  --cream: #f3ecdf;    /* alternate section background */
}
```

Fonts are self-hosted at the site root so every browser and device renders the same typography without depending on Google Fonts.

## Accessibility notes

- Semantic landmarks, skip links, breadcrumb navigation, and visible focus styles.
- Mobile menu supports Escape and closes when a link is chosen.
- The services and audience lists are native `<details>` elements. The two groups start open and individual rows start closed, so the page works with a keyboard and without JavaScript. Opening one row closes its sibling.
- Form errors are announced and tied to their fields.
- Animations respect `prefers-reduced-motion`.
- Without JavaScript, both service lists remain available as native `<details>` elements, so no content is lost; the form falls back to `mailto:`.
- The homepage directory, footer, and header now contain one link per major page, avoiding repeated service and pricing lists.
