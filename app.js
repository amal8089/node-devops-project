require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const redis = require('redis');

const app = express();

const PORT = process.env.PORT || 8090;

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Redis connection
const client = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
  }
});

client.connect()
.then(()=> console.log("Redis connected"))
.catch(console.error);

// Routes

app.get('/', (req, res) => {
  res.send("Node DevOps App Running");
});

app.get('/health', (req, res) => {
  res.json({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
