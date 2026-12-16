import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Code2,
  Eye,
  Github,
  Lightbulb,
  Wrench,
} from "lucide-react";
import api from "../lib/api";
import { starterProjects } from "../data/profile";

const caseStudySections = [
  {
    key: "learned",
    title: "What I Learned",
    subtitle: "Skills and practical knowledge gained",
    icon: BookOpen,
  },
  {
    key: "understood",
    title: "What I Understand",
    subtitle: "Concepts and decisions that became clearer",
    icon: BrainCircuit,
  },
  {
    key: "challenges",
    title: "Challenges & Changes I Faced",
    subtitle: "Problems I worked through and improvements I made",
    icon: Wrench,
  },
];

export default function ProjectDetail() {
  const { slug } = useParams();
  const fallbackProject = starterProjects.find((item) => item.slug === slug);
  const [project, setProject] = useState(fallbackProject);

  useEffect(() => {
    setProject(fallbackProject);
    api
      .get(`/projects/${slug}`)
      .then((response) => {
        const apiProject = response.data;
        if (apiProject) {
          // Keep the richer local case study even when the API only returns basic project fields.
          setProject({
            ...fallbackProject,
            ...apiProject,
            caseStudy: apiProject.caseStudy || fallbackProject?.caseStudy,
          });
        }
      })
      .catch(() => setProject(fallbackProject));
  }, [slug]);

  if (!project) {
    return (
      <div className="page inner-page">
        <h1>Project not found.</h1>
        <Link to="/projects">Back to projects</Link>
      </div>
    );
  }

  const caseStudy = project.caseStudy;

  return (
    <div className="page inner-page project-detail-page">
      <Link to="/projects" className="back-link">
        <ArrowLeft size={16} /> All projects
      </Link>
      <div className="project-detail-topbar">
        <div className="project-detail-heading">
          <p className="eyebrow">PROJECT / CASE STUDY</p>
          <h1 className="page-title">
            {project.title}
            <span>.</span>
          </h1>
        </div>
        <div
          className="project-actions project-actions-top"
          aria-label="Project links"
        >
          {project.liveUrl && project.liveUrl !== "#" ? (
            <a
              className="project-link-btn live-project-btn"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live project`}
            >
              <Eye size={17} aria-hidden="true" /> <span>Live Preview</span>{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <span
              className="project-link-btn project-link-pending"
              title="A live project URL has not been configured yet"
            >
              <Eye size={17} aria-hidden="true" /> <span>Live Preview</span>
            </span>
          )}
          {project.githubUrl && project.githubUrl !== "#" ? (
            <a
              className="project-link-btn github-project-btn"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} GitHub repository`}
            >
              <Github size={17} aria-hidden="true" /> <span>GitHub</span>{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <span
              className="project-link-btn project-link-pending github-link-pending"
              title="A GitHub repository URL has not been configured yet"
            >
              <Github size={17} aria-hidden="true" /> <span>GitHub</span>
            </span>
          )}
        </div>
      </div>
      <div className="detail-art">
        <Code2 size={90} />
        <span>{project.category}</span>
      </div>

      <section className="case-study-intro">
        <p className="case-study-label">
          <Lightbulb size={15} /> PROJECT OVERVIEW
        </p>
        <p className="page-lead">
          {caseStudy?.overview || project.description}
        </p>
        {caseStudy?.status && (
          <span className="case-study-status">{caseStudy.status}</span>
        )}
      </section>

      <section className="case-study-built">
        <h2 className="subheading">Built with</h2>
        <div className="tag-row">
          {project.stack?.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      {caseStudySections.map(({ key, title, subtitle, icon: Icon }) => {
        const items = caseStudy?.[key] || [];
        if (!items.length) return null;
        return (
          <section className="case-study-section" key={key}>
            <div className="case-study-heading">
              <span className="case-study-icon">
                <Icon size={18} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{subtitle}</p>
              </div>
            </div>
            <ul className="case-study-list">
              {items.map((item, index) => (
                <li key={`${key}-${index}`}>{item}</li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
