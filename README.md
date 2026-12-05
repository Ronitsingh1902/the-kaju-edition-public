# The Kaju Edition — Public Version

This version opens without a magazine username or password. The homepage redirects to `/magazine.html`. The magazine photos and static assets are served normally.

## Deploy with Vercel

1. Extract this ZIP.
2. In Terminal, enter the extracted `kaju-magazine-private` folder.
3. Run `npm install` and `npm run build`.
4. Create or link a Vercel project and deploy with `vercel --prod`.
5. In Vercel Project Settings → Deployment Protection, make sure Production deployments are not protected by Vercel Authentication if you want visitors to open the production URL without signing into Vercel.
6. Test both the homepage and a direct photo URL, for example `/assets/kaju-photo-01.jpg`, in a private browser window.

## Important visibility note

There is no password gate in this version. Anyone who has the public production URL can view the magazine and its photographs. `robots.txt` and search-engine directives are not access controls.

## Local development

```bash
npm install
npm run dev
```

The production build can be checked with `npm run build`.
