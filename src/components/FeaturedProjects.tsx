import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import greyadsLogo from '../assets/greyads.png';
import medzLogo from '../assets/medz.png';
import skillifyLogo from '../assets/skillify.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "Medz ecosystem",
        category: "CTO",
        image: medzLogo,
        year: "2024",
        link: "https://github.com/Shrey3satdeve/Medz",
    },
    {
        id: 2,
        title: "Greyads",
        category: "App Developer",
        image: greyadsLogo,
        year: "2023",
        link: "https://github.com/Shrey3satdeve/GREYADS",
    },
    {
        id: 3,
        title: "Skillify",
        category: "Web Developer",
        image: skillifyLogo,
        year: "2023",
        link: "https://github.com/Shrey3satdeve/skillify",
    }
];

export default function FeaturedProjects() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate Header
            gsap.fromTo(headerRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    }
                }
            );

            // Animate Project Cards
            if (projectsRef.current) {
                const cards = projectsRef.current.children;
                gsap.fromTo(cards,
                    { opacity: 0, y: 100 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        stagger: 0.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: projectsRef.current,
                            start: "top 85%",
                        }
                    }
                );
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="projects" aria-labelledby="projects-title" className="py-24 px-6 md:px-12 lg:px-24 bg-black text-white w-full relative z-30">
            <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-24 gap-6">
                <div className="w-full">
                    <p className="text-gray-400 uppercase tracking-widest text-xs md:text-sm mb-4 font-semibold">Selected Work</p>
                    <h2 id="projects-title" className="text-4xl sm:text-5xl md:text-7xl font-bold italic font-serif tracking-tight leading-tight">Featured<br />Projects</h2>
                </div>
                <a href="https://github.com/Shrey3satdeve" target="_blank" rel="noopener noreferrer" className="interactable group flex items-center gap-3 text-base md:text-lg border-b border-white pb-1 hover:text-gray-300 transition-colors whitespace-nowrap">
                    View All Work
                    <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
            </div>

            <div ref={projectsRef} className="flex flex-col gap-16 md:gap-32">
                {projects.map((project, index) => (
                    <a key={project.id} href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} (${project.category}) on GitHub`} className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-start lg:items-center group interactable cursor-pointer`}>
                        <div className="w-full lg:w-3/5 overflow-hidden rounded-xl aspect-[4/3] md:aspect-video">
                            <img
                                src={project.image}
                                alt={`${project.title} logo`}
                                width={640}
                                height={640}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        <div className="w-full lg:w-2/5 flex flex-col justify-center">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-gray-400 tracking-wider text-xs md:text-sm">{project.category}</span>
                                <span className="text-gray-500 font-serif italic text-sm">{project.year}</span>
                            </div>
                            <h3 className="text-3xl md:text-5xl font-bold mb-6 group-hover:text-gray-300 transition-colors leading-tight">{project.title}</h3>
                            <span className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-600 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all" aria-hidden="true">
                                <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6" />
                            </span>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
