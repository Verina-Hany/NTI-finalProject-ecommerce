const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const{connectDB} = require('./config/db.config');
const app =express();
const port = process.env.PORT || 3000;

connectDB();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get('/api/v1/test', (req, res) => {
    res.status(200).json({ message: 'ecommerce API is working' });
});
app.use('/api/v1/auth', require('./routes/auth.route'));
app.use('/api/v1/category',require('./routes/category.route'));
app.use('/api/v1/product',require('./routes/product.route'));
app.use('/api/v1/cart', require('./routes/cart.route'));
app.use('/api/v1/user', require('./routes/user.route'));
app.use('/api/v1/order', require('./routes/order.route'));
app.use('/api/v1/testimonial', require('./routes/testimonial.route'));
app.use('/api/v1/contact', require('./routes/contact.route'));
app.use('/api/v1/content', require('./routes/content.route'));
app.use('/api/v1/admin', require('./routes/admin.route'));
app.use(require('./middlewares/error.middleware')); 
app.listen(port,()=> console.log(`server started at port:${port}`));