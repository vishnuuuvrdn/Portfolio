import { useState } from "react";
import Sidebar from "./components/Sidebar";
import MobileDock from "./components/MobileDock";
import Work from "./pages/Work";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./styles/Layout.css";

const pages = { work: Work, about: About, contact: Contact };

export default function Layout() {
    const [view, setView] = useState("work");
    const pick = (id) => { setView(id); window.scrollTo({ top: 0 }); };
    const Page = pages[view];

    return (
        <div className="shell">
            <Sidebar view={view} onPick={pick}/>
            <main>
                <Page go={pick} />
            </main>
            <MobileDock view={view} onPick={pick} />
        </div>
    );
}