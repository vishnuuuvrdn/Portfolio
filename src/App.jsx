import "./App.css";
import Layout from "./Layout";
import ResumeViewer from "./components/Resume";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/Resume" element={<ResumeViewer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;