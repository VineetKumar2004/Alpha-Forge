const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const pool = require('../db/connection');

// POST /api/applications - Submit an application
router.post('/', [
  body('name_email').notEmpty(),
  body('timezone').notEmpty(),
  body('social_media').notEmpty(),
  body('years_experience').notEmpty(),
  body('work_experience').notEmpty(),
  body('technical_projects').notEmpty(),
  body('work_links').notEmpty(),
  body('ai_native').notEmpty(),
  body('financial_markets').notEmpty(),
  body('stand_out').notEmpty(),
  body('why_work_with_us').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const {
    name_email, timezone, social_media, years_experience,
    work_experience, technical_projects, work_links,
    ai_native, financial_markets, stand_out, why_work_with_us
  } = req.body;

  try {
    const [result] = await pool.execute(
      `INSERT INTO applications (
        name_email, timezone, social_media, years_experience,
        work_experience, technical_projects, work_links,
        ai_native, financial_markets, stand_out, why_work_with_us
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name_email, timezone, social_media, years_experience,
        work_experience, technical_projects, work_links,
        ai_native, financial_markets, stand_out, why_work_with_us
      ]
    );

    res.status(201).json({ message: 'Application submitted successfully', id: result.insertId });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/applications - Get all applications (Admin)
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM applications ORDER BY submitted_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
