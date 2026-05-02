import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Student from '../models/students.js';

export const registerUser = async (req, res) => {
	const { name, email, pass } = req.body;

	const exists = await Student.findOne({ email });
	if (exists) {
		return res.json({ message: 'Email already in use' });
	}
	const student = await Student.create({ name, email, pass });
	const user = student.toObject();
	delete user.pass;
	return res.json({ user });
};

export const loginUser = async (req, res) => {
	const { email, pass } = req.body;
	const student = await Student.findOne({ email });
	if (!student) {
		return res.json({ message: 'Invalid' });
	}
	const isMatch = await bcrypt.compare(pass, student.pass);
	if (!isMatch) {
		return res.json({ message: 'Invalid' });
	}
	const token = jwt.sign(
		{ id: student._id, email: student.email },
		"abcdefgh",
		{ expiresIn: '1d' }
	);
	const user = student.toObject();
	delete user.pass;
	return res.json({ token, user });
};

export const profileUser = async (req, res) => {
	const student = await Student.findById(req.user.id).select('-pass');
	if (!student) {
		return res.json({ message: 'User not found' });
	}
	return res.json({ user: student });
};

export const logoutUser =(req, res) => {
	return res.json({ message: 'Logged out' });
};
