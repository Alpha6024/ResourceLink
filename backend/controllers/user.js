const User = require("../models/User");
const Twit = require("../models/Twit");

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    const twits = await Twit.find({ author: req.params.id }).sort({ createdAt: -1 });
    res.json({ user, twits });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, bio, orgType, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, bio, orgType, avatar },
      { new: true }
    ).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.rateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    const { rating } = req.body; // 1-5
    const newTotal = user.rating * user.ratingCount + rating;
    user.ratingCount += 1;
    user.rating = newTotal / user.ratingCount;
    if (user.ratingCount >= 5 && user.rating >= 4) user.trusted = true;
    await user.save();
    res.json({ rating: user.rating, ratingCount: user.ratingCount, trusted: user.trusted });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};