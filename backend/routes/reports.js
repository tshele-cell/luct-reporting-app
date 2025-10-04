const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Get all reports (for testing)
router.get('/', async (req, res) => {
    try {
        const [reports] = await db.execute(`
            SELECT r.*, u.name as lecturer_name, c.class_name, co.course_name 
            FROM reports r 
            JOIN users u ON r.lecturer_id = u.id 
            JOIN classes c ON r.class_id = c.id 
            JOIN courses co ON c.course_id = co.id 
            ORDER BY r.created_at DESC
        `);
        
        res.json({
            success: true,
            data: reports,
            count: reports.length
        });
    } catch (error) {
        console.error('Error fetching reports:', error);
        res.status(500).json({ message: 'Error fetching reports' });
    }
});

// Submit new report (Lecturer)
router.post('/submit', async (req, res) => {
    try {
        const {
            class_id,
            week_of_reporting,
            date_of_lecture,
            actual_students_present,
            scheduled_lecture_time,
            topic_taught,
            learning_outcomes,
            recommendations
        } = req.body;

        // For now, use lecturer_id = 1 (Dr. John Smith)
        const lecturer_id = 1;

        const [result] = await db.execute(
            `INSERT INTO reports (lecturer_id, class_id, week_of_reporting, date_of_lecture, 
             actual_students_present, scheduled_lecture_time, topic_taught, 
             learning_outcomes, recommendations) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [lecturer_id, class_id, week_of_reporting, date_of_lecture, 
             actual_students_present, scheduled_lecture_time, topic_taught, 
             learning_outcomes, recommendations]
        );

        res.json({ 
            success: true,
            message: 'Report submitted successfully!', 
            reportId: result.insertId 
        });
    } catch (error) {
        console.error('Error submitting report:', error);
        res.status(500).json({ message: 'Error submitting report' });
    }
});

// Search reports
router.get('/search', async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.json({ success: true, data: [], message: 'No search query' });
        }

        const [results] = await db.execute(
            `SELECT r.*, u.name as lecturer_name, c.class_name, co.course_name 
             FROM reports r 
             JOIN users u ON r.lecturer_id = u.id 
             JOIN classes c ON r.class_id = c.id 
             JOIN courses co ON c.course_id = co.id 
             WHERE r.topic_taught LIKE ? OR co.course_name LIKE ? OR u.name LIKE ? 
             ORDER BY r.created_at DESC`,
            [`%${q}%`, `%${q}%`, `%${q}%`]
        );

        res.json({
            success: true,
            data: results,
            count: results.length
        });
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ message: 'Error searching reports' });
    }
});

module.exports = router;