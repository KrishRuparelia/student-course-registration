const express = require('express');
const Enrollment = require('../models/Enrollment');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Course = require('../models/Course');
const router = express.Router();

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Enroll in course
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.user.studentId;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ error: 'Course not found' });

    const enrollment = new Enrollment({ student: studentId, course: courseId });
    await enrollment.save();

    await Student.findByIdAndUpdate(studentId, { $push: { enrollments: enrollment._id } });

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get student enrollments
router.get('/my', authenticateToken, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.studentId }).populate('course');
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

