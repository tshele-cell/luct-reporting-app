const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Get all users
router.get('/', async (req, res) => {
    try {
        const [users] = await db.execute('SELECT id, name, email, role, faculty FROM users');
        res.json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users' });
    }
});

module.exports = router;