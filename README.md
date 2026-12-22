# Shreyash Satadeve: Portfolio

My personal website, with image sequences and animations that follow the scroll position.

**Live site:** https://shreyash-portfolio-v2.vercel.app/

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS, GSAP ScrollTrigger, Lenis and Three.js.

## Run locally

```bash
git clone --depth 1 https://github.com/Shrey3satdeve/shreyash-portfolio-v2.git
cd shreyash-portfolio-v2
npm install
npm run dev
```

The repository includes large image sequences, so `--depth 1` keeps the download smaller.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |

## Project structure

```
src/components/     Page sections, navigation and custom cursor
src/components/ui/  Reusable UI components
public/             Image sequences used by the scroll animation
```
