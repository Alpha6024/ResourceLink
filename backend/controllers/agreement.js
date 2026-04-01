const Agreement = require("../models/Agreement");
const Twit = require("../models/Twit");

exports.createAgreement = async (req, res) => {
  try {
    const { twitId, offerer, terms, startDate, endDate } = req.body;
    const agreement = await Agreement.create({
      twit: twitId,
      offerer,
      requester: req.user.id,
      terms,
      startDate,
      endDate,
      requesterSigned: true,
    });
    // Mark twit as matched
    await Twit.findByIdAndUpdate(twitId, {
      status: "matched",
      matchedWith: req.user.id,
    });
    res.status(201).json(agreement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.signAgreement = async (req, res) => {
  try {
    const agreement = await Agreement.findById(req.params.id);
    if (!agreement) return res.status(404).json({ message: "Agreement not found" });

    const isOfferer = agreement.offerer.toString() === req.user.id;
    const isRequester = agreement.requester.toString() === req.user.id;
    if (!isOfferer && !isRequester) return res.status(403).json({ message: "Not authorized" });
    if (agreement.status !== "pending") return res.status(400).json({ message: "Agreement is not pending" });

    if (isOfferer) agreement.offererSigned = true;
    if (isRequester) agreement.requesterSigned = true;

    if (agreement.offererSigned && agreement.requesterSigned) {
      agreement.status = "active";
    }

    await agreement.save();
    res.json(agreement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelAgreement = async (req, res) => {
  try {
    const agreement = await Agreement.findById(req.params.id);
    if (!agreement) return res.status(404).json({ message: "Agreement not found" });

    const isParty = [agreement.offerer, agreement.requester].map(String).includes(req.user.id);
    if (!isParty) return res.status(403).json({ message: "Not authorized" });
    if (agreement.status === "active") return res.status(400).json({ message: "Cannot cancel an active agreement" });

    agreement.status = "cancelled";
    await agreement.save();
    res.json(agreement);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyAgreements = async (req, res) => {
  try {
    const agreements = await Agreement.find({
      $or: [{ offerer: req.user.id }, { requester: req.user.id }],
    })
      .populate("twit", "title resourceCategory type")
      .populate("offerer", "name orgType email")
      .populate("requester", "name orgType email")
      .sort({ createdAt: -1 });
    res.json(agreements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};