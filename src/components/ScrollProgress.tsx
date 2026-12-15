import { useEffect, useRef } from "react";

/** Thin progress bar at the top of the page. Uses transform only, no layout work. */
export default function ScrollProgress() {
    const bar = useRef<HTMLDivElement>(null);
    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
        return () => {
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(raf);
        };
    }, []);
    return (
        <div className="fixed top-0 left-0 right-0 h-[2px] z-[1001] pointer-events-none" aria-hidden="true">
            <div ref={bar} className="h-full bg-gradient-to-r from-gray-500 via-white to-gray-500 origin-left" style={{ transform: "scaleX(0)" }} />
        </div>
    );
}
