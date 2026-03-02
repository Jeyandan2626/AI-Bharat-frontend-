import React, { useState, useEffect, useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import {
    PlayCircle, CheckCircle2, Clock,
    Sparkles, Code2, Database, Network, ArrowRight, ChevronRight
} from 'lucide-react';
import Folder from './react-bits-folder/Folder';

const quizTopics = [
    { title: 'Python Quiz', icon: Code2, color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'C++ Quiz', icon: Code2, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { title: 'DSA-Quiz', icon: Network, color: 'text-purple-500', bg: 'bg-purple-50' },
    { title: 'Sorting-techniques', icon: Database, color: 'text-emerald-500', bg: 'bg-emerald-50' },
]

const progressData = {
    inProgress: [
        { id: 1, title: 'React Hooks Deep Dive', progress: '65%' },
        { id: 2, title: 'Advanced CSS Layouts', progress: '30%' }
    ],
    completed: [
        { id: 1, title: 'JavaScript Fundamentals', score: '95%' },
        { id: 2, title: 'Git Version Control', score: '88%' },
        { id: 3, title: 'Intro to Python', score: '100%' }
    ],
    later: [
        { id: 1, title: 'PostgreSQL Joins' },
        { id: 2, title: 'Docker Basics' },
        { id: 3, title: 'System Design 101' }
    ]
};

export default function QuizContent() {
    const [activeCard, setActiveCard] = useState(null); // 'inProgress', 'completed', 'later', or null
    const containerRef = useRef(null);

    // Click outside listener
    useEffect(() => {
        function handleClickOutside(event) {
            // If we click outside the cards (e.g. on the scroll background or other sections), close the active card.
            // Because our cards stop propagation when clicked inside, this will only fire when clicking outside them.
            if (activeCard !== null && containerRef.current && !event.target.closest('.quiz-card-container')) {
                setActiveCard(null);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [activeCard]);

    return (
        <div
            ref={containerRef}
            className="flex-1 h-full overflow-y-auto px-4 md:px-8 pb-12 slim-scrollbar min-h-0 relative"
        >
            <div className="max-w-5xl mx-auto pt-8 flex flex-col gap-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col mb-4"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-slate-800">Quiz / Test</h2>
                    <p className="text-slate-500 mt-2 font-medium">Evaluate your cognitive understanding and track your progress.</p>
                </motion.div>

                {/* Top Section: Interactive Folders replacing Accordion */}
                <div className="flex flex-col md:flex-row gap-28 lg:gap-40 items-center justify-center w-full max-w-6xl mx-auto pt-40 pb-24">
                    <div className="flex flex-col items-center relative z-10 hover:z-20 transition-all">
                        <Folder
                            color="#3b82f6" /* blue-500 */
                            size={2.2}
                            items={progressData.inProgress.slice(0, 3).map((i, idx) => (
                                <div key={idx} className="flex flex-col items-center justify-center h-full w-full p-2 text-center bg-white/50 backdrop-blur-sm rounded-lg border border-white/20">
                                    <span className="font-bold text-slate-800 text-[10px] leading-tight line-clamp-2">{i.title}</span>
                                    <span className="text-[10px] text-blue-600 font-extrabold mt-1">{i.progress}</span>
                                </div>
                            ))}
                        />
                        <span className="mt-16 font-bold text-slate-700 text-lg">In Progress</span>
                    </div>

                    <div className="flex flex-col items-center relative z-10 hover:z-20 transition-all">
                        <Folder
                            color="#10b981" /* emerald-500 */
                            size={2.2}
                            items={progressData.completed.slice(0, 3).map((i, idx) => (
                                <div key={idx} className="flex flex-col items-center justify-center h-full w-full p-2 text-center bg-white/50 backdrop-blur-sm rounded-lg border border-white/20">
                                    <span className="font-bold text-slate-800 text-[10px] leading-tight line-clamp-2">{i.title}</span>
                                    <span className="text-[10px] text-emerald-600 font-extrabold mt-1">{i.score}</span>
                                </div>
                            ))}
                        />
                        <span className="mt-16 font-bold text-slate-700 text-lg">Completed</span>
                    </div>

                    <div className="flex flex-col items-center relative z-10 hover:z-20 transition-all">
                        <Folder
                            color="#64748b" /* slate-500 */
                            size={2.2}
                            items={progressData.later.slice(0, 3).map((i, idx) => (
                                <div key={idx} className="flex flex-col items-center justify-center h-full w-full p-2 text-center bg-white/50 backdrop-blur-sm rounded-lg border border-white/20">
                                    <span className="font-bold text-slate-800 text-[10px] leading-tight line-clamp-2">{i.title}</span>
                                    <span className="text-[10px] text-slate-600 font-extrabold mt-1">Saved</span>
                                </div>
                            ))}
                        />
                        <span className="mt-16 font-bold text-slate-700 text-lg">Later</span>
                    </div>
                </div>

                {/* Middle Section: Recommended Banner */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="w-full bg-gradient-to-r from-purple-50 via-purple-100/30 to-blue-50 border border-purple-200/50 rounded-3xl p-8 relative overflow-hidden group cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0 border border-purple-200 shadow-sm">
                                <Sparkles className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 tracking-tight">Recommended Quiz</h3>
                                <p className="text-sm font-medium text-purple-600/80 mt-1 max-w-xl">Curated specifically for you based on your recent conversations and architectural questions.</p>
                            </div>
                        </div>
                        <button className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white text-sm font-semibold rounded-full shadow-md hover:bg-purple-700 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap">
                            Start Quiz <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>

                {/* Bottom Section: Specific Topics */}
                <div className="mt-4">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Explore Topics</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {quizTopics.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + (idx * 0.1) }}
                                    className="bg-white border border-slate-200/60 rounded-2xl p-5 flex items-center gap-4 hover:shadow-lg hover:border-purple-200 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                                >
                                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                                        <Icon className={`w-5 h-5 ${item.color}`} />
                                    </div>
                                    <span className="font-semibold text-slate-700 group-hover:text-purple-700 transition-colors">{item.title}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    );
}
