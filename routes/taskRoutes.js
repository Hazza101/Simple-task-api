const { tasks, getNextId } = require("../data/taskData.js");
const express = require("express");
const { PostTaskSchema, PatchTaskSchema } = require("../schema/taskSchema.js");

const router = express.Router();

console.log(tasks);

function findTask(id) {
  return tasks.find((task) => task.id == id);
}

router.get("/tasks", (req, res) => {
  res.json(tasks);
});

router.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).send("Invalid task id.");
  }
  const task = tasks.find((task) => task.id == id);
  if (!task) {
    return res.status(404).send("Task not found");
  }
  res.json(task);
});

router.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).send("Invalid task id.");
  }
  const task = findTask(id);
  if (!task) {
    return res.status(404).send("Task not found");
  }

  tasks = tasks.filter((task) => task.id != id);
  res.status(204).send();
});

router.post("/tasks", (req, res) => {
  if (!req.body) {
    return res.status(400).send("No body sent.");
  }
  const result = PostTaskSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).send("Invalid body format");
  }
  const newTask = {
    id: getNextId(),
    ...result.data,
    status: false,
    created_at: Date(),
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

router.patch("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    return res.status(400).send("Invalid task id.");
  }
  const task = findTask(id);
  if (!task) {
    return res.status(404).send("Task not found");
  }
  if (!req.body) {
    return res.status(400).send("No body sent.");
  }
  const result = PatchTaskSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).send("Invalid body format");
  }
  Object.assign(task, result.data);
  res.status(200).json(task);
});

module.exports = {
  router,
};
