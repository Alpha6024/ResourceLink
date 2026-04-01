const router = require("express").Router();
const auth = require("../middleware/auth");
const { createAgreement, getMyAgreements, signAgreement, cancelAgreement } = require("../controllers/agreement");

router.post("/", auth, createAgreement);
router.get("/mine", auth, getMyAgreements);
router.patch("/:id/sign", auth, signAgreement);
router.patch("/:id/cancel", auth, cancelAgreement);

module.exports = router;