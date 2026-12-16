import { GitBranch, GraduationCap, Cloud, Code2 } from "lucide-react";
const items = [
  [
    "NOW",
    "Building & learning",
    "Working on full-stack projects while deepening my knowledge of Linux, cloud and DevOps.",
    Code2,
  ],
  [
    "NEXT",
    "Cloud & automation",
    "Growing practical skills in Docker, CI/CD, AWS and infrastructure automation.",
    Cloud,
  ],
  [
    "ALWAYS",
    "Learn by doing",
    "Experimenting, documenting what I learn and turning concepts into hands-on projects.",
    GraduationCap,
  ],
];
export default function Timeline() {
  return (
    <div className="content-view">
      <div className="page-kicker">THE JOURNEY / TIMELINE</div>
      <h1 className="content-title">
        Always in <span>progress.</span>
      </h1>
      <p className="content-lead">
        A snapshot of what I'm building, learning and exploring.
      </p>
      <div className="timeline-list">
        {items.map(([n, t, d, I]) => (
          <div className="timeline-item" key={n}>
            <div className="timeline-marker">
              <I size={17} />
            </div>
            <div className="timeline-content">
              <span>{n}</span>
              <h2>{t}</h2>
              <p>{d}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
