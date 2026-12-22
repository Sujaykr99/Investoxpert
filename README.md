# InvestoXpert homepage

A single responsive route built with Next.js App Router, React and strict TypeScript. The [Figma reference](https://www.figma.com/design/JQF99N8wqdjJP60cE1ZOCs/Investoxpert-Final?node-id=0-1) includes other pages. This assignment covers the homepage only.

## Run locally

Tested with Node.js 22.18 and npm 10.9. Use a current Node.js 22 release. No API keys or environment files are required.

```sh
git clone https://github.com/Sujaykr99/Investoxpert.git
cd Investoxpert
npm ci --include=optional
npm run dev
```

Open [the homepage](http://localhost:3000). To stop the server press Ctrl+C. Keep the lockfile in version control and install dependencies on each machine. The native Next.js and Tailwind compiler packages depend on the operating system and CPU.

## Verify the implementation

- Run `npm test` in a second terminal while the server is running on port 3000. The tests request HTML and check all projects, a city search, bedroom matching, filters and an empty result. Set `TEST_ORIGIN` to use another server address.
- Run `npm run lint` for ESLint and `npm run build` for a production build with type checking.
- After building, stop the development server and run `npm start` to serve the production build on port 3000.

## How rendering works

The App Router uses files to define routes. [app/layout.tsx](app/layout.tsx) supplies the document, metadata, local Poppins fonts and global styles. [app/page.tsx](app/page.tsx) defines the content for `/` and composes the sections.

**Server-side rendering (SSR)** means the server produces HTML using information from the incoming request. For example, opening [the Noida search](http://localhost:3000/?q=Noida#projects) returns the Ace listing in the HTML. Opening [a Gurgaon search](http://localhost:3000/?q=Gurgaon#projects) produces a different set. The form uses GET, so results can be bookmarked and shared. The browser uses #projects to scroll to the result section.

The page passes the searchParams promise to the async Projects component. Projects awaits it and filters local records on the server. Cache Components is enabled, so React Suspense lets Next.js prerender the surrounding content and stream request-specific results into the page. The build labels this route **Partial Prerender**. Server Components describe where the component code runs. Static and request-time rendering describe when the output is produced.

**Client Components** handle interactions such as selecting a search mode, opening a native dialog and changing slides. Hydration connects React handlers to the initial HTML. The FAQ uses native details and summary elements, so toggling a question needs no React state.

## Code map

| File | Responsibility |
| --- | --- |
| [Hero.tsx](components/Hero.tsx) and [Search.tsx](components/Search.tsx) | Brand header, hero composition, search form and developer logos |
| [projects.ts](data/projects.ts) | Project interface, sample inventory and search logic |
| [Projects.tsx](components/Projects.tsx) | Server-rendered property cards, filters, empty state and city cards |
| [Shared.tsx](components/Shared.tsx) and [Dialog.tsx](components/Dialog.tsx) | Image, heading, contact, logo and dialog components |
| [Galleries.tsx](components/Galleries.tsx) | News, awards, testimonials and events |
| [Company.tsx](components/Company.tsx) and [ContactSection.tsx](components/ContactSection.tsx) | Benefits, offices, buying steps, consultation, FAQs and footer |
| [content.ts](data/content.ts) | Repeated office, media, journey and FAQ content |
| [globals.css](app/globals.css) | Tailwind import, base styles, hero, sections and responsive rules in cascade order |

The desktop layout uses a centred 1120px content area with wider header and footer sections. CSS Grid and Flexbox adapt to the available width. Project and office cards switch from four columns to two and then one. Phone layouts stack the search controls and move the family image above the copy. Next Image uses responsive sizes and preloads the hero photo.

## Scope and assumptions

- Photos and logos come from the supplied reference exports. Some labels are part of the original image crops. The desktop composition and font are approximations. Mobile and tablet layouts were inferred from the desktop references.
- Four sample sale listings are available. Rent, commercial, ready-to-move and cities without inventory show a contact option. Status and PIN values are illustrative. Newest preserves the reference order. Highest ROI sorts by the sample score, which is not an actual return calculation.
- AI mode demonstrates keyword matching, including bedroom counts and city aliases. No AI service or live inventory API is connected.
- Testimonials use the supplied stills. Video files were unavailable. News and award dialogs show previews. Some supporting text, including FAQ answers and journey steps, is illustrative.
- Contact and appointment links open an email draft or dialler. Maps open an external search. The app stores no enquiries and creates no bookings. No separate culture or project pages are included.

