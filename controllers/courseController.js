const pool = require("../db");

// 1. GET ALL COURSES (With Instructor Details Joined)
const getCourses = async (req, res) => {
  try {
    const queryText = `
      SELECT c.*, t.first_name AS instructor_first, t.last_name AS instructor_last 
      FROM courses c
      LEFT JOIN teachers t ON c.instructor_id = t.id
    `;
    const result = await pool.query(queryText);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// 2. GET SINGLE COURSE BY ID
const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM courses WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// 3. CREATE NEW COURSE
const createCourse = async (req, res) => {
  try {
    const { course_name, course_code, course_description, instructor_id } = req.body;

    const result = await pool.query(
      "INSERT INTO courses (course_name, course_code, course_description, instructor_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [course_name, course_code, course_description, instructor_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// 4. UPDATE COURSE
const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const { course_name, course_code, course_description, instructor_id } = req.body;

    const result = await pool.query(
      "UPDATE courses SET course_name = $1, course_code = $2, course_description = $3, instructor_id = $4 WHERE id = $5 RETURNING *",
      [course_name, course_code, course_description, instructor_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// 5. DELETE COURSE
const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM courses WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};