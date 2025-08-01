const express = require('express');
 const router = express.Router()
  const c = require('./controller')

router.get('/tasks', c.getAllTasks);
   router.get('/tasks/filter', c.getTasksByTag);
  router.post('/tasks', c.addTask)
router.put('/tasks/:id', c.updateTask)
router.delete('/tasks/:id', c.deleteTask)
module.exports = router