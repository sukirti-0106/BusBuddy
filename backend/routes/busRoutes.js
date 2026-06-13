const express = require("express");

const router = express.Router();

const {
  createBus,
  getAllBuses,
  getBusById,
  updateBus,
  deleteBus,
} = require("../controllers/busController");

// Create Bus
router.post("/create", createBus);

// Get All Buses
router.get("/", getAllBuses);

// Get Single Bus
router.get("/:id", getBusById);

// Update Bus
router.put("/:id", updateBus);

// Delete Bus
router.delete("/:id", deleteBus);

module.exports = router;