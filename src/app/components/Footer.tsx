"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "./Logo";
import { FooterStaggerAnimation } from "./FooterStaggerAnimation";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
    const footerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".footer-anim", {
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 95%",
                },
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            });
        }, footerRef);
        return () => ctx.revert();
    }, []);

    return (
        <footer ref={footerRef} className="bg-background/80 py-16 border-b-[6px] border-b-[#00CF34] relative backdrop-blur-md overflow-hidden">
            <FooterStaggerAnimation />
            <div className="max-w-[1600px] mx-auto px-8 lg:px-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-x border-border">

                <div className="flex flex-col gap-6 footer-anim">
                    <div className="flex items-center gap-3 border border-border p-2 bg-card w-max">
                        <Logo className="w-6 h-6 rounded-none" />
                        <span className="font-bold text-lg tracking-tight pr-2">FlexLab</span>
                    </div>

                    <div className="text-sm font-mono text-muted-foreground tracking-wide leading-relaxed">
                        <p>HQ: San Francisco, CA</p>
                        <p className="mt-1 text-foreground/40">&copy; {new Date().getFullYear()} FlexLab Engineering.</p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 md:gap-8 footer-anim">
                    {[
                        { name: "LinkedIn", url: "https://www.linkedin.com/company/flexlab-ai-automation-agency/" },
                        { name: "Facebook", url: "https://www.facebook.com/flexlab.io" },
                        { name: "Instagram", url: "https://www.instagram.com/flexlab.io/" },
                        { name: "Twitter", url: "https://x.com/info_flexlab" }
                    ].map((link, i) => (
                        <Link key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm font-medium hover:text-[#00CF34] transition-colors group">
                            {link.name}
                            <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-[#00CF34] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                    ))}
                </div>

            </div>
        </footer>
    );
}
