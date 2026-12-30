const express = require('express');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    message: 'DevSecOps Node API is running',
  });
});

app.use('/api/users', usersRouter);

module.exports = app;
