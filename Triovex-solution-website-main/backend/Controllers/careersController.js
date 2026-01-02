// Controllers/careersController.js
const Career = require("../Models/careersModel");
const axios = require("axios");

exports.submitForm = async (req, res) => {
  try {
    // Frontend sends these exact keys
    const {
      firstName,
      email,
      phone,
      position,      // → maps to currentPosition
      experience,
      location,      // → maps to preferredLocation
      message,       // → maps to description
    } = req.body;

    const resumeFile = req.files?.resume?.[0]?.filename || "";
    const portfolioFile = req.files?.portfolio?.[0]?.filename || "";

    // Dynamic base URL (set in .env)
    const baseURL = process.env.BASE_URL || "http://localhost:5000";

    const resumeURL = resumeFile ? `${baseURL}/uploads/${resumeFile}` : "";
    const portfolioURL = portfolioFile ? `${baseURL}/uploads/${portfolioFile}` : "";

    // Save to MongoDB
    const career = new Career({
      firstName,
      email,
      phone,
      currentPosition: position,
      experience,
      preferredLocation: location,
      resume: resumeFile,        // only filename
      portfolio: portfolioFile,
      description: message,
    });

    await career.save();

    // Send to Google Sheet (with full clickable URLs)
    await axios.post(
      "https://script.google.com/macros/s/AKfycbxwdxvB-DwQ80oS5ldGIyRBCgzJBZwx6Ivud708nEmvCtgOv-NKYWc7kHJMPknhOKXE/exec",
      {
        firstName,
        email,
        phone,
        currentPosition: position,
        experience,
        preferredLocation: location,
        resume: resumeURL,
        portfolio: portfolioURL,
        description: message,
      }
    );

    res.status(200).json({ message: "Application submitted successfully!" });
  } catch (error) {
    console.error("Career form error:", error.message);
    res.status(500).json({ error: "Server Error" });
  }
};