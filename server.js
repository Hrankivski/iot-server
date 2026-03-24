const express = require('express');
const app = express();
// Render сам надасть порт, або використає 8080 локально
const port = process.env.PORT || 8080; 

app.use(express.json());

app.get('/', (req, res) => {
    res.send("<h1>IoT Cloud Server is Running!</h1>");
});

app.post('/api/current', (req, res) => {
    console.log(`[${new Date().toLocaleTimeString()}] Отримано дані:`, req.body);
    res.status(201).json({ status: "success", received: true });
});

app.listen(port, () => {
    console.log(`🚀 Сервер запущено на порту ${port}`);
});