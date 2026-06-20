const pool = require("../db");

const getStudents = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students");

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM students WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const createStudent = async (req, res) => {
  try {
    const { first_name,last_name, email, date_of_birth, gender,admission_number } = req.body;

    const result = await pool.query(
      "INSERT INTO students (first_name, last_name, email, date_of_birth, gender, admission_number) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [first_name, last_name, email, date_of_birth, gender, admission_number]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, email, date_of_birth, gender, admission_number } = req.body;

    const result = await pool.query(
      "UPDATE students SET first_name = $1, last_name = $2, email = $3, date_of_birth = $4, gender = $5, admission_number = $6 WHERE id = $7 RETURNING *",
      [first_name, last_name, email, date_of_birth, gender, admission_number, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM students WHERE id = $1", [
      id,
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json({
      message: "Student deleted",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

