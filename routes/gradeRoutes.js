const express = require("express");
const router = express.Router();

const {
  getGrades,
  assignGrade,
  updateGrade,
} = require("../controllers/gradeController");

router.get("/", getGrades);
router.post("/", assignGrade);
router.put("/:id", updateGrade);

module.exports = router;