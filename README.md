# CitiSignal Next.js Storefront

The headless storefront for the **CitiSignal** demo: a made-up phone company, built with Next.js, TypeScript and
Tailwind CSS. It reads products, prices and the cart from Adobe Commerce through the
[Headless Commerce Mesh](https://github.com/skukla/headless-commerce-mesh).

Demo Builder installs and starts it for a project. To run it yourself:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` with your own mesh and store settings first.
