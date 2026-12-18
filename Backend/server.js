import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import path from "node:path";
import { fileURLToPath } from "node:url";
import rooms from "./routes/rooms.js";
import customers from "./routes/customers.js";
import bookings from "./routes/bookings.js";
const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json());
app.use(express.static(path.resolve(here, "../Frontend")));
app.use("/api/rooms", rooms);
app.use("/api/customers", customers);
app.use("/api/bookings", bookings);
app.use("/api/booking", bookings);
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
const port = process.env.PORT || 3000;
try {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/Midterm2");
  app.listen(port, () => console.log(`Hotel Room Manager: http://localhost:${port}`));
} catch (error) {
  console.error("Could not connect to MongoDB:", error.message);
  process.exit(1);
}
