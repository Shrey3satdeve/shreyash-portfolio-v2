const stack = [
    "React", "TypeScript", "Three.js", "GSAP", "Tailwind CSS", "Python", "Machine Learning",
    "Prompt Engineering", "Java", "Git & GitHub", "UI/UX Prototyping", "AI Coding Tools",
];

/** Infinite, GPU-only (transform) marquee of the tech stack. */
export default function TechMarquee() {
    const row = [...stack, ...stack];
    return (
        <section aria-label="Tech stack" className="relative z-30 bg-black border-y border-gray-900 py-8 overflow-hidden">
            <h2 className="sr-only">Tech stack</h2>
            <div className="marquee-mask">
                <ul className="marquee-track">
                    {row.map((t, i) => (
                        <li key={i} aria-hidden={i >= stack.length} className="flex items-center gap-8 text-2xl md:text-4xl font-serif italic text-gray-500 whitespace-nowrap">
                            <span className="hover:text-white transition-colors">{t}</span>
                            <span className="text-gray-700 not-italic text-xl">✦</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
