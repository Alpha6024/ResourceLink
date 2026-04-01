const router = require("express").Router();
const auth = require("../middleware/auth");
const { getProfile, updateProfile, rateUser } = require("../controllers/user");

router.get("/:id", getProfile);
router.put("/profile", auth, updateProfile);
router.post("/:id/rate", auth, rateUser);

module.exports = router;