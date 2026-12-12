const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        name: String,                                           
        qty: { type: Number, required: true },
        price: { type: Number, required: true },                
        _id: false
    }],
    addressId: mongoose.Schema.Types.ObjectId,
    address: { type: String, required: true },                  
    phone: { type: String, required: true },                    
    total: { type: Number, required: true },
    status: {
        type: String,
        enum: ['Pending', 'Preparing', 'Shipped', 'Delivered', 'Rejected',
            'Cancelled by Admin', 'Cancelled by User', 'Refund'],
        default: 'Pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);