import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function TextReveal({ children, className = "" }) {
    const ref = useRef(null);

    useLayoutEffect(() => {
        const context = gsap.context(() => {
            gsap.fromTo(
                ".text-reveal-line",
                {
                    yPercent: 110,
                    opacity: 0,
                },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: "power4.out",
                }
            );
        }, ref);

        return () => context.revert();
    }, []);

    return (
        <span ref={ref} className={`text-reveal ${className}`}>
            <span className="text-reveal-line">{children}</span>
        </span>
    );
}
