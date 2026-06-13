const Location = require("../models/Location");

// Update Live Location
exports.updateLocation = async (req, res) => {
  try {
    const {
      busId,
      latitude,
      longitude,
      speed,
      heading,
      accuracy,
    } = req.body;

    const location = await Location.findOneAndUpdate(
      { busId },
      {
        busId,
        latitude,
        longitude,
        speed,
        heading,
        accuracy,
        timestamp: new Date(),
      },
      {
        new: true,
        upsert: true,
      }
    );

    // Socket.IO Real-Time Event
    const io = req.app.get("io");

    if (io) {
      io.emit("bus-location-update", location);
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

// Get Current Location
exports.getCurrentLocation = async (req, res) => {
  try {
    const location = await Location.findOne({
      busId: req.params.busId,
    });

    if (!location) {
      return res.status(404).json({
        success: false,
        message: "Location not found",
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

// Get Location History
exports.getLocationHistory = async (req, res) => {
  try {
    const locations = await Location.find({
      busId: req.params.busId,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: locations.length,
      data: locations,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Location
exports.deleteLocation = async (req, res) => {
  try {
    const location = await Location.findByIdAndDelete(
      req.params.id
    );

    if (!location) {
      return res.status(404).json({
        success: false,
        message: "Location not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Location deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};