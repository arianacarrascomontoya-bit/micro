const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();
const verifyToken = require('./middlewares/authMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'ariana-compra_pagos',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'pagos', port: 3016 });
});

// API Routes
app.use('/api/pagos', verifyToken, require('./routes/pagos.js')(pool));

app.listen(3016, () => {
  console.log(`pagos microservice running on port 3016`);
});
