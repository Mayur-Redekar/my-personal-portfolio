import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Code2 } from "lucide-react";
import api from "../lib/api";
import { starterProjects } from "../data/profile";
export default function Projects() {
  const [projects, setProjects] = useState(starterProjects);
  useEffect(() => {
    api
      .get("/projects")
      .then((r) => {
        if (r.data?.length) setProjects(r.data);
      })
      .catch(() => {});
  }, []);
  return (
    <div className="page inner-page">
      <p className="eyebrow">SELECTED WORK</p>
      <h1 className="page-title">
        Projects with <span>purpose.</span>
      </h1>
      <p className="page-lead">
        A selection of things I've worked on, learned from, and brought to life.
      </p>
      <div className="project-grid all-projects">
        {projects.map((p, i) => (
          <Link
            to={`/projects/${p.slug}`}
            className="project-card"
            key={p.slug}
          >
            <div className={`project-art art-${(i % 3) + 1}`}>
              <span>0{i + 1}</span>
              <Code2 size={54} />
              <b>{p.title}</b>
            </div>
            <div className="project-info">
              <div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
              <ArrowUpRight />
            </div>
            <div className="tag-row">
              {p.stack?.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
