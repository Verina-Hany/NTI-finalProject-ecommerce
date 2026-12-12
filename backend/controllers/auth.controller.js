const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

exports.signup = async (req, res) => {
    const { name, email, phone, password } = req.body;
    const user = await User.create({ name, email, phone, password });
    res.status(201).json({ message: 'user created', data: { _id: user._id, name, email } });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'email and password are required' });
    }
    const user = await User.findOne({ email: email, isDeleted: false });
    if (!user || !(await user.isCorrectPassword(password))) {
        return res.status(401).json({ error: 'email or password is not correct' });
    }
    const token = jwt.sign(
        { _id: user._id, name: user.name, role: user.role },
        process.env.SECRET_KEY,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    res.status(200).json({ message: 'access token', data: token });
};