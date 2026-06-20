const pool = require("../db");

const getTeacher = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM teachers");

    res.json(result.rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getTeacherById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM teachers WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Teacher not found",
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


const createTeacher = async (req, res) => {
  try {
    const { first_name,last_name, email, department, phone_number } = req.body;

    const result = await pool.query(
      "INSERT INTO teachers (first_name, last_name, email, department, phone_number) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [first_name, last_name, email, department, phone_number]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const {first_name,last_name, email, department, phone_number } = req.body;

    const result = await pool.query(
  "UPDATE teachers SET first_name = $1, last_name = $2, email = $3, department = $4, phone_number = $5 WHERE id = $6 RETURNING *",
  [first_name, last_name, email, department, phone_number, id]
);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Teacher not found",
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

const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM teachers WHERE id = $1", [
      id,
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    res.json({
      message: "Teacher deleted",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};


module.exports ={
  getTeacher,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher


}