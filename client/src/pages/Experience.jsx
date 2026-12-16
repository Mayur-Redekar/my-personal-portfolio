import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import api from "../lib/api";

export default function Experience() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api
      .get("/content/experiences")
      .then((response) => setItems(response.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="content-view experience-page">
      <div className="page-kicker">CAREER / EXPERIENCE</div>
      <h1 className="content-title">
        Experience &amp; <span>contributions.</span>
      </h1>
      <p className="content-lead">
        A record of the roles, responsibilities and practical contributions that
        have shaped my development journey.
      </p>
      {loading ? (
        <p className="experience-empty">Loading experience…</p>
      ) : items.length ? (
        <div className="experience-list">
          {items.map((item) => (
            <article className="experience-card" key={item._id}>
              <div className="experience-card-icon">
                <BriefcaseBusiness size={20} />
              </div>
              <div className="experience-card-content">
                <div className="experience-card-heading">
                  <div>
                    <span className="experience-company">{item.company}</span>
                    <h2>{item.role}</h2>
                  </div>
                  {item.current && (
                    <span className="experience-current">CURRENT</span>
                  )}
                </div>
                <div className="experience-meta">
                  <span>
                    <CalendarDays size={13} />
                    {item.startDate}
                    {item.current
                      ? " – Present"
                      : item.endDate
                        ? ` – ${item.endDate}`
                        : ""}
                  </span>
                  {item.employmentType && <span>{item.employmentType}</span>}
                  {item.location && (
                    <span>
                      <MapPin size={13} />
                      {item.location}
                    </span>
                  )}
                </div>
                {item.description && <p>{item.description}</p>}
                {!!item.responsibilities?.length && (
                  <>
                    <h3>Responsibilities</h3>
                    <ul>
                      {item.responsibilities.map((value, index) => (
                        <li key={index}>{value}</li>
                      ))}
                    </ul>
                  </>
                )}
                {!!item.achievements?.length && (
                  <>
                    <h3>Highlights</h3>
                    <ul>
                      {item.achievements.map((value, index) => (
                        <li key={index}>{value}</li>
                      ))}
                    </ul>
                  </>
                )}
                {!!item.technologies?.length && (
                  <div className="tag-row experience-tags">
                    {item.technologies.map((value) => (
                      <span key={value}>{value}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="experience-empty">
          <BriefcaseBusiness size={25} />
          <h2>Experience details will appear here.</h2>
          <p>
            Add your roles, internships or practical experience from the
            Experience tab in the admin panel.
          </p>
        </section>
      )}
    </div>
  );
}
