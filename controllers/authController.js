const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new student
// @route   POST /api/auth/register
exports.registerStudent = async (req, res) => {
    try {
        const { studentId, name, password } = req.body;

        const studentExists = await Student.findOne({ studentId });
        if (studentExists) {
            return res.status(400).json({ message: 'Student ID already registered' });
        }

        const student = await Student.create({
            studentId,
            name,
            password
        });

        if (student) {
            res.status(201).json({
                _id: student._id,
                studentId: student.studentId,
                name: student.name,
                token: generateToken(student._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid student data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Auth student & get token
// @route   POST /api/auth/login
exports.loginStudent = async (req, res) => {
    try {
        const { studentId, password } = req.body;

        const student = await Student.findOne({ studentId });

        if (student && (await student.matchPassword(password))) {
            res.json({
                _id: student._id,
                studentId: student.studentId,
                name: student.name,
                token: generateToken(student._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid Student ID or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
