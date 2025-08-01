const { readTasks, writeTasks } = require('./model');
let nextId = 1
const initNextId = () => {
  const tasks = readTasks();
  if (tasks.length) nextId = Math.max(...tasks.map(t => t.id)) + 1;
}
   initNextId()
   exports.getAllTasks = (req, res) => {
  res.json(readTasks());
}
   exports.getTasksByTag = (req, res) => {
  const { tag } = req.query;
  const tasks = readTasks().filter(t => t.tag === tag);
  res.json(tasks);
}
    exports.addTask = (req, res) => {
    const { title, description, tag, priority, status } = req.body;
  if (!title || !tag) return res.status(400).json({ error: 'Title and tag required' });

  const newTask = { id: nextId++, title, description, tag, priority, status };
     const tasks = readTasks();
  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
}
exports.updateTask = (req, res) => {
  const id = parseInt(req.params.id);
    const tasks = readTasks();
    const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' })
    tasks[index] = { ...tasks[index], ...req.body }
    writeTasks(tasks);
   res.json(tasks[index]);
}
    exports.deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
    const tasks = readTasks();
     const filtered = tasks.filter(t => t.id !== id);
      if (tasks.length === filtered.length)
        return res.status(404).json({ error: 'Task not found' });
  writeTasks(filtered)
  res.status(204).end()
}