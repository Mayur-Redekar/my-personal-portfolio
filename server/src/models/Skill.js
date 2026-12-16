import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Frontend",
        "Backend",
        "Database",
        "Tools",
        "Cloud",
        "DevOps",
        "Other",
      ],
    },
    level: { type: String, default: "Learning" },
    detail: String,
    icon: { type: String, default: "Code2" },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true },
);
schema.index({ name: 1, category: 1 }, { unique: true });
export default mongoose.model("Skill", schema);
