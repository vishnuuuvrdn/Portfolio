import "./App.css";
import Layout from "./Layout";
import ResumeViewer from "./components/Resume";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

function AnimatedRoutes() {
  const location = useLocation();
  const wrapperRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, wrapperRef);

    return () => context.revert();
  }, [location.pathname]);

  return (
    <div ref={wrapperRef}>
      <Routes location={location}>
        <Route path="/" element={<Layout />} />
        <Route path="/Resume" element={<ResumeViewer />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
