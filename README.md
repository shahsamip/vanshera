# Vanshera storefront

A responsive Next.js storefront for Vanshera. Product discovery happens on this site; checkout, payment, fulfilment and returns continue securely on Amazon UK.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Update products

Edit `app/data.ts` and add product images to `public/`. Prices are intentionally not shown because Amazon pricing and availability can change.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected framework as **Next.js** and click **Deploy**.

No environment variables are required. Vercel will provide a free `*.vercel.app` URL; a custom domain can be added later in the project settings.
