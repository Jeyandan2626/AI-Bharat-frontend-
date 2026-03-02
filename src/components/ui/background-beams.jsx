import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({ className }) => {
    return (
        <div
            className={cn(
                "absolute inset-0 z-0 flex h-full w-full overflow-hidden pointer-events-none",
                className
            )}
        >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

            {/* Reliable CSS / Framer Motion Beams - Viscous Liquid Styling */}
            {/* Reliable CSS / Framer Motion Beams - Viscous Liquid Styling */}
            <motion.div
                initial={{ y: "-100vh" }}
                animate={{ y: "150vh" }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 0 }}
                className="absolute top-0 left-[15%] w-[16px] h-[400px] bg-gradient-to-b from-transparent via-slate-900 to-transparent blur-[3px] opacity-60 rounded-full"
            />
            <motion.div
                initial={{ y: "-100vh" }}
                animate={{ y: "150vh" }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 2 }}
                className="absolute top-0 left-[35%] w-[32px] h-[600px] bg-gradient-to-b from-transparent via-white to-transparent blur-[4px] opacity-100 shadow-[0_0_40px_white] rounded-full"
            />
            <motion.div
                initial={{ y: "-100vh" }}
                animate={{ y: "150vh" }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear", delay: 1 }}
                className="absolute top-0 left-[60%] w-[24px] h-[300px] bg-gradient-to-b from-transparent via-black to-transparent blur-[3px] opacity-70 rounded-full"
            />
            <motion.div
                initial={{ y: "-100vh" }}
                animate={{ y: "150vh" }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 3 }}
                className="absolute top-0 left-[85%] w-[20px] h-[450px] bg-gradient-to-b from-transparent via-white to-transparent blur-[3px] opacity-90 shadow-[0_0_30px_white] rounded-full"
            />
            <motion.div
                initial={{ y: "-100vh" }}
                animate={{ y: "150vh" }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 0.5 }}
                className="absolute top-0 left-[48%] w-[40px] h-[700px] bg-gradient-to-b from-transparent via-black to-transparent blur-[6px] opacity-80 rounded-full"
            />
            <motion.div
                initial={{ y: "-100vh" }}
                animate={{ y: "150vh" }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "linear", delay: 1.5 }}
                className="absolute top-0 left-[75%] w-[28px] h-[550px] bg-gradient-to-b from-transparent via-white to-transparent blur-[4px] opacity-100 shadow-[0_0_50px_rgba(255,255,255,0.9)] rounded-full"
            />
        </div>
    );
};
