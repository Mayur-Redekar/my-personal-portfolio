import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Sparkles,
  Orbit,
  MousePointer2,
  Code2,
  Cloud,
  Workflow,
} from "lucide-react";
import Scene3D from "../components/Scene3D";
import SearchCommand from "../components/SearchCommand";
import { profile } from "../data/profile";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="home-view">
      <header className="home-topline">
        <span className="availability">
          <i /> AVAILABLE FOR OPPORTUNITIES
        </span>
        <span className="topline-right">
          <Orbit size={15} /> DIGITAL CREATOR / DEVELOPER
        </span>
      </header>

      <section className="home-hero">
        <div className="hero-copy">
          <div className="experience-pill">
            <Sparkles size={13} /> MERN STACK DEVELOPER <span>·</span> DEVOPS
            ENTHUSIAST
          </div>
          <h1>
            Building digital
            <br />
            <span>experiences</span>
            <br />
            with purpose<span className="period">.</span>
          </h1>
          <p className="hero-intro">
            Hey, I'm <b>{profile.name}</b>. I turn ideas into useful web
            experiences with clean code, thoughtful design and a curiosity for
            what's next.
          </p>
          <div className="hero-cta">
            <button onClick={() => navigate("/projects")}>
              Explore selected work <ArrowUpRight size={17} />
            </button>
            <button className="quiet-cta" onClick={() => navigate("/about")}>
              A little about me <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract animated 3D artwork">
          <div className="art-halo" />
          <Scene3D />
          <div className="floating-note note-top">
            <span>01</span> CREATIVE DEVELOPMENT
          </div>
          <div className="floating-note note-bottom">
            <span className="live-dot" /> BUILT WITH CURIOSITY
          </div>
          <div className="art-crosshair">✳</div>
        </div>
      </section>

      <section className="home-pillars" aria-label="Areas of interest">
        <article className="home-pillar">
          <span>
            <Code2 size={19} />
          </span>
          <div>
            <b>Full-stack development</b>
            <small>Building useful web applications</small>
          </div>
        </article>
        <article className="home-pillar">
          <span>
            <Cloud size={19} />
          </span>
          <div>
            <b>Cloud technologies</b>
            <small>Learning AWS and cloud foundations</small>
          </div>
        </article>
        <article className="home-pillar">
          <span>
            <Workflow size={19} />
          </span>
          <div>
            <b>DevOps practices</b>
            <small>Exploring automation and CI/CD</small>
          </div>
        </article>
      </section>

      <section className="ask-section">
        <div className="ask-heading">
          <span className="ask-icon">
            <Sparkles size={17} />
          </span>
          <div>
            <b>Explore my portfolio</b>
            <small>
              Search projects, skills, technologies and my learning journey.
            </small>
          </div>
        </div>
        <SearchCommand />
      </section>

      <footer className="home-foot">
        <span>
          <MousePointer2 size={14} /> TRY A PROMPT TO EXPLORE
        </span>
        <span>
          EXPLORE THE PORTFOLIO <span className="scroll-line" />
        </span>
      </footer>
    </main>
  );
}
