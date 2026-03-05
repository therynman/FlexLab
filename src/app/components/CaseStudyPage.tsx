"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import type { CaseStudy } from "../data/caseStudies";

gsap.registerPlugin(ScrollTrigger);

export function CaseStudyPage({ study }: { study: CaseStudy }) {
    const pageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-anim", {
                opacity: 0,
                y: 40,
                stagger: 0.12,
                duration: 1,
                ease: "power3.out",
            });
            gsap.from(".section-anim", {
                scrollTrigger: { trigger: ".section-anim", start: "top 85%", toggleActions: "play none none none" },
                opacity: 0,
                y: 30,
                stagger: 0.1,
                duration: 0.9,
                ease: "power2.out",
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <main ref={pageRef} className="min-h-screen bg-background relative selection:bg-[#00CF34]/30">
            <div className="fixed inset-0 tech-grid opacity-60 pointer-events-none z-0" />
            <Navbar />

            <div className="relative z-10 pt-20">

                {/* ── Hero Header ─────────────────────────────────────── */}
                <section className="border-b border-border bg-background/70 backdrop-blur-sm">
                    <div className="max-w-[1600px] mx-auto border-x border-border px-8 lg:px-16 py-16 lg:py-24">

                        {/* Back link */}
                        <div className="hero-anim mb-10">
                            <Link
                                href="/#outcomes"
                                className="inline-flex items-center gap-2 text-sm font-mono font-medium uppercase tracking-widest text-muted-foreground hover:text-[#00CF34] transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Proven Impact
                            </Link>
                        </div>

                        {/* Type badge */}
                        <div className="hero-anim inline-flex items-center gap-2 mb-8 border border-border px-3 py-1 bg-card">
                            <span className="text-xs font-mono font-medium tracking-wide text-[#00CF34] uppercase">
                                {study.type} · Case Study
                            </span>
                        </div>

                        {/* Company name */}
                        <h1 className="hero-anim text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.02] mb-6">
                            {study.company}
                        </h1>

                        {/* Tagline */}
                        <p className="hero-anim text-xl md:text-2xl text-muted-foreground font-medium max-w-3xl leading-relaxed mb-12">
                            {study.tagline}
                        </p>

                        {/* Quick stats bar */}
                        <div className="hero-anim grid grid-cols-2 md:grid-cols-3 gap-0 border border-border">
                            <div className="px-6 py-5 border-r border-border">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">Timeline</div>
                                <div className="text-lg font-bold">{study.timeline}</div>
                            </div>
                            <div className="px-6 py-5 md:border-r border-border">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">Team Size</div>
                                <div className="text-lg font-bold">{study.teamSize}</div>
                            </div>
                            <div className="px-6 py-5 col-span-2 md:col-span-1 border-t md:border-t-0 border-border">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">Result</div>
                                <div className="text-lg font-bold text-[#00CF34]">{study.result}</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Overview ────────────────────────────────────────── */}
                <section className="border-b border-border">
                    <div className="max-w-[1600px] mx-auto border-x border-border px-8 lg:px-16 py-16 lg:py-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                            <div className="lg:col-span-3 section-anim">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground pt-1">Overview</div>
                            </div>
                            <div className="lg:col-span-9 section-anim">
                                <p className="text-xl md:text-2xl font-medium leading-relaxed text-foreground/90">
                                    {study.overview}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Challenge ───────────────────────────────────────── */}
                <section className="border-b border-border bg-card/30">
                    <div className="max-w-[1600px] mx-auto border-x border-border px-8 lg:px-16 py-16 lg:py-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                            <div className="lg:col-span-3 section-anim">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground pt-1">The Challenge</div>
                            </div>
                            <div className="lg:col-span-9">
                                <h2 className="section-anim text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-tight">
                                    {study.challenge.title}
                                </h2>
                                <p className="section-anim text-base md:text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
                                    {study.challenge.description}
                                </p>
                                <ul className="section-anim space-y-4">
                                    {study.challenge.painPoints.map((point, i) => (
                                        <li key={i} className="flex items-start gap-4 border-l-2 border-red-500/40 pl-4 py-1">
                                            <span className="text-base text-foreground/80 leading-relaxed">{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Approach ────────────────────────────────────────── */}
                <section className="border-b border-border">
                    <div className="max-w-[1600px] mx-auto border-x border-border px-8 lg:px-16 py-16 lg:py-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                            <div className="lg:col-span-3 section-anim">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground pt-1">The Approach</div>
                            </div>
                            <div className="lg:col-span-9">
                                <h2 className="section-anim text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-tight">
                                    {study.approach.title}
                                </h2>
                                <p className="section-anim text-base md:text-lg text-muted-foreground leading-relaxed mb-12 max-w-2xl">
                                    {study.approach.description}
                                </p>
                                <div className="section-anim grid grid-cols-1 md:grid-cols-2 gap-0 border border-border divide-y md:divide-y-0 md:divide-x divide-border">
                                    {study.approach.steps.map((step, i) => (
                                        <div key={i} className="p-6 lg:p-8 border-b border-border last:border-b-0 md:[&:nth-child(n+3)]:border-t md:border-b-0">
                                            <div className="text-xs font-mono text-[#00CF34] uppercase tracking-widest mb-3">
                                                Step {String(i + 1).padStart(2, "0")}
                                            </div>
                                            <h3 className="text-base font-bold tracking-tight mb-2">{step.label}</h3>
                                            <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Impact Metrics ──────────────────────────────────── */}
                <section className="border-b border-border bg-[#0F2A10] text-[#f4f4f5] relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,207,52,0.15),transparent_60%)] z-0 pointer-events-none" />
                    <div className="absolute inset-0 tech-grid opacity-50 z-0 pointer-events-none mix-blend-overlay" />
                    <div className="max-w-[1600px] mx-auto border-x border-[#1a401c] px-8 lg:px-16 py-16 lg:py-24 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                            <div className="lg:col-span-3 section-anim">
                                <div className="text-xs font-mono uppercase tracking-widest text-[#8ba88d] pt-1">Impact</div>
                            </div>
                            <div className="lg:col-span-9">
                                <h2 className="section-anim text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-tight text-[#f4f4f5]">
                                    {study.impact.title}
                                </h2>
                                <p className="section-anim text-base md:text-lg text-[#8ba88d] leading-relaxed mb-12 max-w-2xl">
                                    {study.impact.description}
                                </p>
                                <div className="section-anim grid grid-cols-2 md:grid-cols-4 gap-0 border border-[#1a401c] divide-x divide-y divide-[#1a401c]">
                                    {study.impact.metrics.map((metric, i) => (
                                        <div key={i} className="p-6 lg:p-8">
                                            <div className="text-3xl md:text-4xl font-bold text-[#00CF34] mb-1 tracking-tight">
                                                {metric.value}
                                            </div>
                                            <div className="text-xs font-mono text-[#8ba88d] uppercase tracking-widest leading-snug">
                                                {metric.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Tech Stack ──────────────────────────────────────── */}
                <section className="border-b border-border bg-card/30">
                    <div className="max-w-[1600px] mx-auto border-x border-border px-8 lg:px-16 py-16 lg:py-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                            <div className="lg:col-span-3 section-anim">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground pt-1">Tech Stack</div>
                            </div>
                            <div className="lg:col-span-9 section-anim">
                                <div className="flex flex-wrap gap-3">
                                    {study.techStack.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="border border-border px-4 py-2 text-sm font-mono font-medium hover:border-[#00CF34] hover:text-[#00CF34] transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── CTA ─────────────────────────────────────────────── */}
                <section className="border-b border-border">
                    <div className="max-w-[1600px] mx-auto border-x border-border px-8 lg:px-16 py-16 lg:py-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                            <div className="section-anim">
                                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">What&apos;s Next</div>
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.05] max-w-xl">
                                    Ready to Build <br />
                                    <span className="text-[#00CF34]">Something Like This?</span>
                                </h2>
                            </div>
                            <div className="section-anim flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/#outcomes"
                                    className="inline-flex items-center gap-2 border border-border px-8 py-4 text-sm font-bold tracking-widest uppercase hover:border-foreground transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    More Case Studies
                                </Link>
                                <Link
                                    href="/#contact"
                                    className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 text-sm font-bold tracking-widest uppercase hover:bg-[#00CF34] hover:text-black transition-colors"
                                >
                                    Initialize Build
                                    <ArrowUpRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
            <Footer />
        </main>
    );
}
