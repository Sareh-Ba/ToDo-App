const express = require("express");

const app = express();

app.use(express.json());

const todoRoutes = require("./routes/todoRoutes");

// API routes
app.use("/api/todos", todoRoutes);

module.exports = app;