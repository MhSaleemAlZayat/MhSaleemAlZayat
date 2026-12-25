# Portfolio Blog Website — Implementation Plan

## Goal

Build a polished, recruiter- and freelancer-facing technical portfolio and blog for Mouhamed Saleem Housin Al-Zayat. The site should make his engineering experience, project impact, and contact paths easy to understand, while pairing a colorful, animated visual identity with fast, accessible reading.

## Source of truth and content rules

- Use `content/Resume.md` and `content/LinkedIn.pdf` as the authoritative sources for biography, career history, skills, education, certifications, and contact links. Resolve discrepancies between them before publishing claims; do not infer dates, titles, metrics, or responsibilities.
- Use the Markdown files under `content/projects/` as the source for project case studies. Preserve each project's context, role, design decisions, outcomes, and stated technologies.
- Keep measurable claims tied to their source and wording. In particular, preserve qualifiers such as “approximately” and clearly scope figures to the project that reported them.
- The LinkedIn PDF is present as `content/LinkedIn.pdf` (capitalization differs from the initial request). Its text was not extractable in the previous environment, so compare it with the résumé during implementation before publishing.
- The project directory currently contains content assets only; no existing React application or package configuration was found.

## Proposed experience

Create a responsive, single-page portfolio with a lightweight editorial blog section and dedicated project case-study pages or routes. The visual direction should feel confident and technical without looking like a generic dashboard: expressive display typography, vivid accent colors, generous whitespace, layered gradients, subtle texture, and crisp cards. Use the supplied profile image if it is suitable after visual review.

1. **Hero** — Name, senior software engineering and architecture positioning, Cairo location, concise value statement, and clear actions to view selected work, contact, and open résumé/LinkedIn/GitHub.
2. **Selected work** — Feature the four documented projects: GACA API Documentation and Version Management, GACA Violations Management, MOSS Citizen Registration and Supervised Verification, and the Real-Time Market Data Platform. Each preview should communicate the challenge, Mouhamed's role, core approach, and source-backed result.
3. **Case studies** — Present the full project context, role, architecture, workflow, impact, and technologies from each project Markdown file in readable sections, with links back to the work index.
4. **Experience** — Turn the résumé's career history into a scannable timeline, retaining employer names, roles, dates, and progression accurately.
5. **Expertise** — Group skills into architecture and distributed systems, .NET/backend, data and cloud, frontend, security/integration, and technical leadership, using the résumé as the source.
6. **Writing** — Provide a blog index and article template with tags, reading time, and clear typography. Start with an intentional empty state or only publish articles when source material exists; do not invent posts or imply unpublished drafts are published.
7. **Contact** — Make email and professional profiles easy to find, with an optional concise availability statement only if supported by the source material.

## Theme, motion, and accessibility

- Provide **System**, **Light**, and **Dark** theme choices. System follows `prefers-color-scheme`; explicit choices persist between visits. Avoid a flash of the wrong theme on initial render.
- Use a shared design-token palette with distinct light and dark surfaces, readable contrast, and colorful accents. Ensure all page sections and interactive states work in every theme.
- Use motion purposefully for page entrance, section reveals, hover feedback, and small decorative details. Respect `prefers-reduced-motion`, keep content available without animation, and avoid motion that interferes with reading or navigation.
- Support keyboard navigation, visible focus, semantic landmarks and headings, descriptive link labels, responsive layouts, and accessible theme controls. Do not rely on color alone to communicate meaning.

## React implementation approach

- Build with React and a modern Vite-based setup; use TypeScript if it fits the repository's eventual package/tooling setup.
- Keep reusable UI (navigation, theme control, project cards, timeline, article layout, footer) separate from page-level composition.
- Store content in typed data sourced from the existing Markdown rather than duplicating factual copy across components. Choose a Markdown rendering approach compatible with the repository after its package setup is established.
- Use React Router only if separate project/article URLs are implemented; otherwise keep routing simple and ensure every section has a stable link.
- Keep styling component-friendly and token-driven (CSS variables or an equivalent approach). Avoid adding animation or UI dependencies unless they materially improve the result.
- Preserve the existing `content/` files and integrate them as source material rather than rewriting them wholesale.

## Delivery sequence

1. Inspect and reconcile the LinkedIn PDF against the résumé; note any factual conflicts and use the authoritative source wording.
2. Confirm the intended content inventory and select the visual direction, including a review of the supplied profile image.
3. Initialize the React application and responsive design system, then build global navigation, footer, and persistent three-mode theme switching.
4. Implement the landing page sections and featured project cards from verified source content.
5. Implement project case studies and the blog index/article template, ensuring empty states do not imply nonexistent content.
6. Add accessible motion, reduced-motion behavior, responsive refinements, metadata, and social/contact links.
7. Review the completed experience against the source files and intended recruiter/freelancer tasks, then report any remaining content gaps.

## Acceptance criteria

- A visitor can understand Mouhamed's focus and strongest work quickly and can reach his contact and professional profiles directly.
- All biography, work history, technical claims, and project outcomes agree with the résumé, LinkedIn PDF, or project source Markdown; no unsupported claim is introduced.
- The interface is responsive and usable with System, Light, and Dark themes, with the selected theme retained on return visits.
- Motion is polished but nonessential, and reduced-motion preferences are honored.
- Project case studies preserve the details and qualifiers from their source descriptions; the blog does not fabricate published content.
- The site is built with React and uses the existing content directory as its source material.


