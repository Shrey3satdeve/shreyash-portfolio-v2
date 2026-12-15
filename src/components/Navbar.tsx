import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { scrollToHash } from '../lib/motion';
import './Navbar.css';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const go = (href: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        setIsOpen(false);
        scrollToHash(href);
    };

    return (
        <nav aria-label="Main" className={`navbar ${isScrolled ? 'scrolled' : ''} ${isOpen ? 'open' : ''}`}>
            <div className="navbar-container">
                <a href="#home" onClick={go('#home')} className="logo interactable" aria-label="Shreyash Satadeve, back to top">
                    <span className="logo-text">SHREYASH</span>
                </a>

                {/* Desktop Menu */}
                <div className="desktop-menu">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} onClick={go(link.href)} className="nav-link">
                            {link.name}
                        </a>
                    ))}
                    <a href="#contact" onClick={go('#contact')} className="nav-cta interactable">Hire me</a>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle menu" aria-expanded={isOpen}>
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu ${isOpen ? 'show' : ''}`}>
                {navLinks.map((link) => (
                    <a 
                        key={link.name} 
                        href={link.href} 
                        className="mobile-nav-link"
                        onClick={go(link.href)}
                    >
                        {link.name}
                    </a>
                ))}
            </div>
        </nav>
    );
}
