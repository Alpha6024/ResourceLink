const router = require("express").Router();
const auth = require("../middleware/auth");
const {
  createTwit, getAllTwits, getTwitById,
  likeTwit, commentOnTwit, updateTwitStatus, deleteTwit,
} = require("../controllers/twit");

router.get("/", getAllTwits);
router.get("/:id", getTwitById);
router.post("/", auth, createTwit);
router.put("/:id/like", auth, likeTwit);
router.post("/:id/comment", auth, commentOnTwit);
router.put("/:id/status", auth, updateTwitStatus);
router.delete("/:id", auth, deleteTwit);

module.exports = router;