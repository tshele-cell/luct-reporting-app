const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Get all courses
router.get('/', async (req, res) => {
    try {
        const [courses] = await db.execute(`
            SELECT c.*, u.name as program_leader_name 
            FROM courses c 
            LEFT JOIN users u ON c.program_leader_id = u.id
        `);
        
        res.json({ success: true, data: courses });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching courses' });
    }
});

module.exports = router;