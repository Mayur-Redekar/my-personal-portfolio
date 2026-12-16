import { useEffect, useState } from "react";
import { Target, Code2, Cloud, Workflow, Terminal, Boxes } from "lucide-react";
import api from "../lib/api";
const defaults = [
  {
    title: "Full-Stack Development",
    description:
      "Building end-to-end web applications, from responsive React interfaces to Node.js APIs and MongoDB data models.",
    tags: ["MERN", "REST APIs", "Responsive UI"],
    Icon: Code2,
  },
  {
    title: "DevOps & CI/CD",
    description:
      "Learning and practising automated build, test and deployment workflows.",
    tags: ["CI/CD", "GitHub Actions", "Jenkins"],
    Icon: Workflow,
  },
  {
    title: "Cloud & AWS",
    description:
      "Developing practical knowledge of cloud infrastructure, AWS services and deployment patterns.",
    tags: ["AWS", "EC2", "S3", "VPC"],
    Icon: Cloud,
  },
  {
    title: "Linux & Systems",
    description:
      "Strengthening command-line, process, permissions and networking fundamentals.",
    tags: ["Linux", "Shell", "Networking"],
    Icon: Terminal,
  },
  {
    title: "Containers & Orchestration",
    description:
      "Exploring how applications are packaged and managed across environments.",
    tags: ["Docker", "Kubernetes"],
    Icon: Boxes,
  },
];
export default function FocusAreas() {
  const [areas, setAreas] = useState(defaults);
  useEffect(() => {
    api
      .get("/content/focusAreas")
      .then((r) => {
        if (r.data?.length) setAreas(r.data);
      })
      .catch(() => {});
  }, []);
  const icons = { Code2, Workflow, Cloud, Terminal, Boxes, Target };
  return (
    <div className="content-view focus-page">
      <div className="page-kicker">WHAT I'M INTO / FOCUS AREAS</div>
      <h1 className="content-title">
        Where I focus my <span>energy.</span>
      </h1>
      <p className="content-lead">
        The areas I'm building projects in, practising hands-on and continuing
        to learn.
      </p>
      <div className="focus-grid">
        {areas.map((a, index) => {
          const Icon = icons[a.icon] || Code2;
          return (
            <article className="focus-card" key={a._id || a.title}>
              <div className="focus-card-top">
                <span className="focus-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="focus-icon">
                  <Icon size={19} />
                </span>
              </div>
              <h2>{a.title}</h2>
              <p>{a.description}</p>
              <div className="tag-row">
                {(a.tags || []).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
