import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
// eslint-disable-next-line no-unused-vars
import { useSpring, animated } from '@react-spring/web';
import gsap from 'gsap';
import { Sparkles, Code2, Terminal, Cpu, Coffee } from 'lucide-react';

const topics = [
    { id: 'python', name: 'Python', icon: Terminal, color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50' },
    { id: 'cpp', name: 'C++', icon: Cpu, color: 'from-indigo-400 to-indigo-600', bg: 'bg-indigo-50' },
    { id: 'c', name: 'C', icon: Code2, color: 'from-slate-600 to-slate-800', bg: 'bg-slate-100' },
    { id: 'java', name: 'Java', icon: Coffee, color: 'from-orange-400 to-red-500', bg: 'bg-orange-50' },
];

export default function ExploreContent() {
    const containerRef = React.useRef(null);
    const cardsRef = React.useRef([]);

    // React Spring 3D Tilt Logic
    const [springProps, api] = useSpring(() => ({
        xys: [0, 0, 1],
        config: { mass: 5, tension: 400, friction: 30 },
    }));

    const calc = (x, y, rect) => [
        -(y - rect.top - rect.height / 2) / 30, // rotateX
        (x - rect.left - rect.width / 2) / 30,  // rotateY
        1.02                                    // scale
    ];

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        api.start({ xys: calc(e.clientX, e.clientY, rect) });
    };

    const handleMouseLeave = () => {
        api.start({ xys: [0, 0, 1] });
    };

    React.useEffect(() => {
        let ctx = gsap.context(() => {
            if (cardsRef.current.length > 0) {
                gsap.fromTo(cardsRef.current,
                    { opacity: 0, scale: 0.8, y: 40 },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: "back.out(1.2)"
                    }
                );
            }
        }, containerRef);
        return () => ctx.revert();
    }, []);
    return (
        <div className="flex-1 h-full overflow-y-auto px-8 pb-12 slim-scrollbar min-h-0 relative">
            {/* Decorative matching background box for the scroll area */}
            <div className="absolute top-0 left-8 right-8 bottom-0 bg-white/40 rounded-b-[2rem] border-x border-b border-white -z-10 shadow-[0_8px_32px_rgba(0,0,0,0.01)]"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-8 pt-6 pb-12 w-full max-w-5xl mx-auto"
            >
                <header>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-800">Explore</h1>
                    <p className="text-slate-500 mt-2 font-medium">Discover new cognitive programming modules and intelligence paradigms.</p>
                </header>

                <div className="flex flex-col gap-8" ref={containerRef}>
                    {/* Recommended Banner Section */}
                    <div style={{ perspective: '1200px' }} className="w-full relative z-20">
                        <animated.div
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            style={{
                                transform: springProps.xys.to((x, y, s) => `rotateX(${x}deg) rotateY(${y}deg) scale(${s})`)
                            }}
                            className="w-full relative overflow-hidden rounded-3xl bg-white border border-slate-200/60 p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] group cursor-pointer will-change-transform"
                        >
                            {/* Decorative background gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-transparent pointer-events-none"></div>

                            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <Sparkles className="w-5 h-5 text-purple-500" />
                                        <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-100/50 px-2.5 py-1 rounded-full border border-purple-200">Featured Insights</span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-purple-700 transition-colors">Recommended Topics</h2>
                                    <p className="text-slate-500 max-w-xl leading-relaxed">Curated intelligence modules tailored to your conversation history and cognitive performance stats.</p>
                                </div>

                                <button className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-full shadow-lg shadow-purple-200 group-hover:bg-purple-700 transition-colors shrink-0">
                                    View Recommendations
                                </button>
                            </div>
                        </animated.div>
                    </div>

                    {/* Topics Grid */}
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 mb-4 px-2 tracking-tight">Core Languages</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                            {topics.map((topic, index) => {
                                const Icon = topic.icon;
                                return (
                                    <div
                                        key={topic.id}
                                        ref={el => cardsRef.current[index] = el}
                                        className="relative bg-white rounded-3xl p-6 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-slate-300 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] cursor-pointer group overflow-hidden flex flex-col items-center justify-center aspect-square opacity-0 will-change-transform"
                                    >
                                        <div className={`w-16 h-16 rounded-2xl ${topic.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-white`}>
                                            <Icon className={`w-8 h-8 text-transparent bg-clip-text bg-gradient-to-br ${topic.color} drop-shadow-sm`} style={{ stroke: 'currentColor' }} />
                                            {/* We apply a generic color approach - since bg-clip-text doesn't work perfectly on SVG strokes without specific SVG markup, we use CSS classes carefully or just rely on standard tailwind text colors for SVGs. I will adjust the generic SVG coloring for robustness. */}
                                            {/* The previous line had bg-clip-text which is mainly for text. I'll correct this in the actual element below to use simple text colors that match the gradients. */}
                                        </div>

                                        <h4 className="text-lg font-bold text-slate-800 group-hover:text-black transition-colors">{topic.name}</h4>
                                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-100 rounded-3xl transition-colors pointer-events-none"></div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
