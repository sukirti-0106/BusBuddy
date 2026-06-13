const express = require("express");

const router = express.Router();

const {
  createRoute,
  getRoutes,
  getRouteById,
  updateRoute,
  endRoute,
  deleteRoute,
} = require("../controllers/routeController");

// Create Route
router.post("/create", createRoute);

// Get All Routes
router.get("/", getRoutes);

// Get Single Route
router.get("/:id", getRouteById);

// Update Route
router.put("/:id", updateRoute);

// End Route
router.put("/end/:id", endRoute);

// Delete Route
router.delete("/:id", deleteRoute);

module.exports = router;