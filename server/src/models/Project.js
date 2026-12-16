import mongoose from "mongoose";
const caseStudy = new mongoose.Schema(
  {
    overview: { type: String, default: "" },
    learned: [String],
    understood: [String],
    challenges: [String],
    status: String,
  },
  { _id: false },
);
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    stack: [String],
    category: String,
    liveUrl: String,
    githubUrl: String,
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
    caseStudy: { type: caseStudy, default: () => ({}) },
  },
  { timestamps: true },
);
export default mongoose.model("Project", schema);
