import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import Timeline from "./pages/Timeline";
import FocusAreas from "./pages/FocusAreas";
import Certifications from "./pages/Certifications";
import ExploringTechnologies from "./pages/ExploringTechnologies";
import Experience from "./pages/Experience";
import Admin from "./pages/Admin";

function NotFound() {
  return (
    <div className="content-view">
      <div className="page-kicker">404 / NOT FOUND</div>
      <h1 className="content-title">
        Lost in <span>the pixels.</span>
      </h1>
      <p className="content-lead">
        Try navigating to projects, focus areas, skills, about or contact.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/focus-areas" element={<FocusAreas />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route
          path="/exploring-technologies"
          element={<ExploringTechnologies />}
        />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
