
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({
  path: require("path").join(__dirname, ".env")
});

const medicineRoutes = require("./routes/medicineRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/medicines", medicineRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Medicine Reminder API is running");
});

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 15000
})
.then(() => {
  console.log("MongoDB Connected Successfully");

  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
})
.catch((error) => {
  console.log("MongoDB Connection Error:", error.message);

  if (error.reason && error.reason.servers) {
    error.reason.servers.forEach((server, address) => {
      console.log("Server:", address);
      console.log("Error:", server.error?.message || "No detailed error");
    });
  }
});