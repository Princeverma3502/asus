import mongoose from "mongoose";

const DonationSchema = new mongoose.Schema({
  donorName: { type: String, required: true },
  amount: { type: Number, required: true },
  txnId: { type: String }, // Bank Transaction ID
  message: { type: String }, // "Sankalp" or Prayer
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.models.Donation || mongoose.model("Donation", DonationSchema);