const Testimonial = require('../models/testimonial.model');
const Product = require('../models/product.model');

exports.addTestimonial = async (req, res) => {                  
    const { productId, rating, message } = req.body;
    const product = await Product.findOne({ _id: productId, isDeleted: false });
    if (!product) return res.status(404).json({ error: 'product not found' });
    await Testimonial.create({
        product: product._id, user: req.user._id,
        name: req.user.name, rating, message                    
    });
    res.status(201).json({ message: 'thank you, your review is waiting for approval' });
};

exports.getForProduct = async (req, res) => {                   
    const data = await Testimonial.find({ product: req.params.productId, status: 'Accepted' })
        .select('name rating message createdAt')                
        .sort({ createdAt: -1 });
    res.json({ message: 'testimonials', data });
};

exports.getAll = async (req, res) => {                          
    const filter = req.query.status ? { status: req.query.status } : {};
    const data = await Testimonial.find(filter).populate('product', 'name').sort({ createdAt: -1 });
    res.json({ message: 'testimonials', data });
};

exports.updateStatus = async (req, res) => {                    
    const item = await Testimonial.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'testimonial not found' });
    item.status = req.body.status;
    await item.save();
    res.json({ message: 'status updated', data: item });
};