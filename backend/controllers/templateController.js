const pool = require('../config/db');

exports.getTemplates = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM templates ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    console.error('Get templates error:', err);
    res.status(500).json({ message: 'Server error while fetching templates.' });
  }
};
