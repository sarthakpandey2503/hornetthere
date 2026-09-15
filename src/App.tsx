import { Route, Routes } from "react-router-dom";
import { Terminal } from "./components/Terminal";
import { About } from "./pages/About";
import { Achievements } from "./pages/Achievements";
import { Contact } from "./pages/Contact";
import { Experience } from "./pages/Experience";
import { Projects } from "./pages/Projects";
import { NotFound } from "./pages/NotFound";
import { Skills } from "./pages/Skills";

export default function App() {
  return (
    <div className="app-root">
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <Routes>
        <Route path="/" element={<Terminal />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
