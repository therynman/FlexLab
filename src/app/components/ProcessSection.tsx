"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";
import anime from "animejs";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".sprint-row", {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                x: -30,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out"
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const steps = [
        {
            id: "01",
            phase: "Diagnostic Mapping",
            title: "Your $10K Initial Engagement",
            desc: "Audit current infrastructure to identify bottlenecks and revenue leaks.",
            deliverable: "Architecture Blueprint + Vulnerability Report"
        },
        {
            id: "02",
            phase: "Security-First Deployment",
            title: "Executing the Architecture",
            desc: "Rigorous automated testing and smart contract audits ensure financial-grade security.",
            deliverable: "Bug-Free Pre-Launch System"
        },
        {
            id: "03",
            phase: "The Rapid Fabrication",
            title: "Proprietary Sprints",
            desc: "Automated testing to detect issues early. Deploy updates in days, not months.",
            deliverable: "Live Production Deployment"
        },
        {
            id: "04",
            phase: "Revenue Extraction",
            title: "Driving ROI",
            desc: "Monitor performance to ensure the system drives the promised ROI.",
            deliverable: "Continuous Performance Maximization"
        }
    ];

    return (
        <section ref={containerRef} id="process" className="py-0 border-b border-border bg-background/50 relative overflow-hidden backdrop-blur-sm">
            {/* Dynamic Backgrounds & Grid */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00CF34] rounded-full blur-[150px] opacity-10 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border max-w-[1600px] mx-auto border-x border-border relative z-10">

                {/* Left Col: Header */}
                <div className="p-8 lg:p-16 lg:col-span-4 flex flex-col justify-start">
                    <div className="inline-flex items-center gap-2 mb-8 border border-border px-3 py-1 w-max bg-background/50 backdrop-blur-sm">
                        <span className="text-xs font-mono font-medium tracking-wide text-foreground uppercase">Proprietary Process</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight mb-8 leading-[1.05]">
                        US-Led <br /><span className="text-muted-foreground">Engineering.</span>
                    </h2>
                    <p className="text-base text-muted-foreground leading-relaxed font-medium">
                        Complex AI and Web3 architecture takes time. We utilize 60-to-90-day phased rollouts, starting with a highly tangible <strong>$10,000 Audit.</strong>
                    </p>
                </div>

                {/* Right Col: Timeline/Sprints */}
                <div className="lg:col-span-8 grid grid-cols-1 divide-y divide-border relative">
                    {steps.map((step, index) => (
                        <div key={index} className="sprint-row p-8 lg:px-16 lg:py-12 hover:bg-muted/10 transition-colors group grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

                            <div className="md:col-span-2 flex items-center gap-4">
                                <span className="text-3xl font-mono text-muted-foreground/40 font-bold tracking-tight group-hover:text-[#00CF34] transition-colors">{step.id}</span>
                                <MoveRight className="w-5 h-5 text-muted-foreground md:hidden" />
                            </div>

                            <div className="md:col-span-5">
                                <h3 className="text-xs font-mono font-medium text-[#00CF34] uppercase tracking-wide mb-2">{step.phase}</h3>
                                <h4 className="text-xl font-bold tracking-tight mb-3">{step.title}</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed font-medium">{step.desc}</p>
                            </div>

                            <div className="md:col-span-5 border border-border p-5 h-full flex flex-col justify-center bg-background/30 backdrop-blur-sm">
                                <p className="text-[10px] font-mono font-medium uppercase tracking-wide text-muted-foreground mb-1.5">Deliverable</p>
                                <p className="text-sm font-bold tracking-tight leading-snug">{step.deliverable}</p>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
