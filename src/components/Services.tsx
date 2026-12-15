import { lazy, Suspense, useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowUpRight, BrainCircuit, Globe, Rocket, Smartphone } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { prefersReducedMotion, scrollToHash } from "../lib/motion";

gsap.registerPlugin(ScrollTrigger);

// three.js only downloads when this section gets close to the viewport
const ChromeOrb = lazy(() => import("./ui/ChromeOrb"));

const services = [
    {
        icon: Smartphone,
        title: "Mobile App Development",
        text: "Mobile apps with clean, user-friendly flows, from service and delivery apps to internal business tools.",
    },
    {
        icon: BrainCircuit,
        title: "AI Integration",
        text: "Chatbots, smart recommendations, document and image analysis: practical AI features added to new or existing products.",
    },
    {
        icon: Globe,
        title: "Web Apps & Websites",
        text: "Fast, responsive React websites and dashboards with modern animation, built to rank on Google and convert visitors.",
    },
    {
        icon: Rocket,
        title: "MVPs for Startups",
        text: "Turn an idea into a working prototype quickly, so you can test with real users and pitch with something real.",
    },
];

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);
    const { ref: orbRef, inView, seen } = useInView<HTMLDivElement>("200px");
    const calm = prefersReducedMotion();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".svc-reveal", {
                y: 60,
                autoAlpha: 0,
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
            });
            gsap.from(".svc-card", {
                y: 80,
                autoAlpha: 0,
                rotateX: -12,
                transformOrigin: "top center",
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: { trigger: ".svc-grid", start: "top 80%" },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    // 3D tilt that follows the pointer on each card
    const onMove = (e: React.MouseEvent<HTMLElement>) => {
        if (calm) return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotateY: px * 10, rotateX: -py * 10, duration: 0.4, ease: "power2.out", transformPerspective: 800 });
        el.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
        el.style.setProperty("--my", `${(py + 0.5) * 100}%`);
    };
    const onLeave = (e: React.MouseEvent<HTMLElement>) =>
        gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "power3.out" });

    return (
        <section
            ref={sectionRef}
            id="services"
            aria-labelledby="services-title"
            className="relative w-full bg-black text-white z-30 overflow-hidden py-24 px-6 md:px-12 lg:px-24"
        >
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16 md:mb-24">
                <div>
                    <p className="svc-reveal text-gray-400 uppercase tracking-widest text-xs md:text-sm mb-4 font-semibold">About &amp; Services</p>
                    <h2 id="services-title" className="svc-reveal text-4xl sm:text-5xl md:text-7xl font-bold italic font-serif tracking-tight leading-tight mb-8">
                        What I can<br />build for you
                    </h2>
                    <p className="svc-reveal text-gray-400 text-lg leading-relaxed max-w-xl mb-6">
                        I'm Shreyash Satadeve, an AI &amp; app developer and B.Tech CSE (AI &amp; ML) student at VIT Bhopal University.
                        I led development of the Medz app ecosystem as CTO and build apps and websites for founders and businesses
                        who want a product that looks premium and actually works.
                    </p>
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToHash("#contact");
                        }}
                        className="svc-reveal interactable group inline-flex items-center gap-3 text-lg border-b border-white pb-1 hover:text-gray-300 transition-colors"
                    >
                        Let's discuss your project
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>
                </div>

                <div ref={orbRef} className="relative h-[340px] sm:h-[440px] lg:h-[520px]">
                    <div className="absolute inset-0 rounded-full bg-white/5 blur-3xl scale-75" aria-hidden="true" />
                    {seen && (
                        <Suspense fallback={null}>
                            <ChromeOrb active={inView} calm={calm} />
                        </Suspense>
                    )}
                </div>
            </div>

            <ul className="svc-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6" style={{ perspective: "1000px" }}>
                {services.map(({ icon: Icon, title, text }) => (
                    <li
                        key={title}
                        onMouseMove={onMove}
                        onMouseLeave={onLeave}
                        className="svc-card interactable relative bg-[#0d0d0d] border border-gray-800 hover:border-gray-500 rounded-2xl p-8 overflow-hidden transition-colors duration-500 will-change-transform"
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        <div
                            className="pointer-events-none absolute inset-0 opacity-0 hover-glow transition-opacity duration-500"
                            aria-hidden="true"
                        />
                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6" style={{ transform: "translateZ(30px)" }}>
                            <Icon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3" style={{ transform: "translateZ(20px)" }}>{title}</h3>
                        <p className="text-gray-400 leading-relaxed">{text}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}
