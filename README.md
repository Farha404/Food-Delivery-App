# Foodly – Food Delivery App (Web Programming, Fall 2026)

## Phase 1 – Front-end (HTML/CSS/vanilla JS)
Pages use ES modules and fetch() for shared navbar/footer, so run via a local server (NOT file://):

    cd frontend && npx serve .        # or VS Code Live Server (open the frontend folder)

Pages: index (Figma landing), pages/about, login, register, restaurants, restaurant (menu), cart.

## Landing page = Figma-exact
1. Open Figma, click the frame, copy Width x Height into `css/base/tokens.css` (--page-width, --page-height-min).
2. Copy every color/font/radius/shadow into tokens.css (search for `TODO-FIGMA`).
3. Every replaced <img> keeps the exact Figma width x height (see `.img-*` classes in landing.css).
4. Fill in both `[data-theme="light"]` and `[data-theme="dark"]`.
5. The landing section order/structure in index.html is a PLACEHOLDER: restructure it to match the Figma layout.

## Phase 2 – Back-end (Node + Express)
    cd backend && npm install && npm run dev
Express already serves ../frontend statically. Only `frontend/js/core/api.js` changes (mock -> fetch).

## Conventions
kebab-case files, BEM class names, no hex codes outside tokens.css, one JS file per page.
Git: main <- dev <- feature/*, merge by PR.

figma values for the landing page

1280x785
245x373 (4 images)
471x438
451x317
663x467 (2 images)