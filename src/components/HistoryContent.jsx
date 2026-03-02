import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Activity, MessageSquare, StickyNote, ArrowRight, Clock } from 'lucide-react';

const mockRecentDoings = [
    { id: 1, title: 'Completed React Hooks Quiz', time: '2 hours ago', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 2, title: 'Reviewed Sorting Algorithms', time: 'Yesterday', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 3, title: 'Started System Design Course', time: 'Oct 24', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 4, title: 'Failed Python Data Types Quiz', time: 'Oct 23', icon: Activity, color: 'text-rose-500', bg: 'bg-rose-50' },
    { id: 5, title: 'Earned "Fast Learner" Badge', time: 'Oct 20', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-50' },
];

const mockSavedChats = [
    { id: 1, title: 'Explaining OAuth 2.0 Flow', date: 'Oct 26', messages: 14 },
    { id: 2, title: 'Debugging Infinite Loop in useEffect', date: 'Oct 25', messages: 6 },
    { id: 3, title: 'SQL vs NoSQL Database Choices', date: 'Oct 22', messages: 22 },
    { id: 4, title: 'Understanding Docker Containers', date: 'Oct 18', messages: 9 },
    { id: 5, title: 'Setting up Nginx Reverse Proxy', date: 'Oct 15', messages: 11 },
];

const mockSavedNotes = [
    { id: 1, title: 'Python Execution Nodes', preview: 'Make sure to securely sandbox the n8n python exec nodes to prevent escaping the context...', date: 'Oct 24, 2026' },
    { id: 2, title: 'Git Stash Commands', preview: 'git stash push -m "message" to save current changes. git stash pop to apply them later.', date: 'Oct 21, 2026' },
    { id: 3, title: 'Flexbox Centering Trick', preview: 'display: flex; align-items: center; justify-content: center; on the parent container works every time.', date: 'Oct 19, 2026' },
    { id: 4, title: 'JWT Token Structure', preview: 'Header (alg, typ) . Payload (claims) . Signature (hashed with secret). Do not store sensitive info in payload.', date: 'Oct 12, 2026' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function HistoryContent() {
    return (
        <div className="flex-1 h-full overflow-y-auto px-4 md:px-8 pb-12 slim-scrollbar min-h-0 relative bg-[#fcfcfc] z-50">
            {/* Background Decorators */}
            <div className="absolute top-[-10%] left-[20%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[120px] pointer-events-none opacity-40 -z-10"></div>

            <div className="max-w-7xl mx-auto pt-8 flex flex-col gap-8 h-full relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col mb-4"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-slate-800">History</h2>
                    <p className="text-slate-500 mt-2 font-medium">Review your learning journey, past conversations, and saved insights.</p>
                </motion.div>

                {/* 3 Column Layout */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 min-h-0 pb-8"
                >
                    {/* Column 1: Recent Doings */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] p-6 lg:p-8 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-[600px] xl:h-[700px] overflow-hidden group hover:shadow-[0_12px_40px_rgb(0,0,0,0.06)] transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 mb-6 shrink-0">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                                <Activity className="w-5 h-5 text-blue-500" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800">Recent Doings</h3>
                        </div>

                        <div className="flex-1 overflow-y-auto slim-scrollbar pr-2 flex flex-col gap-4 relative">
                            {mockRecentDoings.map((item, index) => (
                                <div key={item.id} className="relative pl-6 pb-6 last:pb-0">
                                    {/* Timeline line */}
                                    {index !== mockRecentDoings.length - 1 && (
                                        <div className="absolute left-[11px] top-6 bottom-[-8px] w-px bg-slate-200"></div>
                                    )}
                                    {/* Timeline dot */}
                                    <div className="absolute left-0 top-1.5 w-[22px] h-[22px] rounded-full bg-white border-4 border-slate-100 flex items-center justify-center z-10 shadow-sm">
                                        <div className={`w-2 h-2 rounded-full ${item.bg.replace('bg-', 'bg-').replace('-50', '-400')}`}></div>
                                    </div>

                                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer">
                                        <h4 className="text-sm font-semibold text-slate-700 leading-snug">{item.title}</h4>
                                        <div className="flex items-center gap-1 mt-2 text-slate-400">
                                            <Clock className="w-3 h-3" />
                                            <span className="text-xs font-medium">{item.time}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Column 2: Saved Chats */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] p-6 lg:p-8 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-[600px] xl:h-[700px] overflow-hidden group hover:shadow-[0_12px_40px_rgb(0,0,0,0.06)] transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 mb-6 shrink-0">
                            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center">
                                <MessageSquare className="w-5 h-5 text-purple-500" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800">Saved Chats</h3>
                        </div>

                        <div className="flex-1 overflow-y-auto slim-scrollbar pr-2 flex flex-col gap-4">
                            {mockSavedChats.map((chat) => (
                                <div key={chat.id} className="bg-white border border-slate-100 rounded-2xl p-5 hover:border-purple-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-all cursor-pointer group/item">
                                    <div className="flex items-start justify-between gap-4">
                                        <h4 className="font-semibold text-slate-700 text-sm group-hover/item:text-purple-700 transition-colors leading-snug">{chat.title}</h4>
                                        <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center shrink-0 group-hover/item:bg-purple-50 transition-colors">
                                            <ArrowRight className="w-3 h-3 text-slate-400 group-hover/item:text-purple-500 transition-colors" />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 mt-4 text-xs font-medium text-slate-400">
                                        <span className="bg-slate-100 px-2 py-1 rounded-md">{chat.messages} messages</span>
                                        <span>{chat.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Column 3: Saved Notes */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] p-6 lg:p-8 flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-[600px] xl:h-[700px] overflow-hidden group hover:shadow-[0_12px_40px_rgb(0,0,0,0.06)] transition-all duration-300"
                    >
                        <div className="flex items-center justify-between mb-6 shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                                    <StickyNote className="w-5 h-5 text-amber-500" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800">Saved Notes</h3>
                            </div>
                            <button className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shadow-sm">
                                +
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto slim-scrollbar pr-2 flex flex-col gap-4">
                            {mockSavedNotes.map((note) => (
                                <div key={note.id} className="w-full shrink-0 p-5 rounded-2xl bg-white border border-slate-100 hover:border-amber-200 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-all cursor-pointer group/note">
                                    <h4 className="font-semibold text-slate-700 text-sm mb-2 group-hover/note:text-amber-600 transition-colors leading-snug">{note.title}</h4>
                                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 bg-slate-50/50 p-3 rounded-xl border border-slate-50">{note.preview}</p>
                                    <span className="text-[10px] uppercase font-bold text-slate-300 mt-4 inline-block tracking-wider">{note.date}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </div>
    );
}
