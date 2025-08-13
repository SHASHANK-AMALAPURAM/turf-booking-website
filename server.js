const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000; // ✅


// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '22981a0503@shashank',
    database: 'turf_booking'
});

db.connect(err => {
    if (err) {
        console.error('❌ Database connection error:', err);
        return;
    }
    console.log('✅ Connected to MySQL Database!');
});

// Handle booking POST request
app.post('/bookings', (req, res) => {
    const { name, email, date, timeSlot, branch, price } = req.body;

    const query = `INSERT INTO bookings (name, email, date, timeSlot, branch, price) VALUES (?, ?, ?, ?, ?, ?)`;
    db.query(query, [name, email, date, timeSlot, branch, price], (err, result) => {
        if (err) {
            console.error('❌ Insert failed:', err);
            return res.status(500).send('Server error');
        }
        res.send('Booking saved successfully!');
    });
});


app.get('/bookings', (req, res) => {
    const sql = 'SELECT * FROM bookings ORDER BY id DESC';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching bookings:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.status(200).json(results); // Send array of bookings
    });
});


// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
