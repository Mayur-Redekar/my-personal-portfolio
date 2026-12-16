import dotenv from "dotenv";
import mongoose from "mongoose";
import Project from "./models/Project.js";
dotenv.config();
if (!process.env.MONGO_URI)
  throw new Error("Set MONGO_URI in server/.env first");
await mongoose.connect(process.env.MONGO_URI);
const projects = [
  {
    title: "PocketWise",
    slug: "pocketwise",
    description:
      "A personal finance tracker for managing expenses, budgets and shared money activity.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    category: "Full-stack application",
    featured: true,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "3D Portfolio",
    slug: "3d-portfolio",
    description:
      "An interactive portfolio experience with 3D visuals and natural-language navigation.",
    stack: ["React", "Three.js", "Node.js"],
    category: "Creative development",
    featured: true,
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Job Finder",
    slug: "job-finder",
    description:
      "A job discovery concept that matches opportunities against a candidate profile.",
    stack: ["React", "Node.js", "MongoDB"],
    category: "Full-stack application",
    featured: false,
    liveUrl: "#",
    githubUrl: "#",
  },
];
for (const p of projects)
  await Project.updateOne({ slug: p.slug }, { $set: p }, { upsert: true });
console.log("Seeded projects");
await mongoose.disconnect();
