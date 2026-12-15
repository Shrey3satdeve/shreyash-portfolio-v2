import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data/projects";
import { projectImages } from "../data/projectImages";
import { linkTo } from "../lib/router";
import { initEnhancements } from "../lib/enhance";
import { prefersReducedMotion } from "../lib/motion";

gsap.registerPlugin(ScrollTrigger);

const SITE = "https://shreyash-portfolio-v2.vercel.app";

function setMeta(selector: string, attr: string, value: string) {
    const el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
    if (!el) return null;
    const prev = el.getAttribute(attr);
    el.setAttribute(attr, value);
    return () => prev !== null && el.setAttribute(attr, prev);
}

export default function CaseStudy({ project }: { project: Project }) {
    const root = useRef<HTMLElement>(null);
    const index = projects.findIndex((p) => p.slug === project.slug);
    const next = projects[(index + 1) % projects.length];
    const url = `${SITE}/work/${project.slug}`;

    // per-page SEO tags (the same tags are also pre-rendered at build time, see vite.config.ts)
    useEffect(() => {
        const title = `${project.title} case study | Shreyash Satadeve`;
        const prevTitle = document.title;
        document.title = title;
        const undo = [
            setMeta('meta[name="description"]', "content", project.summary),
            setMeta('link[rel="canonical"]', "href", url),
            setMeta('meta[property="og:title"]', "content", title),
            setMeta('meta[property="og:description"]', "content", project.summary),
            setMeta('meta[property="og:url"]', "content", url),
        ];
        return () => {
            document.title = prevTitle;
            undo.forEach((fn) => fn?.());
        };
    }, [project, url]);

    useEffect(() => {
        if (prefersReducedMotion()) return;
        const ctx = gsap.context(() => {
            gsap.from(".cs-intro", { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.35 });
            gsap.from(".cs-item", {
                x: -40,
                autoAlpha: 0,
                duration: 0.8,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: { trigger: ".cs-list", start: "top 80%" },
            });
            gsap.from(".cs-chip", {
                scale: 0.6,
                autoAlpha: 0,
                duration: 0.5,
                stagger: 0.05,
                ease: "back.out(2)",
                scrollTrigger: { trigger: ".cs-stack", start: "top 85%" },
            });
        }, root);
        const undoEnhance = initEnhancements(root.current);
        return () => {
            undoEnhance();
            ctx.revert();
        };
    }, [project.slug]);

    return (
        <main id="main" ref={root} key={project.slug} className="relative z-30 bg-black text-white pt-32 pb-24 px-6 md:px-12 lg:px-24 min-h-screen">
            <a href="/#projects" onClick={linkTo("/#projects")} className="cs-intro interactable inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All projects
            </a>

            <header className="grid lg:grid-cols-[1.2fr_1fr] gap-10 items-end mb-16 md:mb-24">
                <div>
                    <p className="cs-intro text-gray-400 uppercase tracking-widest text-xs md:text-sm mb-4 font-semibold">
                        Case study · {project.role} · {project.year}
                    </p>
                    <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold italic font-serif tracking-tight leading-[0.95]">{project.title}</h1>
                </div>
                <p className="cs-intro text-xl md:text-2xl text-gray-300 leading-relaxed">{project.tagline}</p>
            </header>

            <div data-reveal-img className="w-full overflow-hidden rounded-2xl aspect-[16/9] md:aspect-[21/9] mb-20 md:mb-32 bg-[#111]">
                <img src={projectImages[project.slug]} alt={`${project.title} cover`} width={640} height={640} className="w-full h-full object-cover" />
            </div>

            <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-24 mb-20 md:mb-28">
                <h2 className="text-3xl md:text-5xl font-bold font-serif italic">The problem</h2>
                <p className="text-lg md:text-2xl text-gray-300 leading-relaxed">{project.problem}</p>
            </div>

            <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-24 mb-20 md:mb-28">
                <h2 className="text-3xl md:text-5xl font-bold font-serif italic">What I built</h2>
                <ol className="cs-list flex flex-col">
                    {project.built.map((item, i) => (
                        <li key={item} className="cs-item flex gap-6 py-5 border-b border-gray-800 text-lg md:text-xl text-gray-200">
                            <span className="text-gray-600 font-serif italic w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                            {item}
                        </li>
                    ))}
                </ol>
            </div>

            <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-24 mb-20 md:mb-28">
                <h2 className="text-3xl md:text-5xl font-bold font-serif italic">Stack</h2>
                <ul className="cs-stack flex flex-wrap gap-3">
                    {project.stack.map((s) => (
                        <li key={s} className="cs-chip px-5 py-2.5 rounded-full border border-gray-700 text-gray-200">{s}</li>
                    ))}
                </ul>
            </div>

            <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-24 mb-24 md:mb-32">
                <h2 className="text-3xl md:text-5xl font-bold font-serif italic">Outcome</h2>
                <div>
                    <p className="text-lg md:text-2xl text-gray-300 leading-relaxed mb-8">{project.outcome}</p>
                    <div className="flex flex-wrap gap-4">
                        <a href="/#contact" onClick={linkTo("/#contact")} className="btn-primary interactable">
                            Build something like this <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost interactable">
                            View code on GitHub
                        </a>
                    </div>
                </div>
            </div>

            <a
                href={`/work/${next.slug}`}
                onClick={linkTo(`/work/${next.slug}`)}
                data-cursor="view"
                className="group block border-t border-gray-800 pt-12 interactable"
            >
                <p className="text-gray-500 uppercase tracking-widest text-xs mb-4">Next project</p>
                <p className="text-5xl md:text-8xl font-bold font-serif italic group-hover:translate-x-4 transition-transform duration-500">
                    {next.title} →
                </p>
            </a>
        </main>
    );
}
