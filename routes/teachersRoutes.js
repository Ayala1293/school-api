const express = require("express");
const router = express.Router();

const {
getTeacher,
getTeacherById,
createTeacher,
updateTeacher,
deleteTeacher
} = require ("../controllers/teacherController")

router.get ("/", getTeacher)
router.get ("/:id", getTeacherById)
router.post("/", createTeacher);
router.put("/:id", updateTeacher);
router.delete("/:id", deleteTeacher);


module.exports = router;