import { useEffect, useState } from "react";
import { adminApi, verifyAdminKey, contentApiBase } from "../lib/adminApi";
import {
  Database,
  Plus,
  Trash2,
  RefreshCw,
  LockKeyhole,
  Inbox,
  FileUp,
  FileText,
  Download,
} from "lucide-react";
const resources = [
  {
    key: "projects",
    label: "Projects",
    sample: {
      title: "New Project",
      slug: "new-project",
      description: "Project summary",
      stack: ["React", "Node.js"],
      category: "Full-stack",
      liveUrl: "",
      githubUrl: "",
      featured: false,
      caseStudy: {
        overview: "",
        learned: [],
        understood: [],
        challenges: [],
        status: "In progress",
      },
    },
  },
  {
    key: "skills",
    label: "Skills & Tech",
    sample: {
      name: "Docker",
      category: "DevOps",
      level: "Learning",
      detail: "Technology details",
      icon: "Container",
      order: 0,
      visible: true,
    },
  },
  {
    key: "certifications",
    label: "Certifications",
    sample: {
      name: "Certificate name",
      issuer: "Issuer",
      issueDate: "",
      credentialId: "",
      credentialUrl: "",
      description: "Details",
      status: "In Progress",
      order: 0,
      visible: true,
    },
  },
  {
    key: "explorations",
    label: "Explore Technologies",
    sample: {
      title: "Kubernetes",
      category: "DevOps",
      description: "Technology overview",
      status: "Learning",
      whatIAmLearning: "Concepts studying",
      whatILearned: "Lessons learned",
      nextSteps: "Next practice",
      icon: "Boxes",
      order: 0,
      visible: true,
    },
  },
  {
    key: "experiences",
    label: "Experience",
    sample: {
      role: "Full-Stack Developer",
      company: "Company name",
      employmentType: "Full-time",
      location: "India",
      startDate: "2025-01",
      endDate: "",
      current: true,
      description: "Role overview and contribution",
      responsibilities: ["Built and maintained application features"],
      achievements: ["Describe a measurable achievement"],
      technologies: ["React", "Node.js", "MongoDB"],
      order: 0,
      visible: true,
    },
  },
  {
    key: "about",
    label: "About Me",
    sample: {
      name: "Mayur Redekar",
      role: "Full-Stack Developer & DevOps Learner",
      headline: "I build digital experiences that feel alive.",
      intro: "Short introduction",
      story: "More about me",
      location: "India",
      email: "hello@example.com",
      visible: true,
    },
  },
  {
    key: "focusAreas",
    label: "Focus Areas",
    sample: {
      title: "DevOps & CI/CD",
      description:
        "Learning and practising automated build, test and deployment workflows.",
      tags: ["CI/CD", "GitHub Actions", "Jenkins"],
      icon: "Workflow",
      order: 0,
      visible: true,
    },
  },
];
export default function Admin() {
  const [inputKey, setInputKey] = useState("");
  const [key, setKey] = useState("");
  const [active, setActive] = useState("projects");
  const [records, setRecords] = useState([]);
  const [json, setJson] = useState("");
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [resume, setResume] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const api = key ? adminApi(key) : null;
  const resource = resources.find((x) => x.key === active);
  async function load() {
    if (!api) return;
    setBusy(true);
    setMessage("");
    try {
      if (active === "contacts") {
        const r = await api.get("/contacts");
        setContacts(r.data || []);
      } else if (active === "resume") {
        const r = await api.get("/admin/resume");
        setResume(r.data || null);
      } else {
        const path = active === "about" ? "/admin/about" : `/admin/${active}`;
        const r = await api.get(path);
        setRecords(r.data ? (Array.isArray(r.data) ? r.data : [r.data]) : []);
      }
      setMessage("Data refreshed successfully.");
    } catch (e) {
      setMessage(
        e.response?.data?.message ||
          "Could not load data. Check backend connection.",
      );
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    const saved = sessionStorage.getItem("portfolioAdminKey");
    if (saved)
      verifyAdminKey(saved)
        .then(() => {
          setKey(saved);
          setInputKey(saved);
        })
        .catch(() => sessionStorage.removeItem("portfolioAdminKey"));
  }, []);
  useEffect(() => {
    if (key) load();
  }, [active, key]);
  function startNew() {
    setEditing(null);
    setJson(JSON.stringify(resource.sample, null, 2));
  }
  function startEdit(item) {
    setEditing(item._id);
    const { _id, __v, createdAt, updatedAt, ...data } = item;
    setJson(JSON.stringify(data, null, 2));
  }
  async function save() {
    setBusy(true);
    setMessage("");
    try {
      const data = JSON.parse(json);
      if (editing) await api.put(`/${active}/${editing}`, data);
      else await api.post(`/${active}`, data);
      setMessage("Saved successfully to MongoDB.");
      setJson("");
      setEditing(null);
      await load();
    } catch (e) {
      setMessage(e.response?.data?.message || e.message || "Save failed.");
    } finally {
      setBusy(false);
    }
  }
  async function remove(id, contact = false) {
    if (!confirm("Delete this record permanently?")) return;
    setBusy(true);
    try {
      await api.delete(contact ? `/contacts/${id}` : `/${active}/${id}`);
      await load();
      setMessage("Deleted successfully.");
    } catch (e) {
      setMessage(e.response?.data?.message || "Delete failed.");
    } finally {
      setBusy(false);
    }
  }
  if (!key)
    return (
      <div className="page inner-page admin-page">
        <div className="page-kicker">CONTENT MANAGEMENT</div>
        <h1 className="page-title">
          Portfolio <span>admin.</span>
        </h1>
        <div className="admin-editor">
          <LockKeyhole />
          <h2>Admin access</h2>
          <p>Enter the ADMIN_API_KEY configured in your backend environment.</p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              try {
                await verifyAdminKey(inputKey.trim());
                sessionStorage.setItem("portfolioAdminKey", inputKey.trim());
                setKey(inputKey.trim());
                setMessage("Admin access verified.");
              } catch (err) {
                setMessage(
                  err.response?.data?.message || "Could not verify key.",
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            <input
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="Enter admin API key"
            />
            <button disabled={busy}>
              {busy ? "Verifying…" : "Unlock admin"}
            </button>
          </form>
          {message && <p className="admin-message">{message}</p>}
        </div>
      </div>
    );
  return (
    <div className="page inner-page admin-page">
      <div className="page-kicker">DATABASE CONTENT MANAGEMENT</div>
      <h1 className="page-title">
        Portfolio <span>admin.</span>
      </h1>
      <p className="page-lead">
        Manage portfolio content and review contact messages stored in MongoDB.
      </p>
      <div className="admin-tabs">
        {[
          ...resources,
          { key: "contacts", label: "Contact Inbox" },
          { key: "resume", label: "Resume" },
        ].map((x) => (
          <button
            className={active === x.key ? "active" : ""}
            key={x.key}
            onClick={() => {
              setActive(x.key);
              setJson("");
              setEditing(null);
            }}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="admin-toolbar">
        <b>
          <Database size={17} />{" "}
          {active === "contacts"
            ? "Contact Inbox"
            : active === "resume"
              ? "Resume Manager"
              : resource.label}{" "}
          (
          {active === "contacts"
            ? contacts.length
            : active === "resume"
              ? resume
                ? 1
                : 0
              : records.length}
          )
        </b>
        <button onClick={load} disabled={busy}>
          <RefreshCw size={15} className={busy ? "admin-spinning" : ""} />{" "}
          {busy ? "Refreshing…" : "Refresh"}
        </button>
        {active !== "contacts" && active !== "resume" && (
          <button onClick={startNew}>
            <Plus size={15} /> Add new
          </button>
        )}
      </div>
      {message && (
        <p className="admin-message" role="status">
          {message}
        </p>
      )}
      {busy && (
        <div className="admin-loading">
          <span className="admin-spinner" /> Loading MongoDB data…
        </div>
      )}
      {active === "resume" ? (
        <section className="admin-editor resume-manager">
          <h2>
            <FileText size={20} /> Update portfolio resume
          </h2>
          <p>
            Upload your latest resume as a PDF (maximum 10 MB). The existing
            resume download link on your portfolio will automatically use the
            newly uploaded file.
          </p>
          {resume ? (
            <div className="resume-current">
              <b>{resume.filename}</b>
              <small>
                {(resume.size / 1024).toFixed(1)} KB · Last updated{" "}
                {new Date(resume.updatedAt).toLocaleString()}
              </small>
              <a href={`${contentApiBase}/resume`}>
                <Download size={15} /> Download current resume
              </a>
            </div>
          ) : (
            <p>No resume uploaded yet.</p>
          )}
          <label className="resume-file-label" htmlFor="resume-upload">
            <FileUp size={18} /> Choose PDF file
          </label>
          <input
            id="resume-upload"
            type="file"
            accept="application/pdf,.pdf"
            onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
          />
          {resumeFile && (
            <p className="resume-selected">Selected: {resumeFile.name}</p>
          )}
          <div>
            <button
              disabled={!resumeFile || busy}
              onClick={async () => {
                setBusy(true);
                setMessage("");
                try {
                  const form = new FormData();
                  form.append("resume", resumeFile);
                  const r = await api.post("/resume", form, {
                    headers: { "Content-Type": "multipart/form-data" },
                  });
                  setMessage(
                    r.data?.message || "Resume uploaded successfully.",
                  );
                  setResumeFile(null);
                  const el = document.getElementById("resume-upload");
                  if (el) el.value = "";
                  await load();
                } catch (e) {
                  setMessage(
                    e.response?.data?.message || "Resume upload failed.",
                  );
                } finally {
                  setBusy(false);
                }
              }}
            >
              {busy ? "Uploading…" : "Upload resume"}
            </button>
          </div>
        </section>
      ) : active === "contacts" ? (
        <div className="admin-records">
          {contacts.map((c) => (
            <article key={c._id}>
              <div>
                <b>{c.name}</b>
                <small>
                  {c.email} · {new Date(c.createdAt).toLocaleString()}
                </small>
                <p>{c.message}</p>
              </div>
              <button className="danger" onClick={() => remove(c._id, true)}>
                <Trash2 size={14} /> Delete
              </button>
            </article>
          ))}
          {!contacts.length && !busy && (
            <p>
              <Inbox size={16} /> No contact messages received yet.
            </p>
          )}
        </div>
      ) : (
        <div className="admin-records">
          {records.map((item) => (
            <article key={item._id}>
              <div>
                <b>{item.title || item.name || "About profile"}</b>
                <small>
                  {item.category ||
                    item.issuer ||
                    item.role ||
                    item.status ||
                    item.email}
                </small>
              </div>
              <div>
                <button onClick={() => startEdit(item)}>Edit</button>
                {active !== "about" && (
                  <button className="danger" onClick={() => remove(item._id)}>
                    <Trash2 size={14} /> Delete
                  </button>
                )}
              </div>
            </article>
          ))}
          {!records.length && !busy && (
            <p>No records found yet. Add your first record.</p>
          )}
        </div>
      )}
      {json && (
        <section className="admin-editor">
          <h2>{editing ? "Edit record" : "Add record"}</h2>
          <p>Edit the JSON fields below. Keep the JSON syntax valid.</p>
          <textarea
            rows={22}
            spellCheck="false"
            value={json}
            onChange={(e) => setJson(e.target.value)}
          />
          <div>
            <button onClick={save} disabled={busy}>
              {busy ? "Saving…" : "Save to MongoDB"}
            </button>
            <button
              className="secondary"
              onClick={() => {
                setJson("");
                setEditing(null);
              }}
            >
              Cancel
            </button>
          </div>
        </section>
      )}
      <button
        className="admin-logout"
        onClick={() => {
          sessionStorage.removeItem("portfolioAdminKey");
          setKey("");
          setRecords([]);
          setJson("");
        }}
      >
        Lock admin
      </button>
    </div>
  );
}
