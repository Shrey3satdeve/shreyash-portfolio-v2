import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { isCoarsePointer, prefersReducedMotion } from "./motion";

gsap.registerPlugin(ScrollTrigger);

/** Wraps each word of an element in a mask so it can slide up. Keeps <br> and other child elements. */
function splitWords(el: HTMLElement) {
    if (el.dataset.split) return el.querySelectorAll<HTMLElement>(".w-inner");
    el.dataset.split = "1";
    const label = el.textContent?.replace(/\s+/g, " ").trim();
    if (label) el.setAttribute("aria-label", label);
    Array.from(el.childNodes).forEach((node) => {
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) return;
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(" "));
                return;
            }
            const outer = document.createElement("span");
            outer.className = "w-mask";
            outer.setAttribute("aria-hidden", "true");
            const inner = document.createElement("span");
            inner.className = "w-inner";
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
        });
        node.replaceWith(frag);
    });
    return el.querySelectorAll<HTMLElement>(".w-inner");
}

/**
 * Site-wide polish, all transform/opacity based (GPU friendly):
 *  - section headings reveal word by word
 *  - project images open with a clip-path wipe and subtle parallax
 *  - primary buttons are "magnetic" on desktop
 */
export function initEnhancements(scope: ParentNode | null = document, headings = "main h2:not(.sr-only), footer h2, main h1") {
    if (prefersReducedMotion() || !scope) return () => {};
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
        scope.querySelectorAll<HTMLElement>(headings).forEach((h) => {
            const words = splitWords(h);
            gsap.from(words, {
                yPercent: 110,
                rotate: 4,
                duration: 1,
                ease: "power4.out",
                stagger: 0.06,
                scrollTrigger: { trigger: h, start: "top 85%" },
            });
        });

        scope.querySelectorAll<HTMLElement>("[data-reveal-img]").forEach((wrap) => {
            const img = wrap.querySelector("img");
            gsap.fromTo(
                wrap,
                { clipPath: "inset(12% 12% 12% 12% round 24px)" },
                { clipPath: "inset(0% 0% 0% 0% round 12px)", ease: "none", scrollTrigger: { trigger: wrap, start: "top 95%", end: "top 45%", scrub: true } }
            );
            if (img) {
                gsap.fromTo(img, { yPercent: -6, scale: 1.15 }, { yPercent: 6, scale: 1.05, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true } });
            }
        });

    });
    cleanups.push(() => ctx.revert());

    if (!isCoarsePointer()) {
        scope.querySelectorAll<HTMLElement>(".magnetic, .btn-primary, .btn-ghost, .nav-cta").forEach((el) => {
            const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
            const move = (e: MouseEvent) => {
                const r = el.getBoundingClientRect();
                xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
                yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
            };
            const leave = () => {
                xTo(0);
                yTo(0);
            };
            el.addEventListener("mousemove", move);
            el.addEventListener("mouseleave", leave);
            cleanups.push(() => {
                el.removeEventListener("mousemove", move);
                el.removeEventListener("mouseleave", leave);
            });
        });
    }

    // sections above may change height once fonts/images settle
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    cleanups.push(() => window.removeEventListener("load", refresh));

    return () => cleanups.forEach((fn) => fn());
}
