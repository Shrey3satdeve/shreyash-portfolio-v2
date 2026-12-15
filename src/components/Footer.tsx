import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail } from 'lucide-react';
import { scrollToHash } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(textRef.current,
                { opacity: 0, y: 100 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 80%",
                    }
                }
            );
        });

        return () => ctx.revert();
    }, []);

    const scrollToTop = () => scrollToHash('#home');

    return (
        <footer ref={footerRef} id="contact" className="py-24 px-6 md:px-12 lg:px-24 bg-black text-white w-full relative z-30 overflow-hidden rounded-t-[3rem] border-t border-gray-900">
            <div className="flex flex-col items-center justify-center text-center mb-20 md:mb-32">
                <p className="text-gray-400 tracking-widest uppercase text-sm font-semibold mb-6">Have an idea? Let's build it.</p>
                <h2 ref={textRef} className="text-6xl sm:text-7xl md:text-[10rem] font-bold tracking-tighter leading-none">
                    Let's Talk
                </h2>
                <a href="mailto:shreyashsatadeve@gmail.com" className="mt-12 text-lg sm:text-2xl md:text-4xl font-serif italic border-b border-gray-700 pb-2 hover:border-white transition-colors interactable break-all sm:break-normal px-4">
                    shreyashsatadeve@gmail.com
                </a>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <a href="mailto:shreyashsatadeve@gmail.com?subject=Project%20enquiry" className="interactable inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                        <Mail className="w-4 h-4" aria-hidden="true" /> Email me
                    </a>
                    <a href="https://www.linkedin.com/in/shreyash-satadeve" target="_blank" rel="noopener noreferrer" className="interactable inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-600 hover:border-white transition-colors">
                        Message on LinkedIn <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800/50">
                <div className="grid grid-cols-2 sm:flex sm:flex-row gap-6 sm:gap-8 mb-8 md:mb-0">
                    <a href="https://leetcode.com/u/shreysatadeve27/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors interactable text-xs md:text-sm font-semibold uppercase tracking-wider">LeetCode</a>
                    <a href="https://www.linkedin.com/in/shreyash-satadeve" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors interactable text-xs md:text-sm font-semibold uppercase tracking-wider">LinkedIn</a>
                    <a href="https://www.instagram.com/shreyash_satadeve/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors interactable text-xs md:text-sm font-semibold uppercase tracking-wider">Instagram</a>
                    <a href="https://github.com/Shrey3satdeve" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors interactable text-xs md:text-sm font-semibold uppercase tracking-wider">GitHub</a>
                </div>

                <div className="flex items-center gap-8">
                    <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Shreyash Satadeve. All rights reserved.</p>
                    <button onClick={scrollToTop} className="interactable text-gray-400 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider hidden md:block">
                        Back to Top ↑
                    </button>
                </div>
            </div>
        </footer>
    );
}
