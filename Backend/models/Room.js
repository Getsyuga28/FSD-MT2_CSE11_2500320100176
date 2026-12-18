import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true, trim: true },
  roomType: { type: String, required: true, trim: true },
  pricePerNight: { type: Number, required: true, min: 0 },
  capacity: { type: Number, required: true, min: 1 },
  amenities: { type: [String], default: [] },
  status: { type: String, enum: ["available", "booked", "maintenance"], default: "available" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Room", roomSchema);
