"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ServerCrash, Cpu, Activity } from "lucide-react";
import anime from "animejs";

gsap.registerPlugin(ScrollTrigger);

export function AgitationSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".agitation-block", {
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
        <section ref={containerRef} id="agitation" className="py-0 border-b border-border relative overflow-hidden">
            {/* Dynamic Backgrounds & Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,207,52,0.08),transparent_60%)] z-0 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border max-w-[1600px] mx-auto border-x border-border relative z-10">

                {/* Left: Headline Area */}
                <div className="p-8 lg:px-16 lg:py-12 agitation-block flex flex-col justify-start lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] self-start z-10">
                    <div className="inline-flex items-center gap-2 mb-8 border border-border px-3 py-1 w-max bg-background">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-none animate-pulse" />
                        <span className="text-xs font-mono font-medium tracking-wide uppercase text-muted-foreground">Threat Detected</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-8">
                        Operational Drag <br /><span className="text-muted-foreground">Kills Runway.</span>
                    </h2>

                    <div className="w-full h-[1px] bg-border my-6" />

                    <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed max-w-xl">
                        Founders don't fail because they lack vision. They fail because their infrastructure can't handle the scale.
                    </p>
                </div>

                {/* Right: Sharp Grid of Pain Points */}
                <div className="grid grid-cols-1 divide-y divide-border relative">
                    {[
                        {
                            icon: <Activity className="w-5 h-5 text-foreground" />,
                            title: "Manual Data Workflows",
                            desc: "Engineering teams bogged down by brute-force tasks.",
                            stat: "Losing Time"
                        },
                        {
                            icon: <ServerCrash className="w-5 h-5 text-foreground" />,
                            title: "Fragmented Stacks",
                            desc: "Patching together mismatched tools leads to brittle architecture.",
                            stat: "Burning Capital"
                        },
                        {
                            icon: <Cpu className="w-5 h-5 text-[#00CF34]" />,
                            title: "The Missing Link",
                            desc: "You need startup speed with enterprise rigor.",
                            stat: "Scale Blocked"
                        }
                    ].map((item, i) => (
                        <div key={i} className="p-8 lg:px-16 lg:py-12 agitation-block hover:bg-muted/50 transition-colors group flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div className="flex flex-col">
                                <div className="w-10 h-10 border border-border bg-background flex items-center justify-center mb-5 group-hover:border-[#00CF34] transition-colors">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl lg:text-2xl font-bold tracking-tight mb-2">{item.title}</h3>
                                <p className="text-base text-muted-foreground max-w-sm leading-relaxed">{item.desc}</p>
                            </div>
                            <div className="flex-shrink-0 text-left md:text-right">
                                <div className="inline-block border border-border px-3 py-1 bg-background">
                                    <span className="text-xs font-mono font-medium uppercase tracking-wide text-red-500">{item.stat}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
