import React, { Suspense } from 'react';
import Spline from '@splinetool/react-spline';
import splineUrl from '../spline/Nexbot Robot Concept.splinecode?url';
import { BackgroundBeams } from './ui/background-beams';

export default function SplineModel3D() {
    return (
        <div className="w-full h-full absolute inset-0 flex items-center justify-center bg-transparent">
            {/* The white ambient glow goes at the absolute back */}
            <div className="absolute inset-0 bg-white/60 rounded-full blur-[120px] -z-20 pointer-events-none"></div>

            <Suspense fallback={<div className="text-black animate-pulse font-medium">Loading 3D Environment...</div>}>
                <Spline scene={splineUrl} className="w-full h-full object-cover z-0" />
            </Suspense>

            {/* The Spline canvas has an opaque background baked in, so we must render beams ON TOP.
                We use mix-blend-overlay so they integrate into the scene 
                without painting a solid box over the black robot. */}
            <div className="absolute inset-0 z-10 pointer-events-none mix-blend-overlay">
                <BackgroundBeams />
            </div>
        </div>
    );
}
