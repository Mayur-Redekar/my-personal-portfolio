import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import api from "../lib/api";
export default function About() {
  const [data, setData] = useState(profile);
  useEffect(() => {
    api
      .get("/content/about")
      .then((r) => {
        if (r.data) setData({ ...profile, ...r.data });
      })
      .catch(() => {});
  }, []);
  return (
    <div className="page inner-page">
      <p className="eyebrow">ABOUT</p>
      <h1 className="page-title">
        The person behind <span>the pixels.</span>
      </h1>
      <div className="about-layout">
        <div className="about-avatar">
          M<span>.</span>
        </div>
        <div className="about-text">
          <h2>Hey, I'm {data.name}.</h2>
          <p>{data.intro}</p>
          <p>
            {data.story ||
              "I'm interested in building practical products, understanding how systems work, and improving a little with every project. I enjoy the full journey—from shaping an idea to writing code and getting it live."}
          </p>
          <div className="detail-list">
            <div>
              <small>BASED IN</small>
              <b>{data.location}</b>
            </div>
            <div>
              <small>FOCUS</small>
              <b>{data.role}</b>
            </div>
            <div>
              <small>EMAIL</small>
              <b>{data.email}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
