# BeachCity

Multi-page Next.js (App Router, TypeScript, Tailwind CSS v4, Motion) website for **Beach City Lift, Inc.** — forklift sales, service and rentals in Garden Grove, CA.

## Pages

| Route | Content |
| --- | --- |
| `/` | Home: hero, stats, featured deals, about, safety certification, services, brands, FAQ |
| `/sales` | Sales hub, promotions, certified pre-owned inventory |
| `/sales/forklift` | Tailift USA product lineup (9 categories, 19 product lines) with category explorer |
| `/sales/aerial-lift` | JLG equipment (6 categories) with category explorer |
| `/sales/tractors` | TYM tractors (22 models, Series 1-6) with series filter |
| `/service` | Parts & service, OSHA certification |
| `/rent` | Rental inventory and terms |
| `/locations` | California, Phoenix, Safford and Las Vegas offices |
| `/contact` | Quote form (opens the visitor's email client) and FAQ |
| `/financial-documents` | Credit applications, terms and conditions, resources |

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Content

All content lives in `src/data/`. Product specs, features and images (Tailift forklifts, JLG aerial
equipment, TYM tractors) are stored locally in `src/data/generated/` and `public/products/` (WebP),
so every product has its own internal page (`/sales/forklift/[slug]`, `/sales/aerial-lift/[slug]`,
`/sales/tractors/[slug]`) and visitors are never sent to another domain. Everything else uses Unsplash photos.
