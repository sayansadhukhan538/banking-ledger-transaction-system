const express = require("express");
require("dotenv").config();

const authRoutes = require("./route/auth.route");

const app = express();
app.use("/api/auth", authRoutes);

module.exports = app;
