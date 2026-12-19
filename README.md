# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## SCPAF site upkeep

- Edit blog posts and audience-specific resource cards in `src/siteContent.js`. Blog URLs use each post's stable `slug`.
- Keep programme status explicit. The January 2027 assessment is planned, not evidence of delivered services.
- Only publish testimonials after a consent and safeguarding review. Do not publish identifying records or photos of displaced children.
- The Donate page sends donors to SCPAF's existing GlobalGiving fundraiser. This update does not add payment credentials or collect payment data.
- Keep the existing Render SPA fallback to `/index.html` so direct URLs and reloads work.
- Run `npm test`, `npm run lint`, and `npm run build` before deploying. The tests use dummy configuration, not live Supabase credentials.
