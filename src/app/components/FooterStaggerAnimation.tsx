"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

export function FooterStaggerAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const staggerVisualizerEl = containerRef.current;
        if (!staggerVisualizerEl) return;
        const dotsWrapperEl = staggerVisualizerEl.querySelector('.dots-wrapper');
        if (!dotsWrapperEl) return;

        dotsWrapperEl.innerHTML = ''; // Clear strict mode duplicates

        const dotsFragment = document.createDocumentFragment();
        const grid = [20, 10];
        const cell = 55;
        const numberOfElements = grid[0] * grid[1];
        let animation: any;

        for (let i = 0; i < numberOfElements; i++) {
            const dotEl = document.createElement('div');
            dotEl.className = 'dot';
            dotEl.style.position = 'relative';
            dotEl.style.width = '14px';
            dotEl.style.height = '14px';
            dotEl.style.margin = '20.5px'; // Adjust margin to compensate for larger width (55 - 14 = 41 / 2 = ~20.5)
            dotEl.style.backgroundColor = 'transparent'; // Use a transparent container for better hover

            const innerDot = document.createElement('div');
            innerDot.style.width = '4px';
            innerDot.style.height = '4px';
            innerDot.style.backgroundColor = '#00CF34';
            innerDot.style.borderRadius = '50%';
            innerDot.style.opacity = '0.3';
            innerDot.style.margin = '5px';
            innerDot.classList.add('inner-dot');

            dotEl.appendChild(innerDot);
            dotsFragment.appendChild(dotEl);
        }

        dotsWrapperEl.appendChild(dotsFragment);

        function play(indexToPlay?: number | anime.AnimeInstance) {
            if (animation && !animation.completed) return;

            let index: number;
            if (typeof indexToPlay === 'number') {
                index = indexToPlay;
            } else {
                index = anime.random(0, numberOfElements - 1);
            }

            animation = anime.timeline({
                easing: 'easeInOutQuad',
                // Only loop randomly if not triggered by hover
                complete: typeof indexToPlay === 'number' ? undefined : play
            })
                .add({
                    targets: '.stagger-visualizer .cursor',
                    keyframes: [
                        { scale: .75, duration: 120 },
                        { scale: 2.5, duration: 220 },
                        { scale: 1.5, duration: 450 },
                        { scale: 3, duration: 600 }
                    ],
                    duration: 300
                })
                .add({
                    targets: '.stagger-visualizer .inner-dot',
                    keyframes: [
                        {
                            translateX: anime.stagger('-2px', { grid: grid, from: index, axis: 'x' }),
                            translateY: anime.stagger('-2px', { grid: grid, from: index, axis: 'y' }),
                            duration: 100
                        }, {
                            translateX: anime.stagger('4px', { grid: grid, from: index, axis: 'x' }),
                            translateY: anime.stagger('4px', { grid: grid, from: index, axis: 'y' }),
                            scale: anime.stagger([2.6, 1], { grid: grid, from: index }),
                            duration: 225
                        }, {
                            translateX: 0,
                            translateY: 0,
                            scale: 1,
                            duration: 1200,
                        }
                    ],
                    delay: anime.stagger(80, { grid: grid, from: index })
                }, 30)
                .add({
                    targets: '.stagger-visualizer .cursor',
                    translateX: { value: anime.stagger(cell, { grid: grid, from: index, axis: 'x' }) },
                    translateY: { value: anime.stagger(cell, { grid: grid, from: index, axis: 'y' }) },
                    scale: 1.5,
                    easing: 'cubicBezier(.075, .05, .035, 1)',
                    duration: 800
                }, '-=1400');
        }

        const allDots = dotsWrapperEl.querySelectorAll('.dot');
        allDots.forEach((dot, idx) => {
            dot.addEventListener('mouseenter', () => {
                if (animation) animation.pause();
                animation = null; // Reset animation to allow immediate re-trigger
                play(idx);
            });
        });

        // Trigger once to start
        play();

        return () => {
            if (animation) animation.pause();
        };
    }, []);

    return (
        <div className="absolute inset-x-0 bottom-0 w-full h-[600px] flex justify-center items-end overflow-hidden mix-blend-screen opacity-40 z-0">
            <div ref={containerRef} className="stagger-visualizer relative w-[1100px] h-[550px] transform-origin-bottom scale-[0.5] md:scale-[0.8] lg:scale-100 mb-8 pointer-events-none">
                <div className="cursor absolute z-10 top-0 left-0 w-[55px] h-[55px] border border-[#00CF34] rounded-full bg-transparent" style={{ margin: '-25.5px' }} />
                <div className="dots-wrapper flex flex-wrap justify-center w-full h-full pointer-events-auto z-20" />
            </div>
        </div>
    );
}
