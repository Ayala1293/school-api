const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const teachersRoutes = require("./routes/teachersRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const gradeRoutes = require("./routes/gradeRoutes");



const app = express();

app.use(cors());
app.use(express.json());

app.use("/students", studentRoutes);
app.use("/teachers", teachersRoutes);
app.use("/courses", courseRoutes);
app.use("/enrollments", enrollmentRoutes);
app.use("/grades", gradeRoutes);


app.listen(3000, () => {
  console.log("Server running on port 3000");
});