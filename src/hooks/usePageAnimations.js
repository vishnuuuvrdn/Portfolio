import { useLayoutEffect } from "react";
import gsap from "gsap";

export default function usePageAnimations(view) {
    useLayoutEffect(() => {
        const context = gsap.context(() => {
            const cards = gsap.utils.toArray(".page-content.card");

            gsap.fromTo(
                cards,
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.45,
                    stagger: 0.08,
                    ease: "power3.out",
                    clearProps: "transform",
                }
            );
        });

        return () => context.revert();
    }, [view]);
}
