const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hashedPw = await bcrypt.hash(password, 12);
    const student = new Student({ username, email, password: hashedPw });
    await student.save();
    res.status(201).json({ message: 'Student registered', studentId: student._id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email });
    if (!student || !await bcrypt.compare(password, student.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ studentId: student._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
    res.json({ token, student: { id: student._id, username: student.username, email: student.email } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

