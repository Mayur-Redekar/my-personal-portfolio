import { Router } from "express";
import Project from "../models/Project.js";
const router = Router();
router.get("/", async (_req, res) => {
  try {
    const projects = await Project.find({
      $or: [{ visible: true }, { visible: { $exists: false } }],
    }).sort({ featured: -1, order: 1, createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error("Could not load projects:", error.message);
    res.status(500).json({ message: "Could not load projects." });
  }
});
router.get("/:slug", async (req, res) => {
  try {
    const project = await Project.findOne({
      slug: req.params.slug,
      $or: [{ visible: true }, { visible: { $exists: false } }],
    });
    if (!project)
      return res.status(404).json({ message: "Project not found." });
    res.json(project);
  } catch (error) {
    console.error("Could not load project:", error.message);
    res.status(500).json({ message: "Could not load project." });
  }
});
export default router;
