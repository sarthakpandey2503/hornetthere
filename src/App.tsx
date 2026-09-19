import { Route, Routes, useLocation } from "react-router-dom";
import { AmbientBackground } from "./components/AmbientBackground";
import { Terminal } from "./components/Terminal";
import { About } from "./pages/About";
import { Achievements } from "./pages/Achievements";
import { Contact } from "./pages/Contact";
import { Experience } from "./pages/Experience";
import { Projects } from "./pages/Projects";
import { NotFound } from "./pages/NotFound";
import { Skills } from "./pages/Skills";

function HomeWordmark() {
  return (
    <div className="home-wrap home-wrap--mark">
      <p className="wordmark">hornetthere</p>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/" || pathname === "";
  const terminalMode = isHome ? "full" : "side";

  return (
    <div className={`app-root ${isHome ? "app-root--home" : "app-root--page"}`}>
      <AmbientBackground />
      <div className="scanlines" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div className={isHome ? "layout-home" : "layout-split"}>
        <main className="page-main">
          <Routes>
            <Route path="/" element={<HomeWordmark />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Terminal mode={terminalMode} />
      </div>
    </div>
  );
}
