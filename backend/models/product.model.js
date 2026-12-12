const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name:{type: String, required: true },
    slug:{type: String, required: true, unique: true },
    desc: String,
    imgURL: String,
    price:{type:Number, required: true, min: 0 },
    stock: {type: Number, required: true, min: 0 },        
    isAvailable:{type:Boolean, default: true },
    season:{type: String, enum:['summer', 'winter', 'all'], default: 'all' },
    subCategory:{type: mongoose.Schema.Types.ObjectId, ref: 'SubCategory', required: true },
    isNewArrival:{type: Boolean, default: false },        
    isBestSeller:{type: Boolean, default: false },        
    isDeleted: {type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);