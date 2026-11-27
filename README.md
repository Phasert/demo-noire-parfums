# NOIRÉ PARFUMS

NOIRÉ PARFUMS is a fictional premium fragrance e-commerce portfolio demo by RS Technology Group. This starter contains a branded landing route and the project foundation for the storefront.

## Local development

Use Node.js 20.9 or later and the Bun version specified in `package.json`.

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000. The starter requires no environment variables. See `.env.example` for the project convention.

## Checks and production server

```sh
bun run lint
bun run typecheck
bun run build
bun run start
```

## Project structure

- `src/app/layout.tsx` defines the root layout and site metadata.
- `src/app/page.tsx` is the landing route.
- `src/app/globals.css` defines the Tailwind CSS v4 theme and brand colors.
- `public/` is reserved for static assets as the storefront is built.

The stack uses Next.js App Router, TypeScript, Tailwind CSS v4, and Bun. Motion for React, GSAP, Three.js, React Three Fiber, Drei, Zustand, React Hook Form, Zod, and Lucide React are installed for storefront development.
