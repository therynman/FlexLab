"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { caseStudies } from "../data/caseStudies";

gsap.registerPlugin(ScrollTrigger);

export function ValidatedOutcomes() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".outcome-row", {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                opacity: 0,
                y: 20,
                stagger: 0.15,
                duration: 1,
                ease: "power2.out"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="outcomes" className="py-0 border-b border-border bg-[#0F2A10] text-[#f4f4f5] relative overflow-hidden">
            {/* Dynamic Backgrounds & Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,207,52,0.15),transparent_60%)] z-0 pointer-events-none" />

            {/* Local grid overlay for dark section to replace the global one which is hidden by opaque bg */}
            <div className="absolute inset-0 tech-grid opacity-50 z-0 pointer-events-none mix-blend-overlay" />

            <div className="max-w-[1600px] mx-auto border-x border-[#1a401c] relative z-10">

                {/* Header Block */}
                <div className="p-8 lg:p-16 border-b border-[#1a401c] relative z-10">
                    <div className="inline-flex items-center gap-2 mb-8 border border-[#1a401c] px-3 py-1 bg-[#0a1f0b]">
                        <span className="text-xs font-mono font-medium tracking-wide text-[#00CF34] uppercase">Proven Impact</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-2 leading-[1.05]">
                        We Focus On <br />
                        <span className="text-[#00CF34]">Outcomes.</span>
                    </h2>
                </div>

                {/* Outcomes Table/Grid Layout */}
                <div className="grid grid-cols-1 divide-y divide-[#1a401c] relative z-10">

                    {/* Table Header (Hidden on Mobile) */}
                    <div className="hidden lg:grid grid-cols-12 gap-6 p-8 lg:px-16 lg:py-8 bg-[#0a1f0b] font-mono text-xs font-medium uppercase tracking-wide text-[#8ba88d]">
                        <div className="col-span-3">Partner</div>
                        <div className="col-span-3">The Problem</div>
                        <div className="col-span-3">The Solution</div>
                        <div className="col-span-3 text-[#00CF34]">The Result</div>
                    </div>

                    {caseStudies.map((item, index) => (
                        <Link
                            key={index}
                            href={`/case-study/${item.slug}`}
                            className="outcome-row group p-8 lg:px-16 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 hover:bg-[#123615] transition-colors items-start"
                        >

                            <div className="lg:col-span-3">
                                <div className="lg:hidden text-xs font-mono font-medium uppercase tracking-wide text-[#8ba88d] mb-2">Partner</div>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-xl font-bold tracking-tight group-hover:text-[#00CF34] transition-colors">{item.company}</h3>
                                    <ArrowUpRight className="w-4 h-4 text-[#8ba88d] group-hover:text-[#00CF34] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                                </div>
                                <span className="inline-block border border-[#1a401c] px-2 py-1 text-[10px] font-mono mt-2 uppercase text-[#8ba88d] bg-[#0a1f0b]">
                                    {item.type}
                                </span>
                            </div>

                            <div className="lg:col-span-3">
                                <div className="lg:hidden text-xs font-mono font-medium uppercase tracking-wide text-[#8ba88d] mb-2">The Problem</div>
                                <p className="text-base text-[#d1e0d3] font-medium leading-relaxed">{item.problem}</p>
                            </div>

                            <div className="lg:col-span-3">
                                <div className="lg:hidden text-xs font-mono font-medium uppercase tracking-wide text-[#8ba88d] mb-2">The Solution</div>
                                <p className="text-base text-[#d1e0d3] font-medium leading-relaxed">{item.solution}</p>
                            </div>

                            <div className="lg:col-span-3 border lg:border-none border-[#00CF34]/30 p-4 lg:p-0 bg-[#00CF34]/5 lg:bg-transparent">
                                <div className="lg:hidden text-xs font-mono font-medium uppercase tracking-wide text-[#00CF34] mb-2">The Result</div>
                                <p className="text-lg font-bold tracking-tight text-[#00CF34] leading-snug">{item.result}</p>
                            </div>

                        </Link>
                    ))}

                </div>
            </div>
        </section>
    );
}

