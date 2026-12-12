const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    facebook: String,
    instagram: String,
    twitter: String,
    whatsapp: String,
    tiktok: String
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);