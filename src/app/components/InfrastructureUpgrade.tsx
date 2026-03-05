"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, ShieldCheck } from "lucide-react";
import anime from "animejs";

gsap.registerPlugin(ScrollTrigger);

export function InfrastructureUpgrade() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".bento-card", {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 75%",
                },
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="services" className="py-0 border-b border-border bg-background/50 relative overflow-hidden backdrop-blur-sm">
            {/* Dynamic Backgrounds & Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,207,52,0.08),transparent_50%)] z-0 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border max-w-[1600px] mx-auto border-x border-border relative z-10">

                {/* Left Col: The Pitch Header & Visual */}
                <div className="p-8 lg:p-16 flex flex-col justify-between bento-card relative h-full min-h-[500px] bg-card/50 backdrop-blur-sm">

                    <div className="relative z-10 w-full mb-12">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.05]">
                            Elite Engineering. <br /><span className="text-muted-foreground">On Demand.</span>
                        </h2>
                        <p className="text-lg md:text-xl font-medium leading-relaxed max-w-md text-foreground">
                            Hiring a senior AI or Web3 engineer costs $150K+/yr with months of onboarding. We engage instantly.
                        </p>
                    </div>

                    <div className="relative z-10 border border-border bg-background/80 backdrop-blur-sm p-8 inline-block mt-auto w-max max-w-full">
                        <p className="font-mono text-xs uppercase tracking-widest text-[#00CF34] mb-2 font-medium">Engagements Start</p>
                        <p className="text-3xl lg:text-4xl font-bold tracking-tight">$10,000</p>
                        <p className="text-sm text-muted-foreground mt-3 max-w-xs leading-relaxed">FlexLab architects custom, automated AI & Blockchain ecosystems that run 24/7 without fail.</p>
                    </div>
                </div>

                {/* Right Col: Capabilities Row */}
                <div className="grid grid-cols-1 divide-y divide-border relative">

                    {/* AI item */}
                    <div className="p-8 lg:p-16 bento-card hover:bg-muted/30 transition-colors group flex flex-col justify-between h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 border border-border bg-foreground flex items-center justify-center group-hover:bg-[#00CF34] transition-colors">
                                <BrainCircuit className="w-5 h-5 text-background" />
                            </div>
                            <h3 className="text-2xl font-bold tracking-tight">Intelligent Automation</h3>
                        </div>

                        <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-md">
                            Predictive analytics uncover hidden costs; process automation agents reduce manual labor; LLM integration handles lifecycle management.
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {["Predictive Analytics", "Process Automation", "LLM Integration", "Decision Power"].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 font-mono text-xs font-medium text-foreground">
                                    <span className="w-1 h-1 bg-[#00CF34] inline-block" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Blockchain item */}
                    <div className="p-8 lg:p-16 bento-card hover:bg-muted/30 transition-colors group flex flex-col justify-between h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 border border-border bg-foreground flex items-center justify-center group-hover:bg-[#00CF34] transition-colors">
                                <ShieldCheck className="w-5 h-5 text-background" />
                            </div>
                            <h3 className="text-2xl font-bold tracking-tight">Secure Web3 Infrastructure</h3>
                        </div>

                        <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-md">
                            Robust smart contract architecture, massive-scale audits, secure crypto payment gateways, and tokenization ecosystems.
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {["DeFi Ecosystems", "Smart Contracts", "Crypto Gateways", "NFT Marketplaces"].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 font-mono text-xs font-medium text-foreground">
                                    <span className="w-1 h-1 bg-[#00CF34] inline-block" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}
