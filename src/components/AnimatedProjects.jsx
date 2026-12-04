import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedProjects({ children }) {
    const ref = useRef(null);

    useLayoutEffect(() => {
        const context = gsap.context(() => {
            const projects = gsap.utils.toArray(".project");

            gsap.fromTo(
                projects,
                {
                    opacity: 0,
                    y: 50,
                    rotateX: 7,
                },
                {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: ref.current,
                        start: "top 82%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }, ref);

        return () => context.revert();
    }, []);

    return <div ref={ref}>{children}</div>;
}
