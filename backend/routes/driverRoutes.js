const express = require("express");

const router = express.Router();
const controllers = require("../controllers/driverController");

console.log("Driver Controller:", controllers);

const {
  saveBus,
  startRoute,
  shareLocation,
  updateRoute,
  endRoute,
} = require("../controllers/driverController");

router.post("/saveBus", saveBus);

router.post("/startRoute", startRoute);

router.post("/shareLocation", shareLocation);

router.put("/updateRoute/:id", updateRoute);

router.put("/endRoute/:id", endRoute);

module.exports = router;