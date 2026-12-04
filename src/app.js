const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({ message: 'DevOps App' }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/items', (req, res) => res.json([{ id: 1, name: 'item-1' }]));
module.exports = app;
