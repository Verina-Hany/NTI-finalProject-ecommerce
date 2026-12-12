const Cart = require('../models/cart.model');
const Product = require('../models/product.model');

const getCart = async (userId) =>                               
    (await Cart.findOne({ user: userId })) || (await Cart.create({ user: userId, items: [] }));

const validQty = (qty) => Number.isInteger(qty) && qty > 0;

const canBuy = (p) => p && !p.isDeleted && p.isAvailable && p.stock > 0;

const addItem = (cart, product, qty) => {                       
    const item = cart.items.find(i => i.product.equals(product._id));
    if (item) item.qty += qty;
    else cart.items.push({ product: product._id, qty, priceAtAdd: product.price });
};

const show = async (userId) => {                                
    const cart = await getCart(userId);
    await cart.populate('items.product');                       
    const items = cart.items
        .filter(i => i.product && !i.product.isDeleted)
        .map(i => ({
            productId: i.product._id,
            name: i.product.name,
            slug: i.product.slug,
            imgURL: i.product.imgURL,
            qty: i.qty,
            oldPrice: i.priceAtAdd,
            currentPrice: i.product.price,
            isPriceChanged: i.priceAtAdd !== i.product.price,
            inStock: canBuy(i.product)
        }));
    const total = items.reduce((sum, i) => sum + i.currentPrice * i.qty, 0); 
    return { items, total };
};

exports.getMyCart = async (req, res) => {
    res.json({ message: 'cart', data: await show(req.user._id) });
};

exports.addToCart = async (req, res) => {
    const { productId, qty } = req.body;
    if (!validQty(qty)) return res.status(400).json({ error: 'qty must be a whole number above 0' });
    const product = await Product.findById(productId);
    if (!canBuy(product)) return res.status(404).json({ error: 'product is not available' });
    const cart = await getCart(req.user._id);
    addItem(cart, product, qty);
    await cart.save();
    res.status(201).json({ message: 'added to cart', data: await show(req.user._id) });
};

exports.updateQty = async (req, res) => {
    const { qty } = req.body;
    if (!validQty(qty)) return res.status(400).json({ error: 'qty must be a whole number above 0' });
    const cart = await getCart(req.user._id);
    const item = cart.items.find(i => i.product.equals(req.params.productId));
    if (!item) return res.status(404).json({ error: 'item not in cart' });
    item.qty = qty;
    await cart.save();
    res.json({ message: 'cart updated', data: await show(req.user._id) });
};

exports.removeItem = async (req, res) => {
    const cart = await getCart(req.user._id);
    cart.items = cart.items.filter(i => !i.product.equals(req.params.productId));
    await cart.save();
    res.json({ message: 'item removed', data: await show(req.user._id) });
};

exports.mergeCart = async (req, res) => {                       
    const cart = await getCart(req.user._id);
    for (const guest of req.body.items || []) {
        if (!validQty(guest.qty)) continue;                     
        const product = await Product.findById(guest.productId);
        if (canBuy(product)) addItem(cart, product, guest.qty);
    }
    await cart.save();
    res.json({ message: 'carts merged', data: await show(req.user._id) });
};