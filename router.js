const express = require("express");
const router = express.Router();

let tasks = [];
let currentId = 1; 


router.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: currentId++, 
    title,
    description: description || "",
    status: status || "To Do",
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


router.get("/tasks", (req, res) => {
  const { status, search } = req.query;
  let result = tasks;

  if (status) {
    result = result.filter(
      (task) => task.status.toLowerCase() === status.toLowerCase()
    );
  }

  if (search) {
    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(result);
});


router.get("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
});


router.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const { title, description, status } = req.body;

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (status !== undefined) task.status = status;

  res.json(task);
});


router.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const index = tasks.findIndex((t) => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const deletedTask = tasks.splice(index, 1);
  res.json({ message: "Task deleted successfully", deletedTask });
});

module.exports = router;
