import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import api from "../lib/api";
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      const r = await api.post("/contact", form);
      setStatus(r.data.message);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(
        err.response?.data?.message ||
          "Could not send right now. Please email me directly.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="page inner-page">
      <p className="eyebrow">CONTACT</p>
      <h1 className="page-title">
        Have an idea? <span>Let's talk.</span>
      </h1>
      <div className="contact-layout">
        <div>
          <p className="page-lead">
            Have a project in mind, an opportunity, or just want to say hello?
            My inbox is open.
          </p>
          <a className="contact-detail" href={`mailto:${profile.email}`}>
            <Mail />
            {profile.email}
            <ArrowUpRight />
          </a>
          <div className="contact-detail">
            <MapPin />
            {profile.location}
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label>
            Your name
            <input
              name="name"
              value={form.name}
              onChange={change}
              required
              placeholder="Jane Smith"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              required
              placeholder="jane@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={change}
              required
              rows="5"
              placeholder="Tell me a little about it..."
            />
          </label>
          <button className="primary-btn" disabled={busy}>
            {busy ? "Sending..." : "Send message"} <ArrowUpRight size={16} />
          </button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </div>
  );
}
