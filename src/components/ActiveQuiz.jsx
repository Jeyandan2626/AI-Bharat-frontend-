import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, List, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ActiveQuiz() {
    const navigate = useNavigate();
    const [answer, setAnswer] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="flex-1 h-full overflow-y-auto px-4 md:px-8 pb-12 slim-scrollbar min-h-0 relative bg-[#fcfcfc] z-50">
            {/* Background Decorators */}
            <div className="absolute top-[-10%] left-[20%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[120px] pointer-events-none opacity-40"></div>

            <div className="max-w-4xl mx-auto pt-8 flex flex-col gap-8 h-full relative">

                {/* Header with Back Button */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col mb-4"
                >
                    <button
                        onClick={() => navigate('/ai-mentor')}
                        className="self-start flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-semibold mb-6 transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to AI Mentor
                    </button>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-800 text-center">Quiz</h2>
                    <div className="w-32 h-1 bg-slate-200 mx-auto mt-4 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 w-1/3 rounded-full"></div>
                    </div>
                </motion.div>

                {/* Main Content Area */}
                <div className="flex-1 flex gap-8">

                    {/* Q&A Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="flex-1 bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-3xl p-8 shadow-[0_12px_40px_rgb(0,0,0,0.06)] flex flex-col relative overflow-hidden"
                    >
                        {/* Question */}
                        <div className="flex gap-4">
                            <span className="text-lg font-bold text-slate-400 mt-1 shrink-0">1.</span>
                            <p className="text-lg font-semibold text-slate-800 leading-relaxed">
                                Explain the difference between client-side rendering (CSR) and server-side rendering (SSR) in the context of React applications. Name one primary advantage of each approach.
                            </p>
                        </div>

                        {/* Answer Input Area */}
                        <div className="mt-12 flex gap-4 pr-12">
                            <span className="text-base font-bold text-slate-500 shrink-0 pt-3">Ans:</span>
                            <div className="flex-1">
                                <textarea
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    placeholder="Type your answer here..."
                                    className="w-full min-h-[150px] bg-slate-50/50 border border-slate-200 rounded-2xl p-4 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-300 transition-all resize-none font-medium leading-relaxed slim-scrollbar"
                                />
                                <div className="mt-4 flex justify-end">
                                    <button className="flex items-center gap-2 px-6 py-2.5 bg-slate-800 text-white text-sm font-semibold rounded-full shadow-md hover:bg-slate-900 transition-colors">
                                        Submit Answer <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Faded Next Question Preview */}
                        <div className="mt-16 flex gap-4 opacity-40 select-none pointer-events-none border-t border-slate-100 pt-8">
                            <span className="text-lg font-bold text-slate-400 mt-1 shrink-0">2.</span>
                            <div className="flex-1 space-y-3 mt-2">
                                <div className="h-4 bg-slate-200 rounded w-full"></div>
                                <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                <div className="h-4 bg-slate-200 rounded w-4/6"></div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Floating Options Menu (Right Side) */}
                    <div className="w-48 shrink-0 flex flex-col items-end gap-3 pt-4 relative">
                        <motion.button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-lg mb-2 relative z-20 hover:bg-slate-900 transition-colors"
                        >
                            {isMenuOpen ? <X className="w-4 h-4" /> : <List className="w-5 h-5" />}
                        </motion.button>

                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white/90 backdrop-blur-md border border-slate-200/60 rounded-2xl p-2 w-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col gap-1 origin-top-right absolute top-16 right-0 z-10"
                                >
                                    <button
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-colors rounded-xl"
                                    >
                                        1. Skip
                                    </button>
                                    <button
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-colors rounded-xl"
                                    >
                                        2. Show answer
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </div>
    );
}
