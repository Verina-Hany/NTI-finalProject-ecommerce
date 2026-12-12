const Order = require('../models/order.model');
const Testimonial = require('../models/testimonial.model');
const ContactMessage = require('../models/contactMessage.model');
const Product = require('../models/product.model');
const NOT_SALES = ['Rejected', 'Cancelled by Admin', 'Cancelled by User', 'Refund']; 

exports.getDashboard = async (req, res) => {
    const [pendingOrders, pendingTestimonials, unseenMessages, lowStock] = await Promise.all([
        Order.countDocuments({ status: 'Pending' }),           
        Testimonial.countDocuments({ status: 'Pending' }),
        ContactMessage.countDocuments({ isSeen: false }),
        Product.find({ isDeleted: false, stock: { $lte: 3 } }).select('name slug stock')
    ]);
    res.json({ message: 'dashboard', data: { pendingOrders, pendingTestimonials, unseenMessages, lowStock } });
};

const summarize = (orders) => {                                 
    let total = 0, itemsSold = 0;
    const days = {};                                            
    const products = {};                                        
    for (const order of orders) {
        const day = order.createdAt.toISOString().slice(0, 10); 
        days[day] = days[day] || { date: day, orders: 0, total: 0 };
        days[day].orders += 1;
        days[day].total += order.total;
        total += order.total;
        for (const item of order.items) {
            itemsSold += item.qty;
            const key = String(item.product);
            products[key] = products[key] || { name: item.name, qty: 0, revenue: 0 };
            products[key].qty += item.qty;
            products[key].revenue += item.price * item.qty;     
        }
    }
    return {
        total, ordersCount: orders.length, itemsSold,
        byDay: Object.values(days).sort((a, b) => a.date.localeCompare(b.date)),
        topProducts: Object.values(products).sort((a, b) => b.qty - a.qty).slice(0, 5)
    };
};

const ordersBetween = (start, end) =>
    Order.find({ createdAt: { $gte: start, $lte: end }, status: { $nin: NOT_SALES } });

exports.getSalesReport = async (req, res) => {
    const start = new Date(req.query.from);                     
    const end = new Date(req.query.to);                         
    if (isNaN(start) || isNaN(end) || start > end) {
        return res.status(400).json({ error: 'send from and to like 2026-12-01 (from must not be after to)' });
    }
    end.setUTCHours(23, 59, 59, 999);                           

    const prevEnd = new Date(start.getTime() - 1);              
    const prevStart = new Date(prevEnd.getTime() - (end - start));

    const current = summarize(await ordersBetween(start, end));
    const previous = summarize(await ordersBetween(prevStart, prevEnd));
    const change = previous.total === 0 ? null
        : Math.round(((current.total - previous.total) / previous.total) * 100); 

    res.json({ message: 'sales report', data: { current, previous: { total: previous.total, ordersCount: previous.ordersCount }, changePercent: change } });
};