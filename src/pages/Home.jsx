import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
// eslint-disable-next-line no-unused-vars
import { useSpring, animated } from '@react-spring/web';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ShimmerButton } from '../components/ui/shimmer-button';
import { StaggeredText } from '../components/ui/staggered-text';

export default function Home() {
    const navigate = useNavigate();

    // React Spring 3D Tilt Logic
    const [springProps, api] = useSpring(() => ({
        xys: [0, 0, 1],
        config: { mass: 5, tension: 400, friction: 30 },
    }));

    const calc = (x, y, rect) => [
        -(y - rect.top - rect.height / 2) / 25, // rotateX (slight pitch)
        (x - rect.left - rect.width / 2) / 25,  // rotateY (slight yaw)
        1.02                                    // scale up slightly on hover
    ];

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        api.start({ xys: calc(e.clientX, e.clientY, rect) });
    };

    const handleMouseLeave = () => {
        api.start({ xys: [0, 0, 1] });
    };

    return (
        <section id="home" className="w-full min-h-screen flex flex-col pt-24 px-6 md:px-12 relative shrink-0 bg-transparent pointer-events-none">
            <div className="flex-1 flex flex-col justify-end items-center w-full max-w-7xl mx-auto z-10 pb-12">

                <div className="w-full flex justify-between items-end relative">

                    {/* Main Content Card Wrapper for framer-motion entrance */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-xl pointer-events-auto"
                        style={{ perspective: '1000px' }}
                    >
                        {/* Inner Animated Card for react-spring 3D tilt */}
                        <animated.div
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            style={{
                                transform: springProps.xys.to((x, y, s) => `rotateX(${x}deg) rotateY(${y}deg) scale(${s})`)
                            }}
                            className="bg-white/60 backdrop-blur-2xl p-8 md:p-10 rounded-[2rem] border border-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.04)] will-change-transform"
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4, duration: 0.5 }}
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5 border border-black/10 mb-6 text-sm font-medium text-black/70"
                            >
                                <Sparkles className="w-4 h-4 text-black" />
                                <span>v2.0 Orchestrator Live</span>
                            </motion.div>

                            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-black leading-[1.1] flex flex-col items-start">
                                <StaggeredText text="Cognitive" />
                                <span className="text-black/40 -mt-2 inline-block"><StaggeredText text="Intelligence." /></span>
                            </h1>
                            <p className="text-black/70 text-lg md:text-xl font-medium leading-relaxed mb-2">
                                The next evolutionary leap in autonomous programming.
                            </p>
                            <p className="text-black/60 text-base md:text-lg leading-relaxed">
                                Our ML-driven orchestrator deeply analyzes your codebase, learning patterns to generate, refactor, and deploy enterprise-grade infrastructure autonomously.
                            </p>
                        </animated.div>
                    </motion.div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex ml-4 items-center justify-center">
                        <ShimmerButton onClick={() => navigate('/dashboard')} shimmerColor="#ffffff" background="#000000" className="group">
                            <span className="font-semibold text-white">Deploy Agent</span>
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1.5 transition-transform text-white/90" />
                        </ShimmerButton>
                    </div>
                </div>

                {/* Mobile CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="w-full flex justify-end md:hidden mt-6"
                >
                    <ShimmerButton onClick={() => navigate('/dashboard')} shimmerColor="#ffffff" background="#000000" className="w-full group">
                        <span className="font-semibold text-white">Deploy Agent</span>
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform text-white/90" />
                    </ShimmerButton>
                </motion.div>
            </div>
        </section>
    );
}
