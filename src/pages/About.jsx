import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
// eslint-disable-next-line no-unused-vars
import { useSpring, animated } from '@react-spring/web';
import { Github, Twitter, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function About() {
    const navigate = useNavigate();

    // React Spring 3D Tilt Logic for Join Beta Card
    const [springProps, api] = useSpring(() => ({
        xys: [0, 0, 1],
        config: { mass: 5, tension: 400, friction: 30 },
    }));

    const calc = (x, y, rect) => [
        -(y - rect.top - rect.height / 2) / 20, // rotateX
        (x - rect.left - rect.width / 2) / 20,  // rotateY
        1.05                                    // scale
    ];

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        api.start({ xys: calc(e.clientX, e.clientY, rect) });
    };

    const handleMouseLeave = () => {
        api.start({ xys: [0, 0, 1] });
    };
    return (
        <section id="about" className="w-full min-h-screen flex flex-col pt-24 px-6 md:px-12 relative shrink-0 bg-transparent pointer-events-none">
            <div className="flex-1 flex flex-col justify-end items-center w-full max-w-7xl mx-auto z-10 pb-16">

                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex flex-col lg:flex-row justify-between items-end gap-12 pointer-events-auto bg-white/70 backdrop-blur-3xl p-8 md:p-12 rounded-[2rem] border border-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden relative"
                >
                    {/* Subtle bg glow inside the card */}
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-black/5 rounded-full blur-3xl -z-10"></div>

                    <div className="max-w-2xl relative z-10">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-black">
                            Visionary <br />
                            <span className="text-black/30">Architecture.</span>
                        </h2>
                        <div className="space-y-4 text-black/70 text-base md:text-lg leading-relaxed font-medium">
                            <p>
                                The Cognitive Programming Intelligence System (CPIS) was forged by a collective of AI engineers and web architects.
                            </p>
                            <p>
                                We believe the future of software isn't just written—it is grown. By weaving specialized Python ML endpoints (LLMs and structured ML) with robust enterprise Node.js environments and stunning React interfaces, we build ecosystems that adapt to scale.
                            </p>
                        </div>

                        <div className="mt-10 flex items-center gap-4">
                            <span className="text-sm font-bold text-black/40 uppercase tracking-widest">Connect</span>
                            <div className="h-px bg-black/10 w-12"></div>
                            <div className="flex gap-3">
                                {[Github, Twitter, Mail].map((Icon, i) => (
                                    <button key={i} className="w-10 h-10 rounded-full bg-white border border-black/5 shadow-sm flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 text-black/60 hover:-translate-y-1">
                                        <Icon className="w-4 h-4" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:max-w-xs w-full" style={{ perspective: '1000px' }}>
                        <animated.div
                            onClick={() => navigate('/dashboard')}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            style={{
                                transform: springProps.xys.to((x, y, s) => `rotateX(${x}deg) rotateY(${y}deg) scale(${s})`)
                            }}
                            className="bg-black text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden group cursor-pointer will-change-transform"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                            <h3 className="text-3xl font-bold mb-2 tracking-tight relative z-10">Join Beta</h3>
                            <p className="text-white/60 text-sm mb-8 leading-relaxed relative z-10">
                                Get early access to our ML-powered orchestration suite.
                            </p>
                            <div className="flex items-center justify-between text-sm font-semibold tracking-wide relative z-10">
                                <span>Register Now</span>
                                <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-2 transition-transform duration-300">
                                    →
                                </div>
                            </div>
                        </animated.div>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
