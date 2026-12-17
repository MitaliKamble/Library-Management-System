const User = require("../models/User");

const identifyUser = async (req, res, next) => {
  try {
    const userId = req.header("X-User-Id");

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Please select a user",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid user",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid user ID",
      error: error.message,
    });
  }
};

module.exports = identifyUser;
