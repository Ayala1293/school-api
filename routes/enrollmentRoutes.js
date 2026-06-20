const express = require("express");
const router = express.Router();

const {
  getEnrollments,
  createEnrollment,
  deleteEnrollment,
} = require("../controllers/enrollmentController");

router.get("/", getEnrollments);
router.post("/", createEnrollment);
router.delete("/:id", deleteEnrollment);

module.exports = router;