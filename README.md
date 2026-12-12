# React + Vite + Ant Design

A small starter that combines React 19, TypeScript, Vite and [Ant Design](https://ant.design). It includes a validated form whose submissions are listed in an Ant Design table.

**Live demo:** https://react-vite-antd.vercel.app

## Getting started

```bash
npm install
npm run dev
```

| Script            | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the dev server                |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Serve the production build          |
| `npm run lint`    | Run ESLint                          |

## What is inside

- `src/components/Form.tsx`: an Ant Design `Form` with validation messages
- `src/components/AntTable.tsx`: a table that renders the submitted entries
- `src/components/FormDetails.tsx`: placeholder for an entry details view
