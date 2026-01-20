import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  description: { type: String },
  imageUrl: { type: String }, 
  status: { 
    type: String, 
    enum: ['upcoming', 'completed'], 
    default: 'upcoming' 
  }
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model("Event", EventSchema);