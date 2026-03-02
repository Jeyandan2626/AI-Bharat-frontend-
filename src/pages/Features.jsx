import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrainCircuit, Code2, Network, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const featuresList = [
    {
        icon: <BrainCircuit className="w-6 h-6 text-black" />,
        title: "XGBoost Heuristics",
        desc: "Predictive code analysis driven by state-of-the-art tree boosting models."
    },
    {
        icon: <Code2 className="w-6 h-6 text-black" />,
        title: "Semantic Refactoring",
        desc: "LLMs that understand the intent of your architecture, not just the syntax."
    },
    {
        icon: <Network className="w-6 h-6 text-black" />,
        title: "n8n Orchestration",
        desc: "Seamless enterprise workflow automation triggered directly from the codebase."
    },
    {
        icon: <Zap className="w-6 h-6 text-black" />,
        title: "Zero Latency Sync",
        desc: "Real-time edge synchronization across distributed computing cells."
    }
];

export default function Features() {
    const containerRef = useRef(null);
    const rightCardsRef = useRef([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Animate each card scrubbed to the scroll position
            rightCardsRef.current.forEach((card) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 150, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 90%",
                            end: "top 45%",
                            scrub: 1,
                        }
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="features" className="w-full relative shrink-0 bg-transparent pointer-events-none pb-32">
            <div className="flex flex-col items-start w-full max-w-7xl mx-auto z-10 pt-24 pb-12 px-6 md:px-12">

                <div className="w-full flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-24 relative">

                    {/* Left Text (Pinned via Sticky) */}
                    <div className="w-full lg:w-5/12 sticky top-32 pointer-events-auto h-fit">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-black leading-[1.1]">
                            System <br />
                            <span className="text-black/40">Capabilities.</span>
                        </h2>
                        <p className="text-black/60 text-lg md:text-xl font-medium leading-relaxed">
                            We bridge the gap between static logic and generative intelligence, creating a programming organism that writes alongside you.
                        </p>
                    </div>

                    {/* Right Grid (Scrolls) */}
                    <div className="w-full lg:w-7/12 flex flex-col gap-6 pointer-events-auto lg:mt-[20vh] lg:mb-[20vh]">
                        {featuresList.map((f, i) => (
                            <div
                                key={i}
                                ref={el => rightCardsRef.current[i] = el}
                                className="bg-white/60 backdrop-blur-2xl p-8 rounded-3xl border border-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 group will-change-transform"
                            >
                                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-black/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {f.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-black mb-3">{f.title}</h3>
                                <p className="text-black/60 text-base leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
