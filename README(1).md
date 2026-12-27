# DR One — main application files

This pack provides the root build setup and a mobile-first React/Vite app shell to complement the individual feature modules already uploaded to your GitHub repository.

## Folder placement
Upload/merge these paths at the repository root:
- `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `netlify.toml`, `.env.example`, `README.md`
- `src/App.tsx`, `src/main.tsx`, `src/styles.css`, `src/firebase.ts`

Keep your existing pages/components/services files. This App shell currently displays a demo feed and navigable feature panels; it does **not** yet import or connect every existing module. Posting, auth, AI API, messages, notifications, video, calls, admin and Academy workflows need real service integration and secure backend configuration.

## Netlify
Build command: `npm run build`
Publish directory: `dist`

## Firebase
Add Firebase Web App configuration as Netlify environment variables using the names in `.env.example`. Do not expose service-account keys or private API secrets in browser code. Firebase rules and admin authorization must be reviewed before public launch.

## Local build
`npm install`
`npm run build`
