const Order = require('../models/order.model');
const Cart = require('../models/cart.model');
const Product = require('../models/product.model');

const giveBack = (taken) =>                                     
    Promise.all(taken.map(t => Product.updateOne({ _id: t.product }, { $inc: { stock: t.qty } })));

exports.checkout = async (req, res) => {
    const { addressId, phone } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'cart is empty' });

    const addresses = req.user.addresses;
    const address = addressId ? addresses.id(addressId) : (addresses.find(a => a.isDefault) || addresses[0]);
    if (!address) return res.status(400).json({ error: 'please add an address first' });

    const taken = [];                                           
    const items = [];
    for (const item of cart.items) {
        const product = await Product.findOneAndUpdate(         
            { _id: item.product, isDeleted: false, isAvailable: true, stock: { $gte: item.qty } },
            { $inc: { stock: -item.qty } },
            { returnDocument: 'after' }
        );
        if (!product) {                                         
            await giveBack(taken);
            const missing = await Product.findById(item.product).select('name');
            return res.status(400).json({ error: `${missing ? missing.name : 'a product'} is not available in this quantity` });
        }
        taken.push({ product: product._id, qty: item.qty });
        items.push({ product: product._id, name: product.name, qty: item.qty, price: product.price });
    }

    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    let order;
    try {
        order = await Order.create({
            user: req.user._id, items, total,
            addressId: address._id, address: address.details,
            phone: phone || req.user.phone
        });
    } catch (err) {
        await giveBack(taken);                                  
        throw err;
    }
    cart.items = [];                                            
    await cart.save();
    res.status(201).json({ message: 'order placed', data: order });
};

exports.getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }); 
    res.json({ message: 'my orders', data: orders });
};

exports.getAllOrders = async (req, res) => {                    
    const filter = req.query.status ? { status: req.query.status } : {}; 
    const orders = await Order.find(filter)
        .populate('user', 'name email phone')                   
        .sort({ createdAt: -1 });
    res.json({ message: 'orders', data: orders });
};

exports.updateStatus = async (req, res) => {                    
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'order not found' });
    order.status = req.body.status;                             
    await order.save();
    res.json({ message: 'status updated', data: order });
};

exports.cancelMyOrder = async (req, res) => {                   
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id }); 
    if (!order) return res.status(404).json({ error: 'order not found' });
    if (!['Pending', 'Preparing'].includes(order.status)) {
        return res.status(400).json({ error: 'this order can no longer be cancelled' });
    }
    order.status = 'Cancelled by User';
    await order.save();
    res.json({ message: 'order cancelled', data: order });
};