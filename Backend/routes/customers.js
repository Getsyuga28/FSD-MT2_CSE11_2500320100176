import { Router } from "express";
import mongoose from "mongoose";
import Customer from "../models/Customer.js";

const router = Router();
const validId = id => mongoose.isValidObjectId(id);

router.post("/", async (req, res) => {
  try { return res.status(201).json(await Customer.create(req.body)); }
  catch (error) { return res.status(400).json({ message: error.message }); }
});
router.get("/", async (_req, res) => {
  try { return res.json(await Customer.find().sort({ createdAt: -1 })); }
  catch (error) { return res.status(500).json({ message: error.message }); }
});
router.get("/:id", async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid customer id" });
  try {
    const customer = await Customer.findById(req.params.id);
    return customer ? res.json(customer) : res.status(404).json({ message: "Customer not found" });
  } catch (error) { return res.status(500).json({ message: error.message }); }
});
router.put("/:id", async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid customer id" });
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return customer ? res.json(customer) : res.status(404).json({ message: "Customer not found" });
  } catch (error) { return res.status(400).json({ message: error.message }); }
});
router.delete("/:id", async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid customer id" });
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    return customer ? res.json({ message: "Customer deleted" }) : res.status(404).json({ message: "Customer not found" });
  } catch (error) { return res.status(500).json({ message: error.message }); }
});

export default router;
