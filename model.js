const fs = require('fs');
const path = './tasks.json'
 exports.readTasks = () => JSON.parse(fs.readFileSync(path, 'utf-8'));
  exports.writeTasks = (tasks) => fs.writeFileSync(path, JSON.stringify(tasks, null, 2))