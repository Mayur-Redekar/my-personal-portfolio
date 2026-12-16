import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true },
    contentType: { type: String, default: "application/pdf" },
    data: { type: Buffer, required: true },
    size: { type: Number, required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Resume", resumeSchema);
