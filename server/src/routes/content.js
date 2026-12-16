import { Router } from "express";
import Project from "../models/Project.js";
import Skill from "../models/Skill.js";
import Certification from "../models/Certification.js";
import Exploration from "../models/Exploration.js";
import About from "../models/About.js";
import FocusArea from "../models/FocusArea.js";
import Contact from "../models/Contact.js";
import Resume from "../models/Resume.js";
import Experience from "../models/Experience.js";
import adminAuth from "../middleware/adminAuth.js";
import multer from "multer";
const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (
      file.mimetype !== "application/pdf" ||
      !file.originalname.toLowerCase().endsWith(".pdf")
    )
      return cb(new Error("Please upload a PDF file."));
    cb(null, true);
  },
});
const models = {
  projects: Project,
  skills: Skill,
  certifications: Certification,
  explorations: Exploration,
  focusAreas: FocusArea,
  experiences: Experience,
};
router.post("/verify", adminAuth, (_req, res) =>
  res.json({ authenticated: true }),
);
for (const [name, Model] of Object.entries(models)) {
  router.get(`/${name}`, async (_req, res) => {
    try {
      res.json(
        await Model.find({ visible: true }).sort({ order: 1, createdAt: -1 }),
      );
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  });
  router.get(`/admin/${name}`, adminAuth, async (_req, res) => {
    try {
      res.json(await Model.find().sort({ order: 1, createdAt: -1 }));
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  });
  router.post(`/${name}`, adminAuth, async (req, res) => {
    try {
      res.status(201).json(await Model.create(req.body));
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  });
  router.put(`/${name}/:id`, adminAuth, async (req, res) => {
    try {
      const d = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!d) return res.status(404).json({ message: "Not found" });
      res.json(d);
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  });
  router.delete(`/${name}/:id`, adminAuth, async (req, res) => {
    try {
      await Model.findByIdAndDelete(req.params.id);
      res.json({ message: "Deleted" });
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  });
}
router.get("/about", async (_req, res) => {
  try {
    res.json(await About.findOne({ visible: true }).sort({ updatedAt: -1 }));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});
router.get("/admin/about", adminAuth, async (_req, res) =>
  res.json(await About.find().sort({ updatedAt: -1 })),
);
router.post("/about", adminAuth, async (req, res) => {
  try {
    res.status(201).json(await About.create(req.body));
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});
router.put("/about/:id", adminAuth, async (req, res) => {
  try {
    res.json(
      await About.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      }),
    );
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Resume is stored in MongoDB so it remains available after server restarts/redeploys.
router.get("/admin/resume", adminAuth, async (_req, res) => {
  try {
    const doc = await Resume.findOne()
      .select("filename contentType size updatedAt")
      .sort({ updatedAt: -1 });
    res.json(doc);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});
router.get("/resume", async (_req, res) => {
  try {
    const doc = await Resume.findOne().sort({ updatedAt: -1 });
    if (!doc)
      return res
        .status(404)
        .json({ message: "No resume has been uploaded yet." });
    res.set("Content-Type", doc.contentType || "application/pdf");
    res.set(
      "Content-Disposition",
      `attachment; filename="${(doc.filename || "resume.pdf").replace(/[\\"\r\n]/g, "_")}"`,
    );
    res.set("Content-Length", String(doc.data.length));
    res.send(doc.data);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});
router.post(
  "/resume",
  adminAuth,
  (req, res, next) =>
    upload.single("resume")(req, res, (err) => {
      if (err)
        return res
          .status(400)
          .json({ message: err.message || "Resume upload failed." });
      next();
    }),
  async (req, res) => {
    try {
      if (!req.file)
        return res
          .status(400)
          .json({ message: "Choose a PDF resume to upload." });
      const doc = await Resume.findOneAndUpdate(
        {},
        {
          filename: req.file.originalname,
          contentType: "application/pdf",
          data: req.file.buffer,
          size: req.file.size,
        },
        { new: true, upsert: true, setDefaultsOnInsert: true },
      );
      res
        .status(200)
        .json({
          message: "Resume updated successfully.",
          resume: {
            filename: doc.filename,
            size: doc.size,
            updatedAt: doc.updatedAt,
          },
        });
    } catch (e) {
      res.status(400).json({ message: e.message });
    }
  },
);
router.get("/contacts", adminAuth, async (_req, res) => {
  try {
    res.json(await Contact.find().sort({ createdAt: -1 }));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});
router.delete("/contacts/:id", adminAuth, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});
export default router;
