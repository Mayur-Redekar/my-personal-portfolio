import { useEffect, useState } from "react";
import api from "../lib/api";
import {
  Cloud,
  Container,
  Workflow,
  GitBranch,
  Terminal,
  Boxes,
  Code2,
  Database,
  Rocket,
  FlaskConical,
  GitPullRequest,
  ShieldCheck,
  Bug,
  ArrowRight,
  Monitor,
  Server,
  Layers,
  Network,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Activity,
  GitCommit,
  Workflow as WorkflowIcon,
} from "lucide-react";

const technologies = [
  {
    name: "Docker",
    category: "Containers",
    description:
      "Learning to package applications and their dependencies into portable containers.",
    status: "Exploring",
    Icon: Container,
  },
  {
    name: "Kubernetes",
    category: "Container orchestration",
    description:
      "Exploring container orchestration concepts such as Pods, Deployments, Services and scaling.",
    status: "Exploring",
    Icon: Boxes,
  },
  {
    name: "Terraform",
    category: "Infrastructure as Code",
    description:
      "Practising how to define and manage infrastructure using reusable configuration files.",
    status: "Exploring",
    Icon: Code2,
  },
  {
    name: "Jenkins",
    category: "CI/CD",
    description:
      "Learning pipeline concepts and automated build, test and deployment workflows.",
    status: "Exploring",
    Icon: Workflow,
  },
  {
    name: "GitHub Actions",
    category: "CI/CD",
    description:
      "Building workflow knowledge with repository events, jobs, runners and automation steps.",
    status: "Practising",
    Icon: GitBranch,
  },
  {
    name: "AWS",
    category: "Cloud",
    description:
      "Strengthening cloud fundamentals across compute, storage, networking, identity and monitoring.",
    status: "Learning",
    Icon: Cloud,
  },
  {
    name: "Linux",
    category: "Operating systems",
    description:
      "Practising command-line administration, permissions, processes, storage and networking.",
    status: "Practising",
    Icon: Terminal,
  },
  {
    name: "MongoDB",
    category: "Database",
    description:
      "Working with document data, collections, queries and application database integration.",
    status: "Building",
    Icon: Database,
  },
  {
    name: "CI/CD",
    category: "Software delivery",
    description:
      "Understanding continuous integration and continuous delivery from code commit to deployment.",
    status: "Learning",
    Icon: Rocket,
  },
];

const learningTracks = [
  {
    title: "Full-Stack Development",
    subtitle: "Building complete web applications",
    Icon: Code2,
    groups: [
      {
        label: "Frontend",
        items: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "React",
          "Tailwind CSS",
          "Responsive UI",
        ],
      },
      {
        label: "Backend",
        items: [
          "Node.js",
          "Express.js",
          "REST APIs",
          "Authentication",
          "API integration",
        ],
      },
      {
        label: "Database & tools",
        items: ["MongoDB", "Mongoose", "Git", "GitHub", "Postman"],
      },
    ],
    note: "I enjoy connecting user interfaces, APIs and databases to build useful end-to-end applications.",
  },
  {
    title: "Cloud Technologies",
    subtitle: "Understanding infrastructure and cloud-native services",
    Icon: Cloud,
    groups: [
      {
        label: "AWS services",
        items: [
          "EC2",
          "S3",
          "IAM",
          "VPC",
          "Route 53",
          "Elastic Load Balancing",
          "Lambda",
          "ECS / EKS",
        ],
      },
      {
        label: "Cloud concepts",
        items: [
          "Regions & Availability Zones",
          "Networking",
          "Scalability",
          "High Availability",
          "Security",
          "Monitoring",
        ],
      },
    ],
    note: "I am strengthening AWS fundamentals and learning how applications use secure, scalable cloud infrastructure.",
  },
  {
    title: "DevOps & Automation",
    subtitle: "Moving code reliably from commit to deployment",
    Icon: WorkflowIcon,
    groups: [
      {
        label: "Core tools",
        items: [
          "Linux",
          "Git & GitHub",
          "Docker",
          "Kubernetes",
          "Jenkins",
          "GitHub Actions",
        ],
      },
      {
        label: "Infrastructure & operations",
        items: [
          "Terraform",
          "Ansible",
          "YAML",
          "CI/CD",
          "Monitoring & logging",
          "Shell scripting",
        ],
      },
    ],
    note: "My focus is understanding the workflow behind automation, infrastructure provisioning, deployments and troubleshooting.",
  },
];

const learningNotes = [
  {
    title: "Connecting the full stack",
    label: "FROM PROJECT BUILDING",
    Icon: Layers,
    text: "Building a MERN application has helped me understand how a React interface communicates with backend APIs and how application data is stored in MongoDB.",
  },
  {
    title: "Deployments need configuration",
    label: "FROM DEPLOYMENT PRACTICE",
    Icon: Rocket,
    text: "Deploying an application has shown me why environment variables, database connectivity, build commands and runtime configuration matter outside a local machine.",
  },
  {
    title: "Troubleshooting is part of development",
    label: "FROM HANDS-ON PRACTICE",
    Icon: Bug,
    text: "Working with Linux commands, networking tools and deployment logs is teaching me to investigate symptoms, check the basics and narrow down the root cause.",
  },
];

const nowLearning = [
  {
    title: "Linux administration",
    detail:
      "Filesystems, permissions, processes, users, storage and networking commands.",
    status: "Practising",
  },
  {
    title: "Git & GitHub workflows",
    detail:
      "Branches, commits, merging, collaboration and repository-based workflows.",
    status: "Practising",
  },
  {
    title: "CI/CD with GitHub Actions",
    detail:
      "Workflow files, triggers, jobs, runners, build steps, secrets and deployment stages.",
    status: "Learning",
  },
  {
    title: "Docker & Kubernetes",
    detail:
      "Images, containers, networking, volumes, Pods, Deployments and Services.",
    status: "Exploring",
  },
  {
    title: "AWS & Terraform",
    detail:
      "Cloud infrastructure fundamentals and infrastructure defined through code.",
    status: "Learning",
  },
];

const nextExplorations = [
  {
    title: "Infrastructure as Code",
    detail:
      "Explore reusable Terraform configurations, variables, state and safe infrastructure changes.",
    Icon: Code2,
  },
  {
    title: "Container orchestration",
    detail:
      "Understand how Kubernetes schedules workloads, exposes services and supports scaling.",
    Icon: Boxes,
  },
  {
    title: "Observability",
    detail:
      "Explore metrics, logs, dashboards and alerts with tools such as Prometheus and Grafana.",
    Icon: Activity,
  },
  {
    title: "Cloud-native delivery",
    detail:
      "Connect containers, CI/CD pipelines and cloud deployment into one understandable workflow.",
    Icon: Network,
  },
];

export default function ExploringTechnologies() {
  const [databaseItems, setDatabaseItems] = useState([]);
  useEffect(() => {
    api
      .get("/content/explorations")
      .then((r) => setDatabaseItems(r.data || []))
      .catch(() => {});
  }, []);
  return (
    <div className="content-view exploring-tech-page">
      <div className="page-kicker">CONTINUOUS LEARNING / TECHNOLOGY RADAR</div>
      <h1 className="content-title">
        Exploring <span>technologies.</span>
      </h1>
      <p className="content-lead">
        Technologies and tools I'm currently learning, practising and exploring
        through hands-on work.
      </p>

      {databaseItems.length > 0 && (
        <section className="explore-db-items">
          <div className="page-kicker">DATABASE-MANAGED EXPLORATIONS</div>
          <div className="explore-tech-grid">
            {databaseItems.map((item) => (
              <article className="explore-tech-card" key={item._id}>
                <div className="explore-tech-card-head">
                  <span className="explore-tech-icon">
                    <Lightbulb size={19} />
                  </span>
                  <span className="explore-tech-status">{item.status}</span>
                </div>
                <div className="explore-tech-category">{item.category}</div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                {item.whatIAmLearning && (
                  <p>
                    <b>What I am learning:</b> {item.whatIAmLearning}
                  </p>
                )}
                {item.whatILearned && (
                  <p>
                    <b>What I learned:</b> {item.whatILearned}
                  </p>
                )}
                {item.nextSteps && (
                  <p>
                    <b>Next steps:</b> {item.nextSteps}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
      <div className="explore-tech-grid">
        {technologies.map(({ name, category, description, status, Icon }) => (
          <article className="explore-tech-card" key={name}>
            <div className="explore-tech-card-head">
              <span className="explore-tech-icon">
                <Icon size={19} />
              </span>
              <span
                className={`explore-tech-status status-${status.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              >
                {status}
              </span>
            </div>
            <div className="explore-tech-category">{category}</div>
            <h2>{name}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <section
        className="explore-journey-section"
        aria-labelledby="explore-journey-title"
      >
        <div className="explore-section-heading">
          <div>
            <div className="page-kicker">MY TECHNICAL FOUNDATION</div>
            <h2 id="explore-journey-title">
              The technologies <span>I'm growing with.</span>
            </h2>
            <p>
              A snapshot of the tools and concepts I use, practise and study
              across full-stack development, cloud and DevOps.
            </p>
          </div>
          <span className="explore-lab-mark">
            <Layers size={22} />
          </span>
        </div>
        <div className="explore-track-grid">
          {learningTracks.map(({ title, subtitle, Icon, groups, note }) => (
            <article className="explore-track-card" key={title}>
              <div className="explore-track-head">
                <span className="explore-track-icon">
                  <Icon size={19} />
                </span>
                <span className="explore-track-caption">LEARNING TRACK</span>
              </div>
              <h3>{title}</h3>
              <p className="explore-track-subtitle">{subtitle}</p>
              {groups.map((group) => (
                <div className="explore-track-group" key={group.label}>
                  <b>{group.label}</b>
                  <div className="explore-chip-list">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
              <p className="explore-track-note">{note}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="explore-growth-section"
        aria-label="Learning and growth"
      >
        <div className="explore-growth-grid">
          <div className="explore-growth-column">
            <div className="page-kicker">EXPERIENCE INTO UNDERSTANDING</div>
            <h2>
              What I've <span>learned from.</span>
            </h2>
            <p className="explore-growth-intro">
              Lessons I'm taking from building projects, deploying applications
              and practising technical fundamentals.
            </p>
            <div className="explore-learning-notes">
              {learningNotes.map(({ title, label, Icon, text }) => (
                <article className="explore-learning-note" key={title}>
                  <span className="growth-note-icon">
                    <Icon size={17} />
                  </span>
                  <div>
                    <small>{label}</small>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="explore-growth-column learning-now-column">
            <div className="page-kicker">CURRENT FOCUS</div>
            <h2>
              What I'm <span>learning now.</span>
            </h2>
            <p className="explore-growth-intro">
              Topics I'm actively studying and practising step by step.
            </p>
            <div className="explore-now-list">
              {nowLearning.map(({ title, detail, status }) => (
                <article className="explore-now-item" key={title}>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                  <span>{status}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="explore-next-section"
        aria-labelledby="explore-next-title"
      >
        <div className="page-kicker">CURIOSITY / WHAT'S NEXT</div>
        <h2 id="explore-next-title">
          New areas I'm <span>exploring.</span>
        </h2>
        <p className="explore-growth-intro">
          I keep looking beyond the tools I already know. These are concepts I
          want to investigate through small labs and practical examples.
        </p>
        <div className="explore-next-grid">
          {nextExplorations.map(({ title, detail, Icon }) => (
            <article className="explore-next-card" key={title}>
              <span>
                <Icon size={18} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="explore-lab-section"
        aria-labelledby="explore-lab-title"
      >
        <div className="explore-lab-heading">
          <div>
            <div className="page-kicker">
              LEARN BY BUILDING / HANDS-ON ROADMAP
            </div>
            <h2 id="explore-lab-title">
              Beyond the tools: <span>my experiment lab.</span>
            </h2>
            <p>
              My goal is not just to learn tool names. I want to understand how
              systems behave when I connect the pieces, test them and
              troubleshoot them.
            </p>
          </div>
          <span className="explore-lab-mark">
            <FlaskConical size={23} />
          </span>
        </div>

        <div className="explore-experiment-grid">
          <article className="explore-experiment-card">
            <div className="experiment-topline">
              <span className="experiment-icon">
                <Container size={17} />
              </span>
              <span>01 / CONTAINERS</span>
            </div>
            <span className="experiment-state">NEXT HANDS-ON LAB</span>
            <h3>Containerise a MERN app</h3>
            <p>
              Explore how a frontend, API and database fit into a repeatable
              container-based development setup.
            </p>
            <div className="experiment-question">
              <b>What I want to understand</b>
              <span>
                Dockerfiles, images, container networking, environment variables
                and persistent volumes.
              </span>
            </div>
          </article>
          <article className="explore-experiment-card">
            <div className="experiment-topline">
              <span className="experiment-icon">
                <GitPullRequest size={17} />
              </span>
              <span>02 / AUTOMATION</span>
            </div>
            <span className="experiment-state">IN THE LEARNING QUEUE</span>
            <h3>Build a CI/CD pipeline</h3>
            <p>
              Follow a code change from GitHub to automated checks, build output
              and a deployment workflow.
            </p>
            <div className="experiment-question">
              <b>What I want to understand</b>
              <span>
                Workflow triggers, jobs, runners, secrets, artifacts and safe
                deployment steps.
              </span>
            </div>
          </article>
          <article className="explore-experiment-card">
            <div className="experiment-topline">
              <span className="experiment-icon">
                <Bug size={17} />
              </span>
              <span>03 / RELIABILITY</span>
            </div>
            <span className="experiment-state">A DEBUGGING CHALLENGE</span>
            <h3>Break it, debug it, recover it</h3>
            <p>
              Practise a failure scenario, inspect logs and service health,
              identify the cause and document the recovery.
            </p>
            <div className="experiment-question">
              <b>What I want to understand</b>
              <span>
                Logs, health checks, ports, configuration errors, rollback
                thinking and root-cause analysis.
              </span>
            </div>
          </article>
        </div>

        <div className="explore-method-card">
          <div className="explore-method-title">
            <ShieldCheck size={18} />
            <div>
              <b>My learning loop</b>
              <span>
                A repeatable way to turn a new concept into practical
                understanding.
              </span>
            </div>
          </div>
          <div className="explore-method-steps">
            <div>
              <span>01</span>
              <b>Understand</b>
              <small>Learn the problem a tool solves.</small>
            </div>
            <ArrowRight className="method-arrow" size={15} />
            <div>
              <span>02</span>
              <b>Experiment</b>
              <small>Build a small, isolated lab.</small>
            </div>
            <ArrowRight className="method-arrow" size={15} />
            <div>
              <span>03</span>
              <b>Troubleshoot</b>
              <small>Test failures and inspect logs.</small>
            </div>
            <ArrowRight className="method-arrow" size={15} />
            <div>
              <span>04</span>
              <b>Document</b>
              <small>Write down what worked and why.</small>
            </div>
          </div>
        </div>
      </section>
      <p className="explore-tech-footnote">
        This page separates technologies I'm learning from experiments I plan to
        work through. I update it as my practical experience grows; it is not a
        claim of certification or professional expertise.
      </p>
    </div>
  );
}
