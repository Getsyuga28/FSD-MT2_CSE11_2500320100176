import { Router } from "express";
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Customer from "../models/Customer.js";
import Room from "../models/Room.js";

const router = Router();
const validId = id => mongoose.isValidObjectId(id);
const details = query => query.populate("customerId").populate("roomId");

router.post("/", async (req, res) => {
  try {
    const { customerId, roomId, checkInDate, checkOutDate, numberOfGuests } = req.body;
    if (!validId(customerId) || !validId(roomId)) return res.status(400).json({ message: "Valid customerId and roomId are required" });
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    if (!checkInDate || !checkOutDate || Number.isNaN(+checkIn) || Number.isNaN(+checkOut) || checkOut <= checkIn) {
      return res.status(400).json({ message: "Check-out date must be after check-in date" });
    }
    const guests = Number(numberOfGuests);
    if (!Number.isInteger(guests) || guests < 1) return res.status(400).json({ message: "numberOfGuests must be at least 1" });
    const [customer, room] = await Promise.all([Customer.findById(customerId), Room.findById(roomId)]);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    if (!room) return res.status(404).json({ message: "Room not found" });
    if (guests > room.capacity) return res.status(400).json({ message: "Guest count exceeds room capacity" });
    if (room.status === "maintenance") return res.status(400).json({ message: "Room is under maintenance" });
    const conflict = await Booking.exists({ roomId, bookingStatus: "confirmed", checkInDate: { $lt: checkOut }, checkOutDate: { $gt: checkIn } });
    if (conflict) return res.status(400).json({ message: "Room is already booked for these dates" });
    const nights = Math.ceil((checkOut - checkIn) / 86400000);
    const booking = await Booking.create({ customerId, roomId, checkInDate: checkIn, checkOutDate: checkOut, numberOfGuests: guests, totalAmount: nights * room.pricePerNight });
    return res.status(201).json(await details(Booking.findById(booking._id)));
  } catch (error) { return res.status(500).json({ message: error.message }); }
});

router.get("/", async (_req, res) => {
  try { return res.json(await details(Booking.find().sort({ bookingDate: -1 }))); }
  catch (error) { return res.status(500).json({ message: error.message }); }
});
router.get("/customer/:customerId", async (req, res) => {
  if (!validId(req.params.customerId)) return res.status(400).json({ message: "Invalid customer id" });
  try { return res.json(await details(Booking.find({ customerId: req.params.customerId }).sort({ bookingDate: -1 }))); }
  catch (error) { return res.status(500).json({ message: error.message }); }
});
router.get("/:id", async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid booking id" });
  try { const booking = await details(Booking.findById(req.params.id)); return booking ? res.json(booking) : res.status(404).json({ message: "Booking not found" }); }
  catch (error) { return res.status(500).json({ message: error.message }); }
});
router.put("/:id/cancel", async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid booking id" });
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.bookingStatus === "cancelled") return res.status(400).json({ message: "Booking is already cancelled" });
    booking.bookingStatus = "cancelled";
    await booking.save();
    return res.json(await details(Booking.findById(booking._id)));
  } catch (error) { return res.status(500).json({ message: error.message }); }
});
export default router;
