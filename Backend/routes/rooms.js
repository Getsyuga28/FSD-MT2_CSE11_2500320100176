import { Router } from "express";
import mongoose from "mongoose";
import Room from "../models/Room.js";

const router = Router();
const validId = id => mongoose.isValidObjectId(id);
router.post("/", async (req, res) => { try { res.status(201).json(await Room.create(req.body)); } catch (e) { res.status(400).json({ message: e.code === 11000 ? "Room number already exists" : e.message }); } });
router.get("/", async (_req, res) => { try { res.json(await Room.find().sort({ createdAt: -1 })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.get("/:id", async (req, res) => { if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid room id" }); try { const room = await Room.findById(req.params.id); return room ? res.json(room) : res.status(404).json({ message: "Room not found" }); } catch (e) { return res.status(500).json({ message: e.message }); } });
router.put("/:id", async (req, res) => { if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid room id" }); try { const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); return room ? res.json(room) : res.status(404).json({ message: "Room not found" }); } catch (e) { return res.status(400).json({ message: e.message }); } });
router.delete("/:id", async (req, res) => { if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid room id" }); try { const room = await Room.findByIdAndDelete(req.params.id); return room ? res.json({ message: "Room deleted" }) : res.status(404).json({ message: "Room not found" }); } catch (e) { return res.status(500).json({ message: e.message }); } });
export default router;
