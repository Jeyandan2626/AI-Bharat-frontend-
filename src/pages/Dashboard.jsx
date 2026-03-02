import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, LayoutDashboard, Rocket, BookOpen, Clock, BarChart2, LibrarySquare, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import DashboardSplineModel from '../components/DashboardSplineModel';
import ExploreContent from '../components/ExploreContent';
import LearnContent from '../components/LearnContent';
import QuizContent from '../components/QuizContent';
import ActiveQuiz from '../components/ActiveQuiz';
import HistoryContent from '../components/HistoryContent';
import AnalyticsProgressContent from '../components/AnalyticsProgressContent';

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'explore', label: 'Explore', icon: Rocket },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'quiz', label: 'Quiz/Tests', icon: LibrarySquare },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'analytics', label: 'Analytics/Progress', icon: BarChart2 },
];

export default function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    // Check if we navigated here specifically to open a quiz
    const initialNav = location.state?.activeQuiz ? 'active-quiz' : 'dashboard';
    const [activeNav, setActiveNav] = useState(initialNav);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="h-screen w-full bg-[#fcfcfc] text-slate-800 font-sans flex overflow-hidden selection:bg-purple-200 fixed inset-0"
        >
            {/* Soft decorative background glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[120px] pointer-events-none opacity-60"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-100/50 rounded-full blur-[100px] pointer-events-none opacity-60"></div>

            {/* Floating Menu Toggle (Visible when sidebar is closed) */}
            <AnimatePresence>
                {!isSidebarOpen && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsSidebarOpen(true)}
                        className="fixed top-6 left-6 z-50 w-12 h-12 rounded-full bg-white/80 backdrop-blur-xl border border-slate-200/60 shadow-lg flex items-center justify-center text-slate-600 hover:text-purple-600 hover:bg-white transition-all duration-300"
                    >
                        <Menu className="w-5 h-5" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Left Sidebar Layout - Full Height */}
            <motion.div
                initial={false}
                animate={{
                    width: isSidebarOpen ? 256 : 0, // 256px = w-64
                    opacity: isSidebarOpen ? 1 : 0
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} // smooth apple-like spring
                className="h-full shrink-0 border-r border-slate-200/60 bg-[#fafafa]/80 backdrop-blur-xl flex flex-col justify-between py-8 z-40 overflow-hidden"
            >
                <div className="flex flex-col gap-6 w-64">
                    {/* Back button, Brand & Close Toggle */}
                    <div className="px-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => navigate('/')}
                                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors shadow-sm"
                            >
                                <ArrowLeft className="w-4 h-4" />
                            </button>
                            <span className="font-bold text-lg tracking-tight">CPIS<span className="text-purple-500">.</span></span>
                        </div>
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Nav Pills */}
                    <div className="flex flex-col gap-3 relative mt-6 pl-0 w-[110%]">
                        {navItems.map((item) => {
                            const isActive = activeNav === item.id;
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveNav(item.id)}
                                    style={{ clipPath: 'polygon(0% 0%, calc(100% - 18px) 0%, 100% 50%, calc(100% - 18px) 100%, 0% 100%)' }}
                                    className={`relative flex items-center gap-4 pl-10 pr-10 py-4 text-sm font-semibold tracking-wide transition-all duration-300 w-full text-left my-0.5 group ${isActive ? 'text-purple-800' : 'text-slate-500 hover:text-slate-900'}`}
                                >
                                    {isActive ? (
                                        <motion.div
                                            layoutId="active-nav-bg"
                                            className="absolute inset-0 bg-gradient-to-r from-purple-200/80 to-purple-100/40 border-l-4 border-purple-600 -z-10"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-slate-100/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-l-4 border-transparent -z-10" />
                                    )}
                                    <Icon className={`w-5 h-5 z-10 transition-colors ${isActive ? 'text-purple-700' : 'text-slate-400 group-hover:text-purple-500'}`} />
                                    <span className="z-10">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="px-6">
                    <div className="w-full bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center gap-3 cursor-pointer hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow">
                        <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                            <span className="text-sm font-bold text-slate-600">J</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-slate-800">Jee</p>
                            <p className="text-xs text-slate-400 font-medium">Pro Plan</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Right Main Content Area */}
            <div className="flex-1 h-full flex flex-col xl:flex-row relative z-10 w-full overflow-hidden bg-[#f4f4f5]/30">

                {/* Left side of the Right Main Area (Scrollable Dashboard + Static 3D) */}
                <div className="flex-1 flex flex-col h-full overflow-hidden">

                    {/* 3D Model Section - Static Header */}
                    {activeNav !== 'active-quiz' && activeNav !== 'history' && (
                        <div className="w-full h-64 md:h-72 lg:h-[300px] shrink-0 relative bg-transparent overflow-hidden px-8 pt-8">
                            {/* Inner rounded container to prevent 'rolling' out of bounds visually */}
                            <div className="w-full h-full bg-gradient-to-br from-white/60 to-white/20 rounded-t-[2rem] border-x border-t border-white shadow-[0_8px_32px_rgba(0,0,0,0.03)] overflow-hidden pointer-events-auto relative">
                                <DashboardSplineModel />

                                {/* Add a fade to the bottom to seamlessly blend into scrollable area */}
                                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#f4f4f5]/80 to-transparent pointer-events-none"></div>
                            </div>
                        </div>
                    )}

                    {/* Dashboard Scrollable Section */}
                    <div className="flex-1 overflow-y-auto overflow-x-hidden px-8 pb-12 slim-scrollbar min-h-0 relative">
                        {/* Decorative matching background box joining the 3D header */}
                        <div className="absolute top-0 left-8 right-8 bottom-0 bg-white/40 rounded-b-[2rem] border-x border-b border-white -z-10 shadow-[0_8px_32px_rgba(0,0,0,0.01)]"></div>

                        <AnimatePresence mode="wait">
                            {activeNav === 'dashboard' ? (
                                <motion.div
                                    key="dashboard"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
                                    transition={{ duration: 0.6 }}
                                    className="flex flex-col gap-8 pt-6 pb-12 w-full max-w-4xl mx-auto"
                                >
                                    <header>
                                        <h1 className="text-3xl font-bold tracking-tight text-slate-800">Dashboard</h1>
                                        <p className="text-slate-500 mt-2 font-medium">Track your learning progress and upcoming cognitive tests.</p>
                                    </header>

                                    {/* Top Widgets Stack */}
                                    <div className="flex flex-col gap-6">

                                        {/* Current Progress Widget */}
                                        <motion.div
                                            whileHover={{ y: -2 }}
                                            className="w-full bg-white rounded-3xl p-6 md:p-8 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <h2 className="text-lg font-bold text-slate-800">Current Progress</h2>
                                                <span className="text-purple-600 text-sm font-bold bg-purple-50 px-3 py-1 rounded-full border border-purple-100">68%</span>
                                            </div>
                                            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: "68%" }}
                                                    transition={{ duration: 1, delay: 0.2 }}
                                                    className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full"
                                                ></motion.div>
                                            </div>
                                            <p className="text-sm text-slate-500 mt-4">Module: <span className="font-semibold text-slate-700">Enterprise Orchestration Basics</span></p>
                                        </motion.div>

                                        {/* Recommended Quiz Widget */}
                                        <motion.div
                                            whileHover={{ y: -2 }}
                                            className="w-full bg-white rounded-3xl p-6 md:p-8 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 flex items-center justify-between"
                                        >
                                            <div>
                                                <h2 className="text-lg font-bold text-slate-800 mb-1">Recommended Quiz</h2>
                                                <p className="text-sm text-slate-500">Test your knowledge on n8n Webhook integrations.</p>
                                            </div>
                                            <button className="px-5 py-2.5 bg-slate-800 text-white text-sm font-semibold rounded-full shadow-md hover:bg-black transition-colors shrink-0 outline-none">
                                                Start Quiz
                                            </button>
                                        </motion.div>
                                    </div>

                                    {/* Bottom Charts Row */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {[1, 2].map((i) => (
                                            <motion.div
                                                key={i}
                                                whileHover={{ y: -2 }}
                                                className="w-full aspect-[4/3] bg-white rounded-3xl p-6 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col"
                                            >
                                                <h3 className="text-sm font-bold text-slate-800 mb-4">{i === 1 ? 'Activity Flow' : 'Knowledge Retention'}</h3>
                                                {/* Placeholder for charts */}
                                                <div className="flex-1 w-full bg-slate-50 rounded-xl border border-slate-100 flex items-end justify-center p-4 gap-2">
                                                    {[40, 70, 45, 90, 65, 80].map((h, j) => (
                                                        <motion.div
                                                            key={j}
                                                            initial={{ height: 0 }}
                                                            animate={{ height: `${h}%` }}
                                                            transition={{ duration: 0.8, delay: 0.2 + (j * 0.1) }}
                                                            style={{ opacity: i === 1 ? 1 : 0.5 }}
                                                            className={`flex-1 rounded-t-md ${i === 1 ? 'bg-purple-200 group-hover:bg-purple-300' : 'bg-blue-200'}`}
                                                        ></motion.div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            ) : activeNav === 'explore' ? (
                                <ExploreContent key="explore" />
                            ) : activeNav === 'learn' ? (
                                <LearnContent key="learn" />
                            ) : activeNav === 'quiz' ? (
                                <QuizContent key="quiz" />
                            ) : activeNav === 'active-quiz' ? (
                                <ActiveQuiz key="active-quiz" />
                            ) : activeNav === 'history' ? (
                                <HistoryContent key="history" />
                            ) : activeNav === 'analytics' ? (
                                <AnalyticsProgressContent key="analytics" />
                            ) : (
                                <motion.div
                                    key="placeholder"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
                                    className="flex flex-col items-center justify-center h-96 w-full opacity-60"
                                >
                                    <h2 className="text-2xl font-bold tracking-tight text-slate-300">Section Development</h2>
                                    <p className="text-slate-400">Content for {activeNav} is coming soon.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right Column (Saved Notes Area) - Independent scrolling */}
                {activeNav !== 'active-quiz' && activeNav !== 'history' && (
                    <div className="w-full xl:w-[420px] shrink-0 xl:border-l border-slate-200/60 bg-transparent h-full p-8 flex flex-col justify-start">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="w-full h-full xl:flex-1 bg-white rounded-[2rem] p-6 lg:p-8 border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col relative overflow-hidden"
                        >
                            {/* Inner nested border style matching wireframe sketch logic */}
                            <div className="absolute inset-3 border border-slate-100/80 rounded-[1.5rem] pointer-events-none"></div>

                            <div className="flex items-center justify-between mb-8 relative z-10 shrink-0">
                                <h3 className="font-bold text-slate-800 text-lg tracking-tight">Saved Notes</h3>
                                <button className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shadow-sm">
                                    +
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto flex flex-col gap-4 relative z-10 pr-3 pb-6 slim-scrollbar">
                                {[1, 2, 3, 4, 5].map((note) => (
                                    <div key={note} className="w-full shrink-0 p-5 rounded-2xl bg-white border border-slate-100 hover:border-purple-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-all cursor-pointer group">
                                        <h4 className="font-semibold text-slate-700 text-sm mb-1 group-hover:text-purple-700 transition-colors">Python Execution Nodes</h4>
                                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">Make sure to securely sandbox the n8n python exec nodes to prevent escaping the context...</p>
                                        <span className="text-[10px] uppercase font-bold text-slate-300 mt-3 inline-block">Oct 24, 2026</span>
                                    </div>
                                ))}

                                {/* Placeholder for empty space down below */}
                                <div className="shrink-0 min-h-[120px] flex items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl">
                                    <span className="text-sm font-medium text-slate-300">Drag items here</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </div>

            <style jsx>{`
                .slim-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .slim-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .slim-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #cbd5e1;
                    border-radius: 10px;
                }
            `}</style>
        </motion.div>
    );
}
