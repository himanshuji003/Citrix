# Suitique | Citrix Storefront Workspace

A pnpm monorepo containing a fashion storefront prototype, an API server and a UI mockup sandbox.

## Features
- Home, shop, product detail, collection and about pages.
- Product catalog data and cart context.
- Animated page transitions and reusable React UI components.
- Express API health route and shared generated API client/schema packages.

## Stack
React, TypeScript, Vite, Tailwind CSS, Wouter, Framer Motion, Express and pnpm workspaces.

## Getting started

```bash
git clone https://github.com/himanshuji003/Citrix.git
cd Citrix
pnpm install
```

Set PORT and BASE_PATH before launching the storefront. On a Linux shell:
```bash
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/suitique dev
````
Open http://localhost:5173. The workspace contains Replit/Linux-specific dependency configuration; native Windows installation may require adjustments.

## Structure
- artifacts/suitique: storefront
- artifacts/api-server: API server
- artifacts/mockup-sandbox: component preview environment
- lib: shared packages and API specifications

The storefront is a prototype; live checkout and production commerce integration are not established by this documentation.

## Author

[Himanshu Kushwaha](https://github.com/himanshuji003)
