import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    issuer: String,
    issueDate: String,
    credentialId: String,
    credentialUrl: String,
    description: String,
    status: {
      type: String,
      enum: ["Earned", "In Progress", "Planned"],
      default: "Earned",
    },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true },
);
export default mongoose.model("Certification", schema);
