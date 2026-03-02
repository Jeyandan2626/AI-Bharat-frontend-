import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Home from './Home';
import Features from './Features';
import About from './About';
import SplineModel3D from '../components/SplineModel3D';

export default function Landing() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full font-sans overflow-x-hidden relative bg-transparent text-black"
        >
            <div className="fixed inset-0 z-0 pointer-events-none bg-[#fafafa]">
                <div className="absolute inset-0 z-0 pointer-events-auto">
                    <SplineModel3D />
                </div>
            </div>
            <div className="relative z-10 w-full flex-col flex pointer-events-none">
                <Navbar />
                <main className="w-full flex-col flex">
                    <Home />
                    <Features />
                    <About />
                </main>
            </div>
        </motion.div>
    );
}
