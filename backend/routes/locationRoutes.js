const express = require("express");

const router = express.Router();

const {
  updateLocation,
  getCurrentLocation,
  getLocationHistory,
  deleteLocation,
} = require("../controllers/locationController");

// Update Live Location
router.post("/update", updateLocation);

// Get Current Location
router.get("/current/:busId", getCurrentLocation);

// Get Location History
router.get("/history/:busId", getLocationHistory);

// Delete Location
router.delete("/:id", deleteLocation);

module.exports = router;