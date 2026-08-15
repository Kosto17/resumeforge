const pool = require('../config/db');

// GET all resumes for the logged-in user
exports.getResumes = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, template_id, created_at, updated_at FROM resumes WHERE user_id = ? ORDER BY updated_at DESC',
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error('Get resumes error:', err);
    res.status(500).json({ message: 'Server error while fetching resumes.' });
  }
};

// GET a single resume by id (must belong to the logged-in user)
exports.getResumeById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM resumes WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Resume not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('Get resume error:', err);
    res.status(500).json({ message: 'Server error while fetching resume.' });
  }
};

// CREATE a new resume
exports.createResume = async (req, res) => {
  try {
    const { title, template_id, content } = req.body;
    if (!content) {
      return res.status(400).json({ message: 'Resume content is required.' });
    }

    const [result] = await pool.query(
      'INSERT INTO resumes (user_id, template_id, title, content) VALUES (?, ?, ?, ?)',
      [req.user.id, template_id || null, title || 'Untitled Resume', JSON.stringify(content)]
    );

    res.status(201).json({ message: 'Resume created.', id: result.insertId });
  } catch (err) {
    console.error('Create resume error:', err);
    res.status(500).json({ message: 'Server error while creating resume.' });
  }
};

// UPDATE an existing resume
exports.updateResume = async (req, res) => {
  try {
    const { title, template_id, content } = req.body;

    const [existing] = await pool.query(
      'SELECT id FROM resumes WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Resume not found.' });
    }

    await pool.query(
      'UPDATE resumes SET title = ?, template_id = ?, content = ? WHERE id = ? AND user_id = ?',
      [title || 'Untitled Resume', template_id || null, JSON.stringify(content), req.params.id, req.user.id]
    );

    res.json({ message: 'Resume updated.' });
  } catch (err) {
    console.error('Update resume error:', err);
    res.status(500).json({ message: 'Server error while updating resume.' });
  }
};

// DELETE a resume
exports.deleteResume = async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM resumes WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Resume not found.' });
    }
    res.json({ message: 'Resume deleted.' });
  } catch (err) {
    console.error('Delete resume error:', err);
    res.status(500).json({ message: 'Server error while deleting resume.' });
  }
};
