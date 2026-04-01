const Twit = require("../models/Twit");

exports.createTwit = async (req, res) => {
  try {
    const twit = await Twit.create({ ...req.body, author: req.user.id });
    await twit.populate("author", "name orgType avatar trusted rating");
    res.status(201).json(twit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllTwits = async (req, res) => {
  try {
    const { type, category, sdg, status, search } = req.query;
    let filter = {};
    if (type) filter.type = type;
    if (category) filter.resourceCategory = category;
    if (sdg) filter.sdgTags = { $in: [sdg] };
    if (status) filter.status = status;
    if (search) filter.title = { $regex: search, $options: "i" };

    const twits = await Twit.find(filter)
      .populate("author", "name orgType avatar trusted rating")
      .sort({ createdAt: -1 });
    res.json(twits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTwitById = async (req, res) => {
  try {
    const twit = await Twit.findById(req.params.id)
      .populate("author", "name orgType avatar trusted rating bio")
      .populate("comments.user", "name avatar");
    if (!twit) return res.status(404).json({ message: "Twit not found" });
    res.json(twit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.likeTwit = async (req, res) => {
  try {
    const twit = await Twit.findById(req.params.id);
    const idx = twit.likes.indexOf(req.user.id);
    if (idx === -1) twit.likes.push(req.user.id);
    else twit.likes.splice(idx, 1);
    await twit.save();
    res.json({ likes: twit.likes.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.commentOnTwit = async (req, res) => {
  try {
    const twit = await Twit.findById(req.params.id);
    twit.comments.push({ user: req.user.id, text: req.body.text });
    await twit.save();
    await twit.populate("comments.user", "name avatar");
    res.json(twit.comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTwitStatus = async (req, res) => {
  try {
    const twit = await Twit.findById(req.params.id);
    if (twit.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });
    twit.status = req.body.status;
    if (req.body.matchedWith) twit.matchedWith = req.body.matchedWith;
    await twit.save();
    res.json(twit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTwit = async (req, res) => {
  try {
    const twit = await Twit.findById(req.params.id);
    if (twit.author.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });
    await twit.deleteOne();
    res.json({ message: "Twit deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};