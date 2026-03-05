"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { HeroSphereAnimation } from "./HeroSphereAnimation";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(".hero-line", {
                scaleX: 0,
                transformOrigin: "left",
                duration: 0.8,
                ease: "power3.inOut"
            })
                .from(".hero-content", {
                    y: 30,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                    stagger: 0.15
                }, "-=0.2")
                .from(".hero-visual", {
                    opacity: 0,
                    y: 20,
                    duration: 1,
                    ease: "power2.out"
                }, "-=0.6");

        }, containerRef);

        // anime.js logic removed as it is now in HeroSphereAnimation component

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative pt-20 overflow-hidden h-screen min-h-[700px] flex flex-col border-b border-border">

            {/* Dynamic Backgrounds & Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,207,52,0.15),transparent_50%)] z-0 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,207,52,0.05),transparent_50%)] z-0 pointer-events-none" />

            <div className="max-w-[1600px] w-full mx-auto border-x border-border flex-grow flex flex-col lg:flex-row relative z-10">

                {/* Left Content Area */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 pb-12 pt-10">
                    <div className="hero-content inline-flex items-center gap-3 px-0 mb-8 w-max">
                        <div className="w-2.5 h-2.5 bg-[#00CF34] rounded-none animate-pulse" />
                        <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Digital Infrastructure</span>
                    </div>

                    <h1 className="hero-content text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight mb-8 leading-[1.05]">
                        We Engineer <br />
                        <span className="text-[#00CF34]">Leverage.</span>
                    </h1>

                    <p className="hero-content text-lg lg:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
                        Most agencies sell "hours." FlexLab sells velocity. We deploy elite Blockchain, AI, and Full-Stack environments to remove operational drag.
                    </p>

                    <div className="hero-content flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                        <button className="w-full sm:w-auto px-8 py-4 bg-foreground text-background font-semibold hover:bg-[#00CF34] hover:text-black transition-colors rounded-none flex items-center justify-center gap-3 group border border-foreground">
                            Book Strategy Call
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Right Visual Placeholder Area */}
                <div className="w-full lg:w-1/2 lg:border-l border-border relative h-full hidden lg:block hero-visual">
                    <div className="absolute inset-8 border border-border bg-muted/20 tech-grid-faded flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-border w-full hero-line" />
                        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-border h-full hero-line" />

                        <div className="absolute top-6 left-6 text-xs font-mono text-muted-foreground bg-background p-1 border border-border">SYS.VISUAL.01</div>
                        <div className="absolute bottom-6 right-6 text-xs font-mono text-muted-foreground bg-background p-1 border border-border flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#00CF34] inline-block" /> LIVE
                        </div>

                        {/* Hero Sphere Animation */}
                        <HeroSphereAnimation />
                    </div>
                </div>

            </div>

            {/* Trust Bar inside 100vh */}
            <div className="hero-content w-full border-t border-border pt-8 pb-6 relative z-20 mt-auto bg-background/30 backdrop-blur-md">
                <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
                        <div className="py-2 flex items-center justify-between md:pr-12">
                            <span className="text-sm font-medium text-muted-foreground">Saved Eng. Costs</span>
                            <span className="text-2xl font-bold">$5M+</span>
                        </div>
                        <div className="py-2 flex items-center justify-between md:px-12">
                            <span className="text-sm font-medium text-muted-foreground">Active Partners</span>
                            <span className="text-2xl font-bold">14</span>
                        </div>
                        <div className="py-2 flex items-center justify-between md:pl-12">
                            <span className="text-sm font-medium text-[#00CF34]">Avg. Revenue Lift</span>
                            <span className="text-2xl font-bold text-[#00CF34]">38%</span>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}
