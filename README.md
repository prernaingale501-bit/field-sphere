# FieldSphere / bio v2
React 18, TypeScript, Vite, Redux Toolkit, React Router, Lucide and responsive CSS.

Install Node.js 20.19+ (or 22.12+), then run `npm install` and `npm run dev`. Open the URL printed by Vite. `npm run build` checks TypeScript and builds the production bundle. `npm run preview` serves the build.

33 existing modules use shared record CRUD, search, filtering, sorting, pagination and CSV export. Redux stores records, role and theme; localStorage persists them. The old bio-db key is imported if available on the same origin. Four demo roles, attendance punch demo and simulated location grid are included. No backend, real authentication, live GPS, biometric verification, or specialized approval workflows. The dashboard chart is illustrative. This is a React migration of the original foundation, not full Unolo parity.

## Version 4
Run npm install then npm run dev. For PWA testing run npm run build and npm run preview. See docs/STATUS.md and docs/API.md for limitations and proposed API contracts.
