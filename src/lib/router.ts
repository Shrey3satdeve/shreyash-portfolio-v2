import { useSyncExternalStore } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { prefersReducedMotion, scrollToHash, scrollToTop } from "./motion";

/* A tiny history-API router with a curtain transition. Enough for a home page + case studies. */

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
    listeners.add(fn);
    window.addEventListener("popstate", fn);
    return () => {
        listeners.delete(fn);
        window.removeEventListener("popstate", fn);
    };
};
const notify = () => listeners.forEach((fn) => fn());

export const usePath = () => useSyncExternalStore(subscribe, () => window.location.pathname, () => "/");

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

let busy = false;

/** Navigate to "/work/medz", "/" or "/#services" with a page-curtain transition. */
export async function navigate(to: string) {
    const url = new URL(to, window.location.href);
    const samePage = url.pathname === window.location.pathname;
    if (samePage) {
        if (url.hash) scrollToHash(url.hash);
        else scrollToTop();
        return;
    }
    if (busy) return;
    busy = true;
    const curtain = document.getElementById("page-curtain");
    const animate = curtain && !prefersReducedMotion();

    if (animate) {
        await gsap.fromTo(curtain, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.5, ease: "power4.inOut" });
    }
    history.pushState(null, "", url.pathname + url.hash);
    notify();
    await nextFrame();
    scrollToTop(true);
    ScrollTrigger.refresh();
    if (url.hash) scrollToHash(url.hash, true);
    if (animate) {
        await gsap.to(curtain, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.6, ease: "power4.inOut", delay: 0.05 });
    }
    busy = false;
}

/** onClick helper for <a href> elements that should use the router. */
export const linkTo = (to: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
    e.preventDefault();
    navigate(to);
};
