"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function FinalCTASection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".cta-anim", {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="contact" className="py-0 border-b border-border bg-background/50 relative overflow-hidden backdrop-blur-sm">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent z-0 pointer-events-none" />

            <div className="max-w-[1600px] mx-auto border-x border-border relative z-10 flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-border">

                {/* Visual Terminal Block */}
                <div className="cta-anim w-full lg:w-1/2 p-8 lg:px-16 lg:py-20 bg-[#111] text-[#f4f4f5] flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-8 right-8 text-[10px] font-mono font-medium text-[#00CF34] border border-[#00CF34]/30 px-2 py-1 bg-[#00CF34]/10 uppercase tracking-widest">
                        SECURE.CON.1
                    </div>

                    <h2 className="text-4xl md:text-6xl lg:text-[5rem] font-bold tracking-tight leading-[1.0] mb-8">
                        Start The <br />
                        <span className="text-[#00CF34]">Build.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-[#a1a1aa] font-medium leading-relaxed max-w-md">
                        You are one system away from scaling. Let's engineer it.
                    </p>
                </div>

                {/* Action Block */}
                <div className="cta-anim w-full lg:w-1/2 p-8 lg:px-16 lg:py-20 bg-background flex flex-col justify-center items-start">
                    <div className="w-12 h-12 border border-border flex items-center justify-center mb-10 bg-card">
                        <div className="w-3 h-3 bg-[#00CF34]" />
                    </div>

                    <p className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-lg mb-10">
                        Spend 30 minutes mapping out exactly how custom AI and Web3 automation can drop your burn rate and accelerate your roadmap.
                    </p>

                    <button className="px-10 py-5 bg-foreground text-background font-bold tracking-wide hover:bg-[#00CF34] hover:text-black transition-colors rounded-none flex items-center gap-4 w-full md:w-auto justify-center group border border-foreground text-base">
                        Book Strategy Call
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>

            </div>
        </section>
    );
}
