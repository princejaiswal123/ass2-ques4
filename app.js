const express = require('express');
  const app = express();
const routes = require('./routes');

app.use(express.json());
   app.use('/', routes)
 app.use((req, res) => {
  res.status(404).send('404 Not Found');
})
const PORT = 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))