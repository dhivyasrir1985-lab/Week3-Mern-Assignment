const express = require("express");
const User = require("../models/User");
const Task = require("../models/Task");
const protect = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// Demo REST endpoint: returns public user fields only.
router.get("/", async (req, res, next) => {
  try {
    const users = await User.find().select("name email avatar createdAt");
    res.json(users);
  } catch (error) { next(error); }
});

router.get("/me", (req, res) => {
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    avatar: req.user.avatar || ""
  });
});

router.put("/me", async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    if (name.length < 2) return res.status(400).json({ message: "Name must contain at least 2 characters." });
    req.user.name = name;
    await req.user.save();
    res.json({ id: req.user._id, name: req.user.name, email: req.user.email, avatar: req.user.avatar || "" });
  } catch (error) { next(error); }
});

router.delete("/me", async (req, res, next) => {
  try {
    await Task.deleteMany({ owner: req.user._id });
    await req.user.deleteOne();
    res.json({ message: "Account and associated tasks deleted." });
  } catch (error) { next(error); }
});

module.exports = router;
