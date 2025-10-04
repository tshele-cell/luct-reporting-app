const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Get all classes
router.get('/', async (req, res) => {
    try {
        const [classes] = await db.execute(`
            SELECT cl.*, c.course_name, c.course_code 
            FROM classes cl 
            JOIN courses c ON cl.course_id = c.id
        `);
        
        res.json({ success: true, data: classes });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching classes' });
    }
});

module.exports = router;