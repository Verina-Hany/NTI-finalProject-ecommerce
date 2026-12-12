const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name:{ type: String, required: true },
    email:{ type: String, required: true, unique: true },   
    phone:{ type: String, required: true },
    password:{ type: String, required: true },
    role:{ type: String, enum: ['admin', 'user'], default: 'user' },
    addresses: [{                                            
        details: String,
        isDefault: { type: Boolean, default: false }
    }],
    isDeleted: { type: Boolean, default: false }             
}, { timestamps: true });                                   

userSchema.pre('save', async function () {                   
    if (this.isModified('password')) {                       
        this.password = await bcrypt.hash(this.password, 13);
    }
});

userSchema.methods.isCorrectPassword = async function (inputPassword) { 
    return await bcrypt.compare(inputPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);