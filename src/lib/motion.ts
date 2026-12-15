import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isCoarsePointer = () =>
    typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

let lenis: Lenis | null = null;
let tick: ((time: number) => void) | null = null;

/** Starts Lenis smooth scrolling once for the whole page (skipped for reduced-motion users). */
export function initSmoothScroll() {
    if (lenis || prefersReducedMotion()) return () => {};
    // Light, responsive smoothing: a low-inertia lerp feels "attached" to a trackpad
    // instead of the floaty 1.2s easing (which also lagged behind the scroll-scrubbed hero).
    lenis = new Lenis({ lerp: 0.18, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
        if (tick) gsap.ticker.remove(tick);
        lenis?.destroy();
        lenis = null;
    };
}

/**
 * Smoothly scrolls to an in-page anchor such as "#projects".
 * If the anchor is not on this page (e.g. we are on a case study), go home first.
 */
export function scrollToHash(hash: string, immediate = false) {
    const el = document.querySelector<HTMLElement>(hash);
    if (!el) {
        if (window.location.pathname !== "/") import("./router").then(({ navigate }) => navigate("/" + hash));
        return;
    }
    lenis?.resize(); // page height may have just changed (route change)
    if (lenis) lenis.scrollTo(el, { offset: 0, immediate, force: true });
    else el.scrollIntoView({ behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
    history.replaceState(null, "", window.location.pathname + hash);
}

export function scrollToTop(immediate = false) {
    lenis?.resize();
    if (lenis) lenis.scrollTo(0, { immediate, force: true });
    else window.scrollTo({ top: 0, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
}
