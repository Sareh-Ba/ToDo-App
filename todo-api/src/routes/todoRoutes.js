const express = require("express");
const router = express.Router();

const controller = require("../controllers/todoController");

// Get all todos
router.get("/", controller.getTodos);

// Create todo
router.post("/", controller.createTodo);

// Update todo
router.put("/:id", controller.updateTodo);

// Delete todo
router.delete("/:id", controller.deleteTodo);

module.exports = router;