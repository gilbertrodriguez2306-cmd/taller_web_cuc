const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

// Middleware para leer JSON en requests
app.use(express.json());
// Indicativo para que la app use CORS
app.use(cors());


// Lista de tareas (en memoria, sin base de datos)
let tasks = [
  { id: 1, title: "Estudiar Node.js" },
  { id: 2, title: "Hacer el taller backend" },
];

// ✅ GET /tasks → listar todas las tareas
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ✅ POST /tasks → crear una nueva tarea
app.post("/tasks", (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title, // título viene en el cuerpo del request
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ✅ PUT /tasks/:id → actualizar una tarea por id
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  task.title = req.body.title || task.title;
  res.json(task);
});

// 🚀 Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});