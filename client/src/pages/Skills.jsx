import { useMemo, useState, useEffect } from "react";
import api from "../lib/api";
import {
  Code2,
  Palette,
  Monitor,
  FileCode2,
  Wind,
  Braces,
  Atom,
  Layers,
  Server,
  Database,
  Globe,
  Network,
  GitBranch,
  Github,
  Terminal,
  Container,
  Cloud,
  Workflow,
  Search,
  CheckCircle2,
} from "lucide-react";

const groups = [
  {
    name: "Frontend",
    description:
      "Building accessible, responsive interfaces and interactive user experiences.",
    items: [
      {
        name: "HTML",
        Icon: Globe,
        level: "Core",
        detail: "Semantic page structure, forms and accessible markup.",
      },
      {
        name: "CSS",
        Icon: Palette,
        level: "Core",
        detail: "Responsive layouts, styling, transitions and visual polish.",
      },
      {
        name: "JavaScript",
        Icon: Braces,
        level: "Core",
        detail:
          "Application logic, modern ES features and browser fundamentals.",
      },
      {
        name: "React",
        Icon: Atom,
        level: "Building",
        detail: "Component-driven interfaces, state, hooks and routing.",
      },
      {
        name: "Tailwind CSS",
        Icon: Wind,
        level: "Practising",
        detail: "Utility-first styling and responsive design workflows.",
      },
      {
        name: "Responsive UI",
        Icon: Monitor,
        level: "Practising",
        detail: "Layouts that adapt across desktop, tablet and mobile screens.",
      },
    ],
  },
  {
    name: "Backend",
    description:
      "Creating APIs, server-side application logic and data persistence.",
    items: [
      {
        name: "Node.js",
        Icon: Server,
        level: "Building",
        detail: "JavaScript runtime for server-side applications.",
      },
      {
        name: "Express.js",
        Icon: Network,
        level: "Building",
        detail: "Routing, middleware and REST API development.",
      },
      {
        name: "MongoDB",
        Icon: Database,
        level: "Building",
        detail:
          "Document databases, collections, queries and application integration.",
      },
      {
        name: "REST APIs",
        Icon: Globe,
        level: "Practising",
        detail: "HTTP methods, endpoints, request validation and responses.",
      },
    ],
  },
  {
    name: "Tools & Cloud",
    description:
      "Developer tooling, operating systems, cloud fundamentals and delivery automation.",
    items: [
      {
        name: "Git",
        Icon: GitBranch,
        level: "Practising",
        detail:
          "Version control, branches, commits and collaboration workflows.",
      },
      {
        name: "GitHub",
        Icon: Github,
        level: "Practising",
        detail: "Repository hosting, pull requests and project collaboration.",
      },
      {
        name: "Linux",
        Icon: Terminal,
        level: "Practising",
        detail:
          "Command line, filesystems, permissions, processes and networking.",
      },
      {
        name: "Docker",
        Icon: Container,
        level: "Exploring",
        detail:
          "Container images, containers, volumes and networking concepts.",
      },
      {
        name: "AWS",
        Icon: Cloud,
        level: "Learning",
        detail: "Cloud compute, storage, networking and identity fundamentals.",
      },
      {
        name: "CI/CD",
        Icon: Workflow,
        level: "Learning",
        detail: "Automating build, test and deployment stages.",
      },
    ],
  },
];

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState("All");
  const [selected, setSelected] = useState("React");
  const [filter, setFilter] = useState("");
  const [databaseSkills, setDatabaseSkills] = useState([]);
  useEffect(() => {
    api
      .get("/content/skills")
      .then((r) => setDatabaseSkills(r.data || []))
      .catch(() => {});
  }, []);
  const allItems = useMemo(
    () => [
      ...groups.flatMap((group) =>
        group.items.map((item) => ({ ...item, group: group.name })),
      ),
      ...databaseSkills.map((item) => ({
        name: item.name,
        level: item.level,
        detail: item.detail,
        group: item.category,
        Icon: Code2,
      })),
    ],
    [databaseSkills],
  );
  const mergedGroups = [
    ...groups.map((g) => ({
      ...g,
      items: [
        ...g.items,
        ...databaseSkills
          .filter((s) => s.category === g.name)
          .map((s) => ({
            name: s.name,
            level: s.level,
            detail: s.detail,
            Icon: Code2,
          })),
      ],
    })),
    ...["Database", "Tools", "Cloud", "DevOps", "Other"]
      .map((name) => ({
        name,
        description: `${name} technologies added from the portfolio database.`,
        items: databaseSkills
          .filter((s) => s.category === name)
          .map((s) => ({
            name: s.name,
            level: s.level,
            detail: s.detail,
            Icon: Code2,
          })),
      }))
      .filter((g) => g.items.length),
  ];
  const visibleGroups = mergedGroups
    .filter((group) => activeGroup === "All" || group.name === activeGroup)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.name.toLowerCase().includes(filter.toLowerCase()),
      ),
    }))
    .filter((group) => group.items.length);
  const selectedItem = allItems.find((item) => item.name === selected);

  return (
    <div className="page inner-page skills-interactive-page">
      <p className="eyebrow">TOOLKIT / INTERACTIVE SKILL EXPLORER</p>
      <h1 className="page-title">
        Skills & <span>technologies.</span>
      </h1>
      <p className="page-lead">
        Explore the tools and technologies I use, practise and continue
        learning. Select any technology to see what I work with it.
      </p>

      <div className="skills-controls">
        <div
          className="skills-filter-tabs"
          role="tablist"
          aria-label="Filter skills"
        >
          {["All", ...groups.map((group) => group.name)].map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={activeGroup === name}
              className={activeGroup === name ? "selected" : ""}
              onClick={() => setActiveGroup(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <label className="skills-search">
          <Search size={15} />
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter technologies…"
          />
        </label>
      </div>

      <div className="skills-interactive-grid">
        {visibleGroups.map((group) => (
          <section className="skills-category-panel" key={group.name}>
            <div className="skills-category-heading">
              <div>
                <h2>{group.name}</h2>
                <p>{group.description}</p>
              </div>
              <span>{group.items.length} tools</span>
            </div>
            <div className="technology-icon-grid">
              {group.items.map((item) => {
                const Icon = item.Icon;
                return (
                  <button
                    type="button"
                    key={item.name}
                    className={`technology-icon-card ${selected === item.name ? "is-selected" : ""}`}
                    onClick={() => setSelected(item.name)}
                    aria-pressed={selected === item.name}
                  >
                    <span className="technology-brand-icon">
                      <Icon size={23} />
                    </span>
                    <strong>{item.name}</strong>
                    <small>{item.level}</small>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
        {!visibleGroups.length && (
          <p className="skills-no-results">
            No technologies match “{filter}”. Try another search.
          </p>
        )}
      </div>

      {selectedItem && (
        <section className="skill-detail-panel" aria-live="polite">
          <div className="skill-detail-check">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <span>{selectedItem.group} / SELECTED TECHNOLOGY</span>
            <h2>{selectedItem.name}</h2>
            <p>{selectedItem.detail}</p>
          </div>
          <span className="skill-level-pill">{selectedItem.level}</span>
        </section>
      )}
    </div>
  );
}
