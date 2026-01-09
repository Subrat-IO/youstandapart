require("dotenv").config();
const express = require("express");
const cors = require("cors");
const adminAuth = require("./routes/adminAuth");
const requireAdmin = require("./middleware/requireAdmin");

app.use("/adminauth", adminAuth);
app.use("/courses", requireAdmin, courseRoutes);

const connectDB = require("./database/connect");

const authRoutes = require("./routes/auth");
const courseRoute = require("./routes/CourseRoutes.js");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/courses", courseRoute);

const PORT = process.env.PORT || 5000;
connectDB();
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
