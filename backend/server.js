require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeDB } = require('./db');
const tasksRouter = require('./routes/tasks');
const authRouter = require('./routes/auth');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/tasks', tasksRouter);

// Error handler
app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message || 'Internal Server Error' });
});

// Database connection and server start
initializeDB().then(() => {
  app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
  });
});
