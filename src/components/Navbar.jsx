import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const [activeHash, setActiveHash] = useState('#home');
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = document.querySelectorAll('section');
            let current = '';
            // A small offset buffer ensures active state catches exactly when the screen enters the view
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop - sectionHeight / 3) {
                    current = '#' + section.getAttribute('id');
                }
            });
            if (current && current !== activeHash) {
                setActiveHash(current);
            }
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // init
        return () => window.removeEventListener('scroll', handleScroll);
    }, [activeHash]);

    const links = [
        { name: 'Home', href: '#home' },
        { name: 'Features', href: '#features' },
        { name: 'About', href: '#about' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 pointer-events-auto ${scrolled ? 'bg-white/60 backdrop-blur-2xl border-b border-black/5 shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-4' : 'bg-transparent py-6'}`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

                {/* Logo */}
                <a href="#home" className="text-black text-2xl font-black tracking-tighter flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-black relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/20 rotate-45 scale-150 translate-x-3"></div>
                    </div>
                    CPIS<span className="text-black/30 text-xl">.</span>
                </a>

                {/* Nav Links Container */}
                <div className="hidden md:flex items-center gap-2 bg-white/50 border border-black/5 shadow-sm backdrop-blur-xl px-2 py-1.5 rounded-full">
                    {links.map(link => {
                        const isActive = activeHash === link.href;
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`relative px-5 py-2 text-sm font-semibold tracking-wide transition-colors z-10 ${isActive ? 'text-white' : 'text-black/60 hover:text-black'}`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-black rounded-full -z-10"
                                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                {link.name}
                            </a>
                        );
                    })}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    <button className="hidden md:flex text-black hover:text-black/60 transition-colors text-sm font-bold tracking-wide">
                        Sign In
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="h-10 px-5 rounded-full bg-white border border-black/10 shadow-[0_2px_10px_rgba(0,0,0,0.05)] flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 font-semibold text-sm group"
                    >
                        Get Started
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
