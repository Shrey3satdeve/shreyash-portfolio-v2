import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is near the viewport.
 * `seen` flips to true once and stays true (use it to lazy-mount heavy things);
 * `inView` follows the element (use it to pause render loops when off-screen).
 */
export function useInView<T extends Element>(rootMargin = "300px") {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);
    const [seen, setSeen] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                setInView(entry.isIntersecting);
                if (entry.isIntersecting) setSeen(true);
            },
            { rootMargin }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [rootMargin]);

    return { ref, inView, seen };
}
