const express = require("express");
const router = express.Router();
const {
  getDiaries,
  createDiary,
  getEditDiary,
  updateDiary,
  deleteDiary
} = require("../controllers/diaryController");

router.get("/", getDiaries);
router.post("/diaries", createDiary);
router.get("/diaries/:id/edit", getEditDiary);
router.put("/diaries/:id", updateDiary);
router.delete("/diaries/:id", deleteDiary);

module.exports = router;