# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## SCPAF editorial resources
- Keep original brand assets under `public/` and `src/assets/`. The homepage and About imagery remain in place.
- Resource articles in `src/siteContent.js` adapt the selected GlobalGiving reports and credit their original authors. The new articles live on SCPAF’s site. Add a report permalink only when verified; list the clinical references separately.
- For seasonal or other health guidance, keep the advice distinct from the report's findings, check clinical claims before publishing, and link the original report as a source. Do not use competing provider links in audience cards.
- Run `npm test`, `npm run lint`, and `npm run build` before publishing.
