# GROW — favor.church/grow

Static landing page for **GROW**, Favor Church's discipleship pathway
(Foundation · Freedom · Purpose), with the same header/footer layout as
favor.church/mnl.

Hand-built from Canva design `DAHckEXn1Ws` ("GROW Website") — the design is
view-only, never edit it. WordPress is never modified; this page is standalone.

## Structure

- `index.html` — the whole page (no JavaScript; the menu + campus selector are CSS-only)
- `css/style.css` — styles
- `images/` — official white GROW lockup SVG, mnl header/footer logos, PCNC mark,
  and web-resized photos from the team's Drive folder

Fonts load from Google Fonts (Anton + Inter).

## Notes

- The **MNL / BNE / SEL** campus selector (header) and campus tabs (footer):
  BNE goes to `favor.church/bne/grow` per the team's request; MNL stays here;
  SEL goes to the SEL site.
- The **MENU** panel mirrors the favor.church/mnl menu (socials, Manila Events,
  Need Prayer?, and the six link groups) — links match the live menu.
- The three **SIGN UP NOW** buttons are placeholders (`href="#"`) until the
  team provides a registration link.
- **EXPLORE COURSES** scrolls to the three track cards on this page.
- All asset paths are relative, so the page works from any subpath
  (e.g. `favor.church/grow/`) or subdomain deployment.
