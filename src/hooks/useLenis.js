import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function useLenis() {
    const lenisRef = useRef(null);
    const [lenis, setLenis] = useState(null);

    useEffect(() => {
        const instance = new Lenis({
            duration: 1.15,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            touchMultiplier: 1.1,
            autoRaf: true,
            anchors: true,
            respectReducedMotion: true,
        });

        lenisRef.current = instance;
        setLenis(instance);

        return () => {
            instance.destroy();
            lenisRef.current = null;
            setLenis(null);
        };
    }, []);

    return lenis;
}
