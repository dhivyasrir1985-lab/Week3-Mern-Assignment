const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const protect = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();
const uploadDir = path.join(__dirname, "../../uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeExt = path.extname(file.originalname).toLowerCase();
    cb(null, `${req.user._id}-${Date.now()}${safeExt}`);
  }
});

const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!allowedTypes.includes(file.mimetype)) return cb(new Error("Only JPG, PNG, WEBP, and GIF images are allowed."));
    cb(null, true);
  }
});

router.post("/", protect, (req, res, next) => {
  upload.single("image")(req, res, async (error) => {
    try {
      if (error) return res.status(400).json({ message: error.message });
      if (!req.file) return res.status(400).json({ message: "Choose an image file first." });
      const imageUrl = `/uploads/${req.file.filename}`;
      await User.findByIdAndUpdate(req.user._id, { avatar: imageUrl });
      res.status(201).json({ message: "Image uploaded successfully.", imageUrl });
    } catch (err) { next(err); }
  });
});

module.exports = router;
