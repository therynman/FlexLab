"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

export function HeroSphereAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sphereEl = containerRef.current;
        if (!sphereEl) return;
        const rings = Array.from(sphereEl.querySelectorAll('.sphere-ring'));
        const animations: any[] = [];

        // Intro animation
        const introAnimation = anime.timeline({
            complete: function () {
                breathAnimation.play();
            }
        }).add({
            targets: rings,
            opacity: [0, 1],
            scale: [0.5, 1],
            duration: 1500,
            delay: anime.stagger(40, { from: 'center' }),
            easing: 'easeOutExpo'
        });

        // Continuous breathing animation
        const breathAnimation = anime({
            begin: function () {
                for (let i = 0; i < rings.length; i++) {
                    animations.push(anime({
                        targets: rings[i],
                        borderColor: ['rgba(0,207,52,0.8)', 'rgba(0,207,52,0.15)'],
                        scale: [1, 1.05],
                        easing: 'easeInOutSine',
                        autoplay: false
                    }));
                }
            },
            update: function (ins) {
                animations.forEach(function (animation, i) {
                    const percent = (1 - Math.sin((i * 0.35) + (0.0022 * ins.currentTime))) / 2;
                    animation.seek(animation.duration * percent);
                });
            },
            duration: Infinity,
            autoplay: false
        });

        introAnimation.play();

        return () => {
            introAnimation.pause();
            breathAnimation.pause();
        };
    }, []);

    return (
        <div className="w-full h-full absolute inset-0 flex justify-center items-center pointer-events-none z-0">
            <div
                ref={containerRef}
                className="relative w-[260px] h-[260px] md:w-[320px] md:h-[320px] lg:w-[380px] lg:h-[380px] mix-blend-screen opacity-80"
                style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
            >
                {Array.from({ length: 40 }).map((_, i) => (
                    <div
                        key={i}
                        className="sphere-ring absolute inset-0 rounded-full border-[2px]"
                        style={{
                            borderColor: 'rgba(0,207,52,0.15)',
                            transform: `rotateY(${(i * 180) / 40}deg) rotateZ(${(i * 180) / 40}deg)`,
                            transformStyle: 'preserve-3d',
                            backfaceVisibility: 'visible'
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
