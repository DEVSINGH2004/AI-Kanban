require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const aiRouter = require('./routes/ai.routes');

app.use("/api/ai", aiRouter);
module.exports = app;