const ContactMessage = require('../models/contactMessage.model');

exports.sendMessage = async (req, res) => {                     
    const { name, email, message } = req.body;
    await ContactMessage.create({ name, email, message });
    res.status(201).json({ message: 'your message was sent' });
};

exports.getMessages = async (req, res) => {                     
    const filter = req.query.seen === 'false' ? { isSeen: false } : {}; 
    const data = await ContactMessage.find(filter).sort({ createdAt: -1 });
    res.json({ message: 'messages', data });
};

exports.markSeen = async (req, res) => {                        
    const item = await ContactMessage.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'message not found' });
    item.isSeen = true;
    await item.save();
    res.json({ message: 'marked as seen', data: item });
};