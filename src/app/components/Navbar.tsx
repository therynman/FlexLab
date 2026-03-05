"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Logo } from "./Logo";

export function Navbar() {
    const navRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(navRef.current, {
                y: -100,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
            gsap.from(".nav-item", {
                y: -20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                delay: 0.3
            });
        }, navRef);
        return () => ctx.revert();
    }, []);

    return (
        <nav ref={navRef} className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b-[1px] border-border">
            <div className="max-w-[1600px] mx-auto px-8 lg:px-16 border-x border-border h-full bg-background/50">
                <div className="flex justify-between items-center h-20">
                    <div className="flex-shrink-0 flex items-center gap-0 nav-item">
                        <Link href="/" className="flex items-center gap-3">
                            <Logo className="w-8 h-8 rounded-none" />
                            <span className="font-bold text-xl tracking-tight uppercase">FlexLab</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center h-full">
                        <Link href="#services" className="nav-item h-full flex items-center px-8 text-sm font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground hover:bg-muted/30 border-x border-transparent hover:border-border transition-colors">
                            Infrastructure
                        </Link>
                        <Link href="#outcomes" className="nav-item h-full flex items-center px-8 text-sm font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground hover:bg-muted/30 border-r border-transparent hover:border-border transition-colors">
                            Outcomes
                        </Link>
                        <Link href="#process" className="nav-item h-full flex items-center px-8 text-sm font-bold tracking-widest uppercase text-muted-foreground hover:text-foreground hover:bg-muted/30 border-r border-transparent hover:border-border transition-colors">
                            Sprints
                        </Link>
                    </div>

                    <div className="flex items-center gap-0 border-l border-border h-full pl-6 nav-item">
                        <ThemeToggle />
                        <Link
                            href="#contact"
                            className="hidden md:flex ml-4 bg-foreground text-background px-8 h-10 items-center justify-center text-sm font-bold tracking-widest uppercase hover:bg-[#00CF34] hover:text-black transition-colors rounded-none"
                        >
                            Initialize Build
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
