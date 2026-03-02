import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { MessageSquarePlus, MessageSquare, Pin, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const previousChats = [
    { id: 1, title: 'Understanding Hooks', time: '2 hours ago' },
    { id: 2, title: 'Debugging Vite Build', time: 'Yesterday' },
    { id: 3, title: 'Advanced Flexbox Patterns', time: 'Oct 24' },
    { id: 4, title: 'n8n Webhook Triggers', time: 'Oct 22' },
];

const pinnedChats = [
    { id: 101, title: 'System Architecture Specs', time: 'Pinned' },
    { id: 102, title: 'React Performance Tips', time: 'Pinned' },
    { id: 103, title: 'Project Requirements Doc', time: 'Pinned' },
];

export default function LearnContent() {
    const navigate = useNavigate();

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
                {/* Header Section */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-800 flex items-center gap-3">
                            Your AI Mentor
                            <span className="flex h-3 w-3 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
                            </span>
                        </h1>
                        <p className="text-slate-500 mt-2 font-medium">Continue your learning journey or start a new cognitive session.</p>
                    </div>

                    <button
                        onClick={() => navigate('/ai-mentor')}
                        className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white text-sm font-semibold rounded-full shadow-md hover:bg-black hover:-translate-y-0.5 transition-all duration-300 shrink-0"
                    >
                        <MessageSquarePlus className="w-4 h-4" />
                        New chat
                    </button>
                </header>

                {/* Sub-header input area */}
                <div className="relative w-full">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search your conversations..."
                        className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-300 transition-all font-medium text-sm text-slate-700 placeholder:text-slate-400"
                    />
                </div>

                {/* Main Content Grid: Previous & Pinned Chats */}
                <div className="grid md:grid-cols-2 gap-8 my-2">

                    {/* Previous Chats Column */}
                    <motion.div
                        whileHover={{ y: -2 }}
                        className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col h-[400px]"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
                                <MessageSquare className="w-4 h-4 text-slate-500" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">Previous chats</h2>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 slim-scrollbar flex flex-col gap-3">
                            {previousChats.map((chat) => (
                                <div key={chat.id} className="group p-4 rounded-xl border border-transparent hover:border-slate-200 hover:bg-slate-50 cursor-pointer transition-all flex justify-between items-center">
                                    <span className="font-semibold text-sm text-slate-700 group-hover:text-black transition-colors truncate pr-4">{chat.title}</span>
                                    <span className="text-xs font-medium text-slate-400 shrink-0">{chat.time}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Pinned Chats Column */}
                    <motion.div
                        whileHover={{ y: -2 }}
                        className="bg-white rounded-[2rem] p-6 md:p-8 border border-slate-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col h-[400px]"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center">
                                <Pin className="w-4 h-4 text-purple-600" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">Pinned chats</h2>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 slim-scrollbar flex flex-col gap-3">
                            {pinnedChats.map((chat) => (
                                <div key={chat.id} className="group p-4 rounded-xl border border-transparent hover:border-purple-100 hover:bg-purple-50/50 cursor-pointer transition-all flex justify-between items-center relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <span className="font-semibold text-sm text-slate-700 group-hover:text-purple-800 transition-colors truncate pr-4 pl-1">{chat.title}</span>
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shrink-0">
                                        <Pin className="w-3.5 h-3.5 text-purple-400 hover:text-purple-600 transition-colors" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* New Pinned Chat Placeholder */}
                        <div className="mt-4 shrink-0 flex items-center justify-center p-4 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-purple-300 hover:bg-purple-50/30 transition-all text-sm font-semibold text-slate-400 hover:text-purple-600">
                            + Pin a chat
                        </div>
                    </motion.div>

                </div>
            </motion.div>
        </div>
    );
}
