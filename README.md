# Hunt.it website

Next.js 14 (App Router, TypeScript) marketing + legal site for Hunt.it by PyroGames.

Pages: `/`, `/privacy-policy`, `/terms`, `/support`, `/delete-data`.

## Configure
Edit `src/config.ts` (support email, site URL, store URLs — all marked TODO). Drop store screenshots (png/jpg/webp) into `public/screenshots/`; they appear on the home page automatically.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Deploy to Vercel
1. Push this folder to a Git repo (GitHub/GitLab).
2. On vercel.com choose **Add New → Project**, import the repo (framework auto-detected as Next.js), click **Deploy**.
   Or from the CLI: `npx vercel --prod`.
3. Update `siteUrl` in `src/config.ts` to your final domain and redeploy.
4. Use `https://<your-domain>/privacy-policy` as the Play Store privacy policy URL and `https://<your-domain>/delete-data` as the data-deletion URL.
