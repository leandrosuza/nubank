<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Information

### Nubank 3D - Landing Page

A 3D landing page for Nubank, built with Next.js 16, React Three Fiber, and following Taste Skill guidelines with ORYZO AI cinematic style inspiration.

### Tech Stack
- Next.js 16.5.2 (Turbopack)
- React 19.3.1
- React Three Fiber 9.8.2
- @react-three/drei 10.7.9
- GSAP 3.15.1
- Tailwind CSS 4.3.3
- TypeScript 5

### Build Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Taste Skill Guidelines Applied
- Software/fintech category (data-type="software", site-kind="software")
- One section per screen (Hero full screen)
- Equal left and right content edges
- Hero entrance animation (data-enter)
- Micro-interactions: button hover lift 2px, step on press
- Two-color palette: background #09060D, accent #820AD1
- Real product visualization (3D card)

### Component Structure
- `src/components/LoadingScreen.tsx` - Cinematic SVG loading animation
- `src/components/Nav.tsx` - Navigation with scroll effects
- `src/components/Footer.tsx` - Footer with links
- `src/components/sections/Hero.tsx` - Hero with 3D card and particles
- `src/components/sections/Freedom.tsx` - Features section
- `src/components/sections/CardSection.tsx` - Card details with 3D interaction
- `src/components/sections/Closing.tsx` - CTA section
- `src/components/3d/Scene.tsx` - Three.js canvas wrapper
- `src/components/3d/Card3D.tsx` - 3D card component
- `src/components/3d/FloatingParticles.tsx` - Particle system

### Color Palette (Nubank Official Brand Colors)
The project uses the official Nubank brand colors for consistency:
- Primary (Brand Core): #820AD1
- Primary Hover: #490b75
- Primary Pressed: #290b4d
- Primary Soft: #aa68ff
- Primary Tint: #d2a5ff
- Primary Surface: #eadbf1
- Canvas (White): #FFFFFF

Project-specific colors:
- Background: #09060D (dark theme)
- Foreground: #FAFAFA
- Muted: #666666 (gray-500), Gray-400 for secondary text
- Border: #1A1A1A

### Section Layout
- All sections use `h-screen` (full viewport height)
- No padding vertical (py-0) - content centered with flex
- Consistent spacing between elements
- GSAP animations triggered on scroll (useInView)

### Animations
- Hero: Words stagger animation with rotation, parallax on scroll
- Freedom: Slide-in from left with staggered stats
- CardSection: Slide-in from left, card rotates in from right
- Closing: Fade up with scale button animation
- Loading: SVG card draw animation with zoom-out transition
