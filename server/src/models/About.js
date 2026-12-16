import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    name: String,
    role: String,
    headline: String,
    intro: String,
    story: String,
    location: String,
    email: String,
    visible: { type: Boolean, default: true },
  },
  { timestamps: true },
);
export default mongoose.model("About", schema);
