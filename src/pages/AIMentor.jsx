import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft, Settings, MessageSquare, Menu, Send,
    MoreHorizontal, Paperclip, Languages, Code2,
    HelpCircle, Pin, FileAudio, Bookmark, X, BookOpen, PanelLeftClose, PanelRightClose,
    Camera, HandMetal
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SignLanguageCamera from '../components/SignLanguageCamera';

export default function AIMentor() {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
    const [isExplanationOpen, setIsExplanationOpen] = useState(window.innerWidth >= 1024);
    const [isOptionsOpen, setIsOptionsOpen] = useState(false);

    // AI Chat State
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Explanation Panel State
    const [activeExplanation, setActiveExplanation] = useState(null);
    const [isExplanationLoading, setIsExplanationLoading] = useState(false);

    // Sign Language State
    const [isSignLanguageMode, setIsSignLanguageMode] = useState(false);

    // Audio State
    const [playingAudioId, setPlayingAudioId] = useState(null);
    const audioRef = React.useRef(new Audio());

    // Resizable Panels State
    const [sidebarWidth, setSidebarWidth] = useState(288); // 18rem = 288px
    const [explanationWidth, setExplanationWidth] = useState(400);
    const [isDraggingSidebar, setIsDraggingSidebar] = useState(false);
    const [isDraggingExplanation, setIsDraggingExplanation] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDraggingSidebar) {
                let newWidth = e.clientX;
                if (newWidth < 240) newWidth = 240;
                if (newWidth > 600) newWidth = 600;
                setSidebarWidth(newWidth);
            } else if (isDraggingExplanation) {
                let newWidth = window.innerWidth - e.clientX;
                if (newWidth < 300) newWidth = 300;
                if (newWidth > 800) newWidth = 800;
                setExplanationWidth(newWidth);
            }
        };

        const handleMouseUp = () => {
            setIsDraggingSidebar(false);
            setIsDraggingExplanation(false);
        };

        if (isDraggingSidebar || isDraggingExplanation) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
            document.body.style.userSelect = 'none';
            document.body.style.cursor = 'col-resize';
        } else {
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
        };
    }, [isDraggingSidebar, isDraggingExplanation]);

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMsg = { id: Date.now().toString(), role: 'user', content: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:5050/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg.content, history: messages })
            });

            if (!response.ok) throw new Error('API Request Failed');

            const data = await response.json();

            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                role: 'mentor',
                content: data.reply
            }]);
        } catch (error) {
            console.error("Chat error:", error);
            setMessages(prev => [...prev, {
                id: Date.now().toString(),
                role: 'mentor',
                content: "Sorry, I am having trouble connecting to the CPIS brain right now. Please check the backend."
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handlePlayAudio = async (text, messageId) => {
        try {
            if (playingAudioId === messageId && !audioRef.current.paused) {
                audioRef.current.pause();
                setPlayingAudioId(null);
                return;
            }

            setPlayingAudioId(messageId);
            const response = await fetch('http://localhost:5050/api/ai/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });

            if (!response.ok) throw new Error('TTS Failed');

            // Safari requires audio streams to be explicitly decoded sometimes
            const arrayBuffer = await response.arrayBuffer();
            const blob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
            const url = URL.createObjectURL(blob);

            audioRef.current.src = url;

            // Handle play promise to catch autoplay restrictions
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.error("Autoplay prevented by browser:", error);
                    setPlayingAudioId(null);
                });
            }

            audioRef.current.onended = () => {
                setPlayingAudioId(null);
                URL.revokeObjectURL(url);
            };
        } catch (error) {
            console.error("Audio error:", error);
            setPlayingAudioId(null);
        }
    };

    const handleGesture = (gesture) => {
        // Map common MediaPipe categories to useful text
        const map = {
            'Thumb_Up': 'Yes! 👍',
            'Thumb_Down': 'No! 👎',
            'Open_Palm': 'Stop! ✋',
            'Closed_Fist': 'Ready ✊',
            'Victory': 'Peace ✌️',
            'ILoveYou': 'I love you 🤟',
            'Letter_A': 'A',
            'Letter_B': 'B',
            'Letter_C': 'C',
            'Letter_D': 'D',
            'Letter_E': 'E',
            'Letter_F': 'F',
            'Letter_G': 'G',
            'Letter_H': 'H',
            'Letter_I': 'I',
            'Letter_L': 'L',
            'Letter_O': 'O',
            'Letter_P': 'P',
            'Letter_Q': 'Q',
            'Letter_R': 'R',
            'Letter_S': 'S',
            'Letter_U': 'U',
            'Letter_V': 'V',
            'Letter_W': 'W',
            'Letter_X': 'X',
            'Letter_Y': 'Y',
            'Number_3': '3',
            'Number_5': '5',
            'Number_6': '6',
            'Number_7': '7',
            'Number_8': '8',
            'Action_Space': 'SPACE',
            'Action_Backspace': 'BACKSPACE'
        };
        const textToAppend = map[gesture] || gesture;

        setInputValue(prev => {
            if (textToAppend === 'BACKSPACE') {
                return prev ? prev.slice(0, -1) : '';
            }
            if (textToAppend === 'SPACE') {
                // don't append multiple spaces
                return prev && prev[prev.length - 1] !== ' ' ? `${prev} ` : prev;
            }
            if (!prev) return textToAppend;
            if (textToAppend.length === 1 && prev.length > 0 && prev[prev.length - 1] !== ' ') {
                return `${prev}${textToAppend}`;
            }
            return `${prev} ${textToAppend}`;
        });
    };

    const handleAction = async (actionType, content) => {
        setIsExplanationOpen(true);
        setIsExplanationLoading(true);
        setActiveExplanation({ type: actionType, sourceText: content, result: '' });

        let prompt = '';
        if (actionType === 'translate') {
            prompt = `Translate the following text into Tamil, Telugu, and Hindi. Present it clearly:\n\n${content}`;
        } else if (actionType === 'explain') {
            prompt = `Explain the following code or concept in extremely simple, beginner-friendly terms with analogies:\n\n${content}`;
        } else if (actionType === 'asl') {
            // Instant local render for ASL simulated spelling
            setIsExplanationLoading(false);
            setActiveExplanation({ type: actionType, sourceText: content, result: content });
            return;
        }

        try {
            const response = await fetch('http://localhost:5050/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: prompt, history: [] }) // One-off request
            });

            if (!response.ok) throw new Error('Action Failed');
            const data = await response.json();
            setActiveExplanation({ type: actionType, sourceText: content, result: data.reply });
        } catch {
            setActiveExplanation({ type: actionType, sourceText: content, result: "Failed to load response." });
        } finally {
            setIsExplanationLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="h-screen w-full bg-[#fafafa] text-slate-800 font-sans flex overflow-hidden selection:bg-purple-200 fixed inset-0"
        >
            {/* Sliding Panel (Sidebar) */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
                        />
                        <motion.div
                            initial={window.innerWidth < 1024 ? { x: '-100%' } : { width: 0, opacity: 0 }}
                            animate={window.innerWidth < 1024 ? { x: 0 } : { width: sidebarWidth, opacity: 1 }}
                            exit={window.innerWidth < 1024 ? { x: '-100%' } : { width: 0, opacity: 0 }}
                            transition={{ duration: isDraggingSidebar ? 0 : 0.4, ease: "easeInOut" }}
                            className="absolute lg:relative h-full bg-white border-r border-slate-200/60 shadow-[4px_0_24px_rgba(0,0,0,0.02)] flex flex-col z-50 shrink-0 overflow-hidden"
                        >
                            <div style={{ width: window.innerWidth < 1024 ? 288 : sidebarWidth }} className="h-full flex flex-col shrink-0">
                                <div className="p-4 flex items-center justify-between border-b border-slate-100 shrink-0">
                                    <button
                                        onClick={() => navigate('/dashboard')}
                                        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-semibold transition-colors shrink-0"
                                    >
                                        <ArrowLeft className="w-4 h-4" /> <span className="truncate">Dashboard</span>
                                    </button>
                                    <button
                                        onClick={() => setIsSidebarOpen(false)}
                                        className="p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-800 rounded-lg transition-colors shrink-0"
                                    >
                                        <PanelLeftClose className="w-4 h-4 hidden lg:block" />
                                        <X className="w-4 h-4 lg:hidden" />
                                    </button>
                                </div>

                                <div className="p-4 flex-1 overflow-y-auto slim-scrollbar">
                                    <button className="w-full flex items-center justify-center gap-2 py-3 bg-purple-50 text-purple-700 font-semibold rounded-xl hover:bg-purple-100 transition-colors border border-purple-100 mb-6">
                                        <MessageSquare className="w-4 h-4" /> New Chat
                                    </button>

                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Today</h3>
                                            <div className="flex flex-col gap-1">
                                                {[1, 2].map(i => (
                                                    <button key={i} className="text-left px-3 py-2 text-sm text-slate-600 font-medium hover:bg-slate-50 rounded-lg truncate transition-colors">
                                                        React lifecycle explanation...
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">Previous 7 Days</h3>
                                            <div className="flex flex-col gap-1">
                                                {[1, 2, 3].map(i => (
                                                    <button key={i} className="text-left px-3 py-2 text-sm text-slate-600 font-medium hover:bg-slate-50 rounded-lg truncate transition-colors">
                                                        PostgreSQL inner joins vs...
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 border-t border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors">
                                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                                        <span className="text-xs font-bold text-slate-600">J</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">Jee</p>
                                        <p className="text-xs text-slate-400 font-medium">Settings</p>
                                    </div>
                                    <Settings className="w-4 h-4 text-slate-400 ml-auto" />
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Main Wrapper */}
            <div className="flex-1 flex flex-col md:flex-row h-full relative z-10 w-full overflow-hidden bg-transparent">

                {/* Premium Resizer Handle for Sidebar */}
                {isSidebarOpen && (
                    <div
                        onMouseDown={() => setIsDraggingSidebar(true)}
                        className="hidden lg:flex w-2 relative cursor-col-resize z-40 shrink-0 group items-center justify-center -ml-1 mr-1"
                    >
                        <div className="absolute inset-y-0 -left-2 -right-2 bg-transparent"></div>
                        <div className={`w-1 h-8 rounded-full transition-all duration-300 delay-75 ${isDraggingSidebar ? 'bg-purple-500 scale-y-[1.5]' : 'bg-slate-200 group-hover:bg-purple-400 group-hover:scale-y-[1.5] group-hover:shadow-[0_0_12px_rgba(168,85,247,0.4)]'}`}></div>
                    </div>
                )}

                {/* Center Column: LLM Chat Area */}
                <div className="flex-1 flex flex-col h-full bg-white relative">

                    {/* Header bar */}
                    <header className="h-16 px-4 md:px-6 flex items-center justify-between border-b border-slate-100 shrink-0">
                        <div className="flex items-center gap-3">
                            {!isSidebarOpen && (
                                <button
                                    onClick={() => setIsSidebarOpen(true)}
                                    className="p-2 -ml-2 text-slate-400 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors"
                                >
                                    <Menu className="w-5 h-5" />
                                </button>
                            )}
                            <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
                                AI Mentor
                                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-purple-100 text-purple-600">v2.0</span>
                            </h2>
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Explanation toggle for Desktop */}
                            {!isExplanationOpen && (
                                <button
                                    onClick={() => setIsExplanationOpen(true)}
                                    className="hidden lg:flex p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors group relative"
                                >
                                    <BookOpen className="w-5 h-5" />
                                    <span className="absolute -bottom-8 right-0 px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">Open Explanation</span>
                                </button>
                            )}

                            <div className="relative">
                                <button
                                    onClick={() => setIsOptionsOpen(!isOptionsOpen)}
                                    className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors"
                                >
                                    <MoreHorizontal className="w-5 h-5" />
                                </button>

                                {/* Flyout Options Menu based on sketch */}
                                <AnimatePresence>
                                    {isOptionsOpen && (
                                        <>
                                            <div
                                                className="fixed inset-0 z-40"
                                                onClick={() => setIsOptionsOpen(false)}
                                            ></div>
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.1)] border border-slate-100 py-2 z-50 flex flex-col"
                                            >
                                                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors w-full text-left">
                                                    <Languages className="w-4 h-4 text-slate-400" /> Translate Language
                                                </button>
                                                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors w-full text-left">
                                                    <Code2 className="w-4 h-4 text-slate-400" /> Programming Language
                                                </button>
                                                <button
                                                    onClick={() => navigate('/dashboard', { state: { activeQuiz: true } })}
                                                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors w-full text-left"
                                                >
                                                    <HelpCircle className="w-4 h-4 text-slate-400" /> Quiz on conversation
                                                </button>
                                                <div className="h-px bg-slate-100 my-1 mx-4"></div>
                                                <button className="flex items-center gap-3 px-4 py-2.5 hover:bg-purple-50 hover:text-purple-700 text-sm font-medium text-slate-700 transition-colors w-full text-left">
                                                    <Pin className="w-4 h-4 text-purple-400" /> Pin conversation
                                                </button>
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </header>

                    {/* Chat History Area */}
                    <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 slim-scrollbar flex flex-col gap-6">

                        {messages.length === 0 ? (
                            /* Intro Message */
                            <div className="flex flex-col items-center justify-center h-full text-center px-4 mix-blend-multiply opacity-60">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-100 to-blue-50 flex items-center justify-center mb-6 shadow-sm border border-slate-200">
                                    <SparklesIcon className="w-8 h-8 text-purple-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-2">How can I help you today?</h3>
                                <p className="text-sm font-medium text-slate-500 max-w-sm">Ask any doubt, request a code refactor, or get explanations for complex architectural patterns.</p>
                            </div>
                        ) : (
                            messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start max-w-3xl'}`}
                                >
                                    {msg.role === 'mentor' && (
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-100 to-blue-50 border border-slate-200 flex items-center justify-center shrink-0 mt-1">
                                            <SparklesIcon className="w-4 h-4 text-purple-600" />
                                        </div>
                                    )}

                                    <div className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                        <div className={`px-5 py-3.5 rounded-2xl md:text-[15px] leading-relaxed relative group ${msg.role === 'user'
                                            ? 'bg-purple-600 text-white rounded-tr-sm shadow-md'
                                            : 'bg-slate-50 border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                                            }`}>
                                            <p className="whitespace-pre-wrap">{msg.content}</p>

                                            {/* Action Buttons for Mentor Messages */}
                                            {msg.role === 'mentor' && (
                                                <div className="absolute -right-12 top-0 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all focus-within:opacity-100 px-2 py-1">
                                                    <button
                                                        onClick={() => handlePlayAudio(msg.content, msg.id)}
                                                        className="p-1.5 text-slate-400 hover:text-purple-600 bg-white border border-slate-200 rounded-lg shadow-sm transition-all flex items-center justify-center hover:scale-105"
                                                        title="Read Aloud"
                                                    >
                                                        <FileAudio className={`w-3.5 h-3.5 ${playingAudioId === msg.id ? 'text-purple-600 animate-pulse' : ''}`} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleAction('translate', msg.content)}
                                                        className="p-1.5 text-slate-400 hover:text-blue-600 bg-white border border-slate-200 rounded-lg shadow-sm transition-all flex items-center justify-center hover:scale-105"
                                                        title="Translate"
                                                    >
                                                        <Languages className="w-3.5 h-3.5" />
                                                    </button>

                                                    <button
                                                        onClick={() => handleAction('explain', msg.content)}
                                                        className="p-1.5 text-slate-400 hover:text-emerald-600 bg-white border border-slate-200 rounded-lg shadow-sm transition-all flex items-center justify-center hover:scale-105"
                                                        title="Explain Concept"
                                                    >
                                                        <BookOpen className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction('asl', msg.content)}
                                                        className="p-1.5 text-slate-400 hover:text-indigo-600 bg-white border border-slate-200 rounded-lg shadow-sm transition-all flex items-center justify-center hover:scale-105"
                                                        title="Learn Sign Language"
                                                    >
                                                        <HandMetal className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}

                        {isLoading && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 justify-start max-w-3xl">
                                <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 mt-1">
                                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                                </div>
                                <div className="px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 md:p-6 bg-white shrink-0 border-t border-slate-100 relative">
                        {isSignLanguageMode && (
                            <div className="fixed bottom-28 right-8 w-[400px] h-[300px] shadow-[0_10px_40px_rgba(0,0,0,0.2)] z-50 rounded-2xl border border-slate-200 lg:right-[calc(33.333%+2rem)] xl:right-[400px]">
                                <SignLanguageCamera
                                    onGestureDetect={handleGesture}
                                    onClose={() => setIsSignLanguageMode(false)}
                                />
                            </div>
                        )}

                        <div className="max-w-4xl mx-auto relative flex items-end bg-slate-50 border border-slate-200 rounded-3xl p-2 shadow-sm focus-within:ring-2 focus-within:ring-purple-500/20 focus-within:border-purple-300 transition-all">
                            <button className="p-3 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors shrink-0">
                                <Paperclip className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setIsSignLanguageMode(!isSignLanguageMode)}
                                className={`p-3 rounded-full transition-colors shrink-0 ${isSignLanguageMode ? 'text-purple-600 bg-purple-100' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-200'}`}
                                title="Toggle Sign Language Camera"
                            >
                                <Camera className="w-5 h-5" />
                            </button>
                            <textarea
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Start typing... (Shift+Enter for new line)"
                                className="flex-1 max-h-48 min-h-[44px] bg-transparent resize-none outline-none py-3 px-2 text-slate-700 font-medium placeholder:text-slate-400 slim-scrollbar"
                                rows="1"
                                disabled={isLoading}
                            ></textarea>
                            <button
                                onClick={handleSendMessage}
                                disabled={isLoading || !inputValue.trim()}
                                className="p-3 bg-purple-600 text-white rounded-full shadow-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shrink-0 mx-1 mb-0.5"
                            >
                                <Send className="w-4 h-4 flex-shrink-0" />
                            </button>
                        </div>
                        <p className="text-center text-[10px] font-medium text-slate-400 mt-3">AI Mentor can make mistakes. Consider verifying important information.</p>
                    </div>

                </div>

                {/* Premium Resizer Handle for Explanation column */}
                {isExplanationOpen && (
                    <div
                        onMouseDown={() => setIsDraggingExplanation(true)}
                        className="hidden lg:flex w-2 relative cursor-col-resize z-40 shrink-0 group items-center justify-center -mr-1 ml-1"
                    >
                        <div className="absolute inset-y-0 -left-2 -right-2 bg-transparent"></div>
                        <div className={`w-1 h-8 rounded-full transition-all duration-300 delay-75 ${isDraggingExplanation ? 'bg-purple-500 scale-y-[1.5]' : 'bg-slate-200 group-hover:bg-purple-400 group-hover:scale-y-[1.5] group-hover:shadow-[0_0_12px_rgba(168,85,247,0.4)]'}`}></div>
                    </div>
                )}

                <AnimatePresence>
                    {isExplanationOpen && (
                        <motion.div
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: explanationWidth, opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            transition={{ duration: isDraggingExplanation ? 0 : 0.4, ease: "easeInOut" }}
                            className="hidden lg:flex relative h-full shrink-0 overflow-hidden border-l border-slate-200/60 bg-[#fdfdfd]"
                        >
                            <div
                                style={{ width: explanationWidth }}
                                className="flex flex-col h-full shadow-[-4px_0_24px_rgba(0,0,0,0.01)] shrink-0"
                            >
                                <header className="h-16 px-6 flex items-center justify-between border-b border-slate-100 shrink-0">
                                    <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
                                        <BookOpen className="w-4 h-4 text-purple-500 shrink-0" />
                                        <span className="truncate">Explanation Window</span>
                                    </h3>
                                    <div className="flex items-center gap-1 shrink-0">
                                        {/* Audio / Save in notes options from sketch */}
                                        <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors group relative">
                                            <FileAudio className="w-4 h-4" />
                                            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">Generate Audio</span>
                                        </button>
                                        <button className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors group relative">
                                            <Bookmark className="w-4 h-4" />
                                            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">Save to Notes</span>
                                        </button>
                                        <button
                                            onClick={() => setIsExplanationOpen(false)}
                                            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors ml-1"
                                        >
                                            <PanelRightClose className="w-4 h-4" />
                                        </button>
                                    </div>
                                </header>

                                <div className="flex-1 p-6 overflow-y-auto slim-scrollbar">
                                    {isExplanationLoading ? (
                                        <div className="w-full h-full border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center py-20 gap-4 bg-slate-50/50">
                                            <div className="w-10 h-10 border-4 border-slate-100 border-t-purple-500 rounded-full animate-spin"></div>
                                            <p className="text-sm font-medium text-slate-500 text-center">
                                                {activeExplanation?.type === 'translate' ? 'Translating to regional languages...' : 'Generating beginner explanation...'}
                                            </p>
                                        </div>
                                    ) : activeExplanation ? (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex flex-col gap-5 h-full"
                                        >
                                            <div className="flex items-center gap-2 mb-2">
                                                {activeExplanation.type === 'translate' ?
                                                    <Languages className="w-5 h-5 text-blue-500" /> :
                                                    <BookOpen className="w-5 h-5 text-emerald-500" />
                                                }
                                                <h4 className="font-semibold text-slate-800 capitalize">
                                                    {activeExplanation.type} Result
                                                </h4>
                                            </div>

                                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-[14px] text-slate-700 whitespace-pre-wrap leading-relaxed shadow-sm">
                                                {activeExplanation.result}
                                            </div>

                                            <div className="mt-auto pt-6 border-t border-slate-100">
                                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Original Context</p>
                                                <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                                                    <p className="text-xs text-slate-500 line-clamp-4 italic">"{activeExplanation.sourceText}"</p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <div className="w-full h-full border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-slate-50/50">
                                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-4">
                                                <BookOpen className="w-6 h-6 text-slate-300" />
                                            </div>
                                            <h3 className="text-sm font-bold text-slate-700 mb-2">Contextual Learning</h3>
                                            <p className="text-xs text-slate-500 leading-relaxed max-w-[200px] mx-auto">
                                                Hover over any Mentor response and click <Languages className="w-3 h-3 inline mx-1" /> Translate or <BookOpen className="w-3 h-3 inline mx-1" /> Explain to break it down here.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>

            <style jsx>{`
                .slim-scrollbar::-webkit-scrollbar { width: 4px; }
                .slim-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .slim-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 10px; }
            `}</style>
        </motion.div>
    );
}

function SparklesIcon(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        </svg>
    )
}
