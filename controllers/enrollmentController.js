const pool = require("../db");

// 1. GET ALL ENROLLMENTS (Joined with Student and Course details)
const getEnrollments = async (req, res) => {
  try {
    const queryText = `
      SELECT 
        e.id AS enrollment_id,
        e.enrollment_date,
        s.first_name AS student_first,
        s.last_name AS student_last,
        s.admission_number,
        c.course_name,
        c.course_code
      FROM enrollments e
      LEFT JOIN students s ON e.student_id = s.id
      LEFT JOIN courses c ON e.course_id = c.id
    `;
    const result = await pool.query(queryText);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// 2. CREATE A NEW ENROLLMENT
const createEnrollment = async (req, res) => {
  try {
    const { student_id, course_id, enrollment_date } = req.body;

    const result = await pool.query(
      "INSERT INTO enrollments (student_id, course_id, enrollment_date) VALUES ($1, $2, $3) RETURNING *",
      [student_id, course_id, enrollment_date]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === '23505') { // PostgreSQL unique violation error code
      return res.status(400).json({ message: "Student is already enrolled in this course." });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// 3. REVOKE ACCESS / DELETE ENROLLMENT
const deleteEnrollment = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM enrollments WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Enrollment record not found" });
    }
    res.json({ message: "Enrollment revoked successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getEnrollments,
  createEnrollment,
  deleteEnrollment,
};