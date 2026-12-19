# GROW — grow.favor.church (favor.church/grow)

Static landing page for **GROW**, Favor Church's discipleship pathway
(Foundation · Freedom · Purpose), with the same header/footer layout as
favor.church/mnl. Includes a companion **GROW at Seoul "Coming Soon"** page.

Hand-built from Canva design `DAHckEXn1Ws` ("GROW Website") — the design is
view-only, never edit it. WordPress is never modified; these pages are standalone.

## Structure

- `index.html` — the main page (navbar, menu and campus tab come from
  `nav/fvrd-nav.js`)
- `nav/fvrd-nav.js` — shared navbar + menu template; its campus tab is a copy
  of the one on sel.grow.favor.church (MNL / BNE / SEL)
- `sel.html` — GROW at Seoul "Coming Soon" page with Favor Seoul
  header/footer and a Korean (한국어) translation
- `css/style.css` — styles
- `js/chatbot.js` — "ASK GROW" chat widget on the main page: vanilla JS,
  keyword-matched answers grounded in the site's own /grow content and the
  courses info (tracks, dates, schedule, location, registration, FAQ topics)
- `images/` — official white GROW lockup SVG, mnl/seoul header logos,
  PCNC mark, and web-resized photos from the team's Drive folder

Fonts load from Google Fonts (Anton + Inter; Noto Sans KR on the SEL page).

## Campus links

| Tab | URL |
|---|---|
| MNL | `https://favor.church/mnl/grow` (this site — redirects to grow.favor.church) |
| BNE | `https://favor.church/bne/grow` |
| SEL | `https://favor.church/sel/grow` (the coming-soon page — 404 until wired) |

## Notes

- The three **SIGN UP NOW** buttons are placeholders (`href="#"`) until the
  team provides a registration link.
- **EXPLORE COURSES** opens `https://favor.church/courses` in a new tab.
- The **ASK GROW** chatbot runs entirely in the browser (no external
  services or keys); its answers come from a local knowledge base built
  from the site's content, with a graceful fallback to the FAQ / email.
- All asset paths are relative, so the pages work from any subpath
  (e.g. `favor.church/grow/`) or subdomain deployment.
