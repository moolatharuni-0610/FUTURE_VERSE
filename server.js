const express = require('express');
const app = express();

app.use(express.json());

// Simple API
app.get('/api/student', (req, res) => {
    res.json({
        id: 1,
        name: "John",
        branch: "CSE"
    });
});

// POST API
app.post('/api/student', (req, res) => {
    const student = req.body;
    res.json({
        message: "Student added successfully",
        data: student
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});