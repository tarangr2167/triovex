// Routes/careersRoute.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const careerController = require("../Controllers/careersController");

// Serve uploaded files
router.use("/uploads", express.static(path.join(__dirname, "../uploads")));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    cb(null, Date.now() + "-" + safeName);
  },
});

const upload = multer({ storage });

router.get("/", (req, res) => {
  res.render("form");
});

router.post(
  "/submit",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "portfolio", maxCount: 1 },
  ]),
  careerController.submitForm
);

module.exports = router;