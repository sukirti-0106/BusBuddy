const Bus = require("../models/Bus");
const Route = require("../models/Route");
const Location = require("../models/Location");

// Search buses by source and destination
exports.searchBuses = async (req, res) => {
  try {
    const { source, destination } = req.query;

    if (!source || !destination) {
      return res.status(400).json({
        success: false,
        message: "Source and destination are required",
      });
    }

    const routes = await Route.find({
      source: { $regex: source, $options: "i" },
      destination: { $regex: destination, $options: "i" },
      routeStatus: "started",
    }).populate("busId");

    res.status(200).json({
      success: true,
      count: routes.length,
      data: routes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Show all active buses/routes
exports.getActiveBuses = async (req, res) => {
  try {
    const activeRoutes = await Route.find({
      routeStatus: "started",
    }).populate("busId");

    res.status(200).json({
      success: true,
      count: activeRoutes.length,
      data: activeRoutes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Track bus live location
exports.trackBus = async (req, res) => {
  try {
    const { busId } = req.params;

    const location = await Location.findOne({ busId });

    if (!location) {
      return res.status(404).json({
        success: false,
        message: "Location not found for this bus",
      });
    }

    res.status(200).json({
      success: true,
      data: location,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single bus details
exports.getBusDetails = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.busId);

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }

    res.status(200).json({
      success: true,
      data: bus,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Demo recent searches
exports.getRecentSearches = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: [
        {
          source: "Vaishali",
          destination: "Noida Sector 62",
        },
        {
          source: "Mohan Nagar",
          destination: "Anand Vihar",
        },
      ],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};