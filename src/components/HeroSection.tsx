import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { scrollToHash } from "../lib/motion";
import "./HeroSection.css";

gsap.registerPlugin(ScrollTrigger);

/*
 * Scroll-driven image sequence.
 * Frames are 1280x720 WebP (120 per scene). They are NOT all requested up-front:
 *  - frame 1 of scene 1 is preloaded in index.html (first paint),
 *  - scene 1 loads coarse-to-fine after the page has loaded, so scrubbing works early,
 *  - scenes 2 and 3 follow in the background,
 *  - phones / data-saver connections only load every 3rd frame.
 */
const FRAME_COUNT = 120;
const SCENES = [
    { folder: "s1", sectionId: "#section-1" },
    { folder: "s2", sectionId: "#section-2" },
    { folder: "s3", sectionId: "#section-3" },
];
const frameUrl = (folder: string, i: number) => `/frames/${folder}/${String(i + 1).padStart(3, "0")}.webp`;

export default function HeroSection() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d", { alpha: false, desynchronized: true });
        if (!canvas || !context) return;

        const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        const lite = window.matchMedia("(max-width: 768px)").matches || conn?.saveData === true;
        const step = lite ? 3 : 1;

        const frames: (HTMLImageElement | null)[][] = SCENES.map(() => new Array(FRAME_COUNT).fill(null));
        let scene = 0;
        let frame = 0;
        let cancelled = false;

        const nearestLoaded = (s: number, f: number) => {
            const list = frames[s];
            for (let d = 0; d < FRAME_COUNT; d++) {
                if (list[f - d]) return list[f - d];
                if (list[f + d]) return list[f + d];
            }
            return null;
        };

        let lastDrawn: HTMLImageElement | null = null;
        const draw = (img: HTMLImageElement) => {
            if (img === lastDrawn) return;
            lastDrawn = img;
            const w = canvas.width;
            const h = canvas.height;
            // 3% overscan hides the thin dark border baked into the source video
            const r = Math.max(w / img.naturalWidth, h / img.naturalHeight) * 1.03;
            const dw = img.naturalWidth * r;
            const dh = img.naturalHeight * r;
            context.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        };

        let rafPending = false;
        const render = () => {
            if (rafPending) return;
            rafPending = true;
            requestAnimationFrame(() => {
                rafPending = false;
                const img = nearestLoaded(scene, frame);
                if (img) draw(img);
            });
        };

        // The frames are 1280px wide, so a canvas bigger than the CSS size only costs
        // fill-rate on every scroll frame (a 2x retina canvas is 4x the pixels) for no visible gain.
        const resize = () => {
            const scale = Math.min(1, 1600 / window.innerWidth);
            canvas.width = Math.round(window.innerWidth * scale);
            canvas.height = Math.round(window.innerHeight * scale);
            context.imageSmoothingQuality = "high";
            lastDrawn = null;
            render();
        };

        // ----- loader: a small concurrent queue, coarse-to-fine per scene
        const queue: [number, number][] = [];
        SCENES.forEach((_, s) => {
            const seen = new Set<number>();
            for (const stride of [24, 12, 6, 3, 1]) {
                const st = Math.max(stride, step);
                for (let f = 0; f < FRAME_COUNT; f += st) {
                    if (f % step !== 0 || seen.has(f)) continue;
                    seen.add(f);
                    queue.push([s, f]);
                }
            }
        });

        const loadOne = (s: number, f: number) =>
            new Promise<void>((resolve) => {
                const img = new Image();
                img.decoding = "async";
                img.src = frameUrl(SCENES[s].folder, f);
                const done = () => {
                    if (!cancelled && img.naturalWidth) {
                        frames[s][f] = img;
                        if (s === scene) render();
                    }
                    resolve();
                };
                img.decode().then(done, done);
            });

        const pump = async () => {
            while (queue.length && !cancelled) {
                const next = queue.shift();
                if (next) await loadOne(next[0], next[1]);
            }
        };

        // first frame right away (it is also preloaded from index.html)
        loadOne(0, 0);
        const startBackground = () => {
            if (cancelled) return;
            for (let i = 0; i < (lite ? 3 : 6); i++) pump();
        };
        if (document.readyState === "complete") setTimeout(startBackground, 300);
        else window.addEventListener("load", () => setTimeout(startBackground, 300), { once: true });

        window.addEventListener("resize", resize, { passive: true });
        resize();

        const ctx = gsap.context(() => {
            SCENES.forEach((seq, index) => {
                ScrollTrigger.create({
                    trigger: seq.sectionId,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                    onUpdate: (self) => {
                        scene = index;
                        frame = Math.min(FRAME_COUNT - 1, Math.round(self.progress * (FRAME_COUNT - 1)));
                        render();
                    },
                });

                const text = `#text-${index + 1}`;
                const show = () => gsap.to(text, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" });
                const hide = () => gsap.to(text, { autoAlpha: 0, y: -30, duration: 0.6, ease: "power2.in" });
                ScrollTrigger.create({
                    trigger: seq.sectionId,
                    start: "top 60%",
                    end: "bottom 60%",
                    onEnter: show,
                    onEnterBack: show,
                    onLeave: hide,
                    onLeaveBack: () => index !== 0 && hide(),
                });
            });

            // Hide the whole fixed hero overlay once the visitor has scrolled past it
            ScrollTrigger.create({
                trigger: "#section-3",
                start: "bottom bottom",
                onEnter: () => gsap.to(".fixed-text-container", { autoAlpha: 0, duration: 0.3 }),
                onLeaveBack: () => gsap.to(".fixed-text-container", { autoAlpha: 1, duration: 0.3 }),
            });

            // Intro reveal of the first headline
            gsap.from("#text-1 .reveal", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.2 });
        });

        return () => {
            cancelled = true;
            window.removeEventListener("resize", resize);
            ctx.revert();
        };
    }, []);

    const go = (hash: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        scrollToHash(hash);
    };

    return (
        <header id="home" className="hero-container">
            <div className="canvas-container">
                <canvas ref={canvasRef} id="hero-canvas" aria-hidden="true"></canvas>
                <div className="hero-vignette" aria-hidden="true"></div>
            </div>

            <div className="fixed-text-container">
                <div className="text-container fixed-text is-visible" id="text-1">
                    <p className="reveal hero-eyebrow">Hello, I am</p>
                    <h1 className="reveal">Shreyash Satadeve</h1>
                    <p className="reveal hero-role">AI &amp; App Developer</p>
                    <p className="reveal">
                        I design and build AI-powered mobile and web apps for startups and businesses, from first idea to a working product.
                    </p>
                    <div className="reveal hero-ctas">
                        <a href="#contact" onClick={go("#contact")} className="btn-primary interactable">
                            Start a project <ArrowUpRight className="w-4 h-4" />
                        </a>
                        <a href="#projects" onClick={go("#projects")} className="btn-ghost interactable">
                            See my work
                        </a>
                    </div>
                </div>
                <div className="text-container fixed-text" id="text-2">
                    <h2>From idea to app</h2>
                    <p>Clean UI, solid backend logic and the right AI features, shipped quickly and iterated with you.</p>
                </div>
                <div className="text-container fixed-text" id="text-3">
                    <h2>Built for what's next</h2>
                    <p>AI-first products for healthcare, travel and every business that wants to move faster.</p>
                </div>
            </div>

            <a href="#projects" onClick={go("#projects")} className="scroll-hint interactable" aria-label="Scroll to projects">
                <span>Scroll</span>
                <ArrowDown className="w-4 h-4" />
            </a>

            <div className="scroll-content" aria-hidden="true">
                <section className="sequence-section" id="section-1"></section>
                <section className="sequence-section" id="section-2"></section>
                <section className="sequence-section" id="section-3"></section>
            </div>
        </header>
    );
}
