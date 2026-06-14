const express = require("express");
const router = express.Router();

const {
  searchBuses,
  getActiveBuses,
  trackBus,
  getBusDetails,
  getRecentSearches,
} = require("../controllers/passengerController");

router.get("/search", searchBuses);
router.get("/active-buses", getActiveBuses);
router.get("/track/:busId", trackBus);
router.get("/bus/:busId", getBusDetails);
router.get("/recent-searches", getRecentSearches);

module.exports = router;