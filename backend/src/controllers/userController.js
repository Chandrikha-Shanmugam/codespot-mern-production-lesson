const User = require("../models/User");

exports.me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("name email role");
    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
};

exports.findUser = async (req, res, next) => {
  try {
    const { email } = req.body ?? {};

    if (
      typeof email !== "string" ||
      !email.trim()
    ) {
      return res.status(400).json({
        message: "Valid email is required"
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select("name email role");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      user
    });
  } catch (error) {
    next(error);
  }
};
