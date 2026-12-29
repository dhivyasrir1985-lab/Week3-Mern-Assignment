const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const protect = require("../middleware/auth");

const router = express.Router();
router.use(protect);

const validStatuses = ["pending", "in-progress", "completed"];
const validPriorities = ["low", "medium", "high"];

router.get("/", async (req, res, next) => {
  try {
    const filter = { owner: req.user._id };
    if (req.query.status && validStatuses.includes(req.query.status)) filter.status = req.query.status;
    if (req.query.priority && validPriorities.includes(req.query.priority)) filter.priority = req.query.priority;
    if (req.query.search) filter.title = { $regex: String(req.query.search), $options: "i" };
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, description = "", priority = "medium", dueDate = null } = req.body;
    if (!title || !String(title).trim()) return res.status(400).json({ message: "Task title is required." });
    if (!validPriorities.includes(priority)) return res.status(400).json({ message: "Invalid priority." });
    const task = await Task.create({
      title: String(title).trim(), description, priority, dueDate: dueDate || null, owner: req.user._id
    });
    res.status(201).json(task);
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json(task);
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const allowed = ["title", "description", "status", "priority", "dueDate"];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
    if (updates.title !== undefined && !String(updates.title).trim()) {
      return res.status(400).json({ message: "Task title cannot be empty." });
    }
    if (updates.status && !validStatuses.includes(updates.status)) return res.status(400).json({ message: "Invalid status." });
    if (updates.priority && !validPriorities.includes(updates.priority)) return res.status(400).json({ message: "Invalid priority." });
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json(task);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted." });
  } catch (error) { next(error); }
});

module.exports = router;
