import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import MobileDock from "./components/MobileDock";
import Work from "./pages/Work";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./styles/Layout.css";
import usePageAnimations from "./hooks/usePageAnimations";

const pages = {
    work: Work,
    about: About,
    contact: Contact,
};

export default function Layout() {
    const [view, setView] = useState("work");
    const Page = pages[view];

    usePageAnimations(view);

    const pick = (id) => {
        if (!pages[id]) return;

        setView(id);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [view]);

    return (
        <div className="shell">
            <Sidebar view={view} onPick={pick} />

            <main>
                <Page go={pick} />
            </main>

            <MobileDock view={view} onPick={pick} />
        </div>
    );
}
