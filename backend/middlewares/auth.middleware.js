const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

exports.authenticate = async (req, res, next) => {
    const header = req.headers.authorization;                
    if (!header?.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'no token provided' });
    }
    try {
        const decoded = jwt.verify(header.split(' ')[1], process.env.SECRET_KEY);
        const user = await User.findOne({ _id: decoded._id, isDeleted: false });
        if (!user) return res.status(401).json({ error: 'user not found' });
        req.user = user;                                    
        next();                                              
    } catch (err) {
        res.status(401).json({ error: 'invalid or expired token' });
    }
};