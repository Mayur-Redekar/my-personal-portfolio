import { useEffect, useState } from "react";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import api from "../lib/api";
export default function Certifications() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    api
      .get("/content/certifications")
      .then((r) => setItems(r.data || []))
      .catch(() => setItems([]));
  }, []);
  return (
    <div className="content-view certifications-page">
      <div className="page-kicker">LEARNING MILESTONES / CERTIFICATIONS</div>
      <h1 className="content-title">
        Credentials & <span>certifications.</span>
      </h1>
      <p className="content-lead">
        Verified courses, professional certificates and learning achievements.
      </p>
      {items.length ? (
        <div className="certification-grid">
          {items.map((item) => (
            <article className="cert-empty-card" key={item._id}>
              <div className="cert-empty-icon">
                <Award size={27} />
              </div>
              <div>
                <span className="cert-status">
                  <ShieldCheck size={13} /> {item.status || "CERTIFICATION"}
                </span>
                <h2>{item.name}</h2>
                <p>
                  {item.issuer}
                  {item.issueDate ? ` · ${item.issueDate}` : ""}
                </p>
                {item.description && <p>{item.description}</p>}
                {item.credentialId && (
                  <small>Credential ID: {item.credentialId}</small>
                )}
                {item.credentialUrl && (
                  <p>
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Verify credential <ExternalLink size={14} />
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="cert-empty-card">
          <div className="cert-empty-icon">
            <Award size={27} />
          </div>
          <div>
            <span className="cert-status">
              <ShieldCheck size={13} /> CERTIFICATION SHOWCASE
            </span>
            <h2>New credentials will appear here.</h2>
            <p>
              No certification details have been added yet. Add earned
              certificates through the admin page.
            </p>
          </div>
        </section>
      )}
      <div className="cert-add-note">
        <ExternalLink size={16} />
        <span>
          Add certificates through <code>/admin</code> with issuer, date and
          verification link.
        </span>
      </div>
    </div>
  );
}
