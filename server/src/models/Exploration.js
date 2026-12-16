import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, default: "Other" },
    description: String,
    status: {
      type: String,
      enum: [
        "Exploring",
        "Learning",
        "Practising",
        "Building",
        "Learned",
        "Planned",
      ],
      default: "Exploring",
    },
    whatIAmLearning: { type: [String], default: [] },
    whatILearned: { type: [String], default: [] },
    nextSteps: { type: [String], default: [] },
    icon: String,
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true },
);
export default mongoose.model("Exploration", schema);
