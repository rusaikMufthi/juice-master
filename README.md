This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site as
a static export and deploys the generated `out/` directory whenever changes are
pushed to `main`. The custom domain is included in `public/CNAME`.

For the first deployment:

1. In the repository, open **Settings → Pages** and set **Build and deployment
   → Source** to **GitHub Actions**. Deploying the repository root as a branch
   currently serves this README instead of the Next.js application.
2. In your domain provider's DNS settings, use the GitHub Pages records shown
   in the repository's Pages settings for `juicemaster.lk`. Remove any records
   that still point to a previous hosting provider.
3. Push to `main` and wait for the **Deploy website to GitHub Pages** workflow
   to complete successfully in the **Actions** tab.

The production files are generated in `out/` by `npm run build`. This static
deployment does not provide Next.js server-only features such as server-side
request handling or API routes.
