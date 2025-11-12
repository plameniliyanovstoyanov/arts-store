# Arts Store

## Highlights

- Product catalogue and product details flows backed by the DummyJSON API
- Server-first data fetching with graceful error boundaries and 404 handling
- Cart experience powered by Zustand with session persistence and derived selectors
- Shared design system (Tailwind + CSS custom properties) that keeps the UI consistent
- Feature-oriented project layout prepared for additional domains, APIs, and UI surfaces

## Tech Stack

- **Next.js 14 App Router** for routing, data fetching, metadata, and layout composition
- **React 18 + TypeScript** with strict typing across components, API contracts, and stores
- **Tailwind CSS** + design tokens defined in `app/globals.css`
- **Zustand 5** with persist middleware for cart and navigation history
- **Sonner** for notifications with a light-weight wrapper
- **Lucide Icons** for consistent iconography
- Tooling: ESLint (Next.js config), PostCSS, Tailwind CLI, TypeScript 5

## Getting Started

### Prerequisites

- Node.js 18.17+ (Next.js requirement)
- npm 9+ (shipped with the Node LTS releases)

### Installation

```bash
# install dependencies
npm install

# start the development server (http://localhost:3000)
npm run dev

No additional environment variables are required because the app consumes the public DummyJSON API.

## Project Structure

```text
app/
├─ layout.tsx              # App shell with providers and main layout
├─ globals.css             # Design tokens + Tailwind layers
├─ page.tsx                # Redirects root -> /products
├─ not-found.tsx           # 404 boundary
├─ products/
│  ├─ page.tsx             # Product grid (server component)
│  └─ [id]/page.tsx        # Product detail (server component + metadata)
└─ cart/
   └─ page.tsx             # Cart (client component with Zustand stores)

components/
├─ Header.tsx
├─ navigation/
│  └─ Breadcrumbs.tsx
├─ providers/
│  └─ AppProviders.tsx     # Global providers + Sonner toaster
└─ ui/                     # Shared UI helpers (sonner wrapper)

features/
├─ cart/                   # Cart domain (components, Zustand store, selectors, types)
├─ navigation/             # Last-viewed product history store
└─ products/               # Product domain (API wrapper, components, types)

lib/
├─ hooks/ui/               # UI-specific hooks (mobile breakpoint)
└─ utils/                  # Shared helpers (className merge, price formatting)

api/
└─ networkClient.ts        # Abstract fetch wrapper with JSON handling
```

The `features/` directory follows a vertical-slice pattern: each domain groups its components, data access, state, and types together so new features stay encapsulated.

## Architecture & Implementation

### App Router Composition
- `app/layout.tsx` defines the global HTML scaffold, loads global styling, and injects `AppProviders` so client components can opt into shared contexts.
- Pages under `app/products` fetch data on the server (`fetchProducts`, `fetchProductById`) and hand the results to client components as serialised props. This keeps the UI responsive while benefiting from automatic caching, streaming, and error handling provided by Next.js.
- `app/not-found.tsx` handles both unknown product IDs and manually invoked `notFound()` calls.

### Data Access Layer
- `api/networkClient.ts` is a type-safe wrapper around `fetch` that normalises JSON handling, request methods, and error propagation. It allows swapping the backend or bundling auth headers in one place.
- `features/products/api/index.ts` exposes domain-specific functions (`fetchProducts`, `fetchProductById`) that centralise endpoints and query parameters; server components and any future data hooks reuse the same functions.

### State Management
- Cart state lives in `features/cart/state/store.ts` (Zustand). It persists to `sessionStorage`, reports hydration status, and exposes imperative actions (`addItem`, `updateQuantity`, `removeItem`, `clearCart`). Persist middleware keeps the implementation compact while maintaining type safety.
- Selector helpers in `features/cart/state/getters.ts` compute totals and item counts. Components subscribe to selectors to avoid re-rendering on unrelated changes.
- `features/navigation/state/history.ts` records the last viewed product to inform breadcrumbs and empty-cart CTAs.
- Because stores are colocated with their domains, scaling to additional state (wishlist, auth, pricing) stays straightforward.

### UI System
- `app/globals.css` declares the design tokens using CSS custom properties, ensuring consistent colour, border-radius, and typography across Tailwind utilities and custom CSS.
- Components rely on semantic Tailwind classes, motion-friendly transitions, and accessible markup. Buttons share a rounded-full style and consistent sizing across pages.
- Sonner provides toast notifications, while the rest of the UI is composed directly with Tailwind utilities.

### User Experience
- Product list cards support quick add-to-cart interactions with toast confirmation (`sonner`).
- Product details feature image galleries with selectable thumbnails, discount callouts, computed review counts, and sticky metadata.
- The cart route shows a hydration spinner until persisted state loads, includes granular quantity controls, and keeps a sticky order summary for large screens.
- Breadcrumbs and “Back to Products” affordances rely on the navigation history store so users can retrace steps easily.

## Scaling Considerations

Arts Store is designed to grow beyond a demo:

- **Feature-first organisation** keeps business logic encapsulated, so new verticals (wishlist, checkout, CMS-driven content) can be added without touching unrelated code.
- **Typed API client and domain models** mean replacing DummyJSON with a real backend only requires updating the feature API modules.
- **Optional client-side caching** can be added later (React Query, SWR, etc.) because API access is isolated behind reusable functions.
- **Design tokens + Tailwind** allow teams to theme or white-label the storefront by editing a single CSS layer.
- **Zustand with selectors** maintains performance as state grows, and the stores expose a clear interface for testing or migration to server actions.
- **Next.js App Router** unlocks streaming, route segment caching, middleware, and server actions, so features like authenticated dashboards or personalised feeds can be introduced without a full rewrite.
- **Utility modules (`lib/utils`, `lib/hooks`)** centralise cross-cutting concerns, making it easier to share behaviours across domains.

## Testing & Quality

- `npm run lint` enforces the Next.js ESLint config and TypeScript rules.
- Components rely on TypeScript for compile-time validation; adding Vitest/Playwright test suites would plug in without restructuring the project because modules are already small and composable.

## Deployment

The app targets Node.js-compatible runtimes. Deploy by building and running `next start`, or ship to managed platforms (Vercel, Netlify, AWS Amplify). No environment variables are required, but secrets and API endpoints are isolated so they can be introduced via standard Next.js environment files.

## Roadmap Ideas

- Build a checkout flow with address and payment steps
- Replace DummyJSON with a commerce backend (Saleor, Medusa, Shopify storefront API)
- Layer in search, filters, and category drill-downs
- Integrate user accounts, wishlists, and order history
- Add automated testing (unit + e2e) and performance monitoring
- Expand the design system with form controls, navigation menus, and marketing modules

## License

This repository is provided for educational and demonstration purposes. Feel free to fork it, adapt it, and experiment. Contributions are welcome via pull request or issue.*** End Patch
