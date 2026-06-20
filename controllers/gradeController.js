const pool = require("../db");

// 1. GET ALL GRADES (Joined with Student names, Admission #s, and Course names)
const getGrades = async (req, res) => {
  try {
    const queryText = `
      SELECT 
        g.id AS grade_id,
        g.class_score,
        g.gpa_letter,
        s.first_name AS student_first,
        s.last_name AS student_last,
        s.admission_number,
        c.course_name,
        c.course_code
      FROM grades g
      LEFT JOIN students s ON g.student_id = s.id
      LEFT JOIN courses c ON g.course_id = c.id
    `;
    const result = await pool.query(queryText);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// 2. ASSIGN / CREATE A GRADE CARD
const assignGrade = async (req, res) => {
  try {
    const { student_id, course_id, class_score } = req.body;

    // Helper logic to dynamically calculate Grade Letter on the backend before insertion
    let gpa_letter = "F";
    if (class_score >= 93) gpa_letter = "A";
    else if (class_score >= 83) gpa_letter = "B";
    else if (class_score >= 73) gpa_letter = "C";
    else if (class_score >= 60) gpa_letter = "D";

    const result = await pool.query(
      "INSERT INTO grades (student_id, course_id, class_score, gpa_letter) VALUES ($1, $2, $3, $4) RETURNING *",
      [student_id, course_id, class_score, gpa_letter]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === '23505') {
      return res.status(400).json({ message: "A grade record already exists for this student in this course." });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// 3. UPDATE AN EXISTING GRADE
const updateGrade = async (req, res) => {
  try {
    const { id } = req.params;
    const { class_score } = req.body;

    // Recalculate letter grade for updates too
    let gpa_letter = "F";
    if (class_score >= 93) gpa_letter = "A";
    else if (class_score >= 83) gpa_letter = "B";
    else if (class_score >= 73) gpa_letter = "C";
    else if (class_score >= 60) gpa_letter = "D";

    const result = await pool.query(
      "UPDATE grades SET class_score = $1, gpa_letter = $2 WHERE id = $3 RETURNING *",
      [class_score, gpa_letter, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Grade record not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getGrades,
  assignGrade,
  updateGrade,
};