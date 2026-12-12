const Product = require('../models/product.model');
const Category = require('../models/category.model');
const SubCategory = require('../models/subCategory.model');

const visibleFilter = async () => {
    const shown = { isActive: true, isDeleted: false };
    const categories = await Category.find(shown);
    const subs = await SubCategory.find({ ...shown, category: categories.map(c => c._id) });
    const month = new Date().getMonth();                        
    const season = month >= 3 && month <= 8 ? 'summer' : 'winter'; 
    return { isDeleted: false, isAvailable: true, season: [season, 'all'], subCategory: subs.map(s => s._id) };
};

const forUser = (product) => {
    const p = product.toObject();
    p.outOfStock = p.stock === 0;
    if (p.stock > 3) delete p.stock;
    return p;
};

exports.getProducts = async (req, res) => {
    const filter = await visibleFilter();
    const { section, sub, category } = req.query;                         
    if (section === 'new') filter.isNewArrival = true;
    if (section === 'best') filter.isBestSeller = true;
    if (sub) {                                                  
        const found = await SubCategory.findOne({ slug: sub });
        filter.subCategory = filter.subCategory.filter(id => found && id.equals(found._id));
    }
        if (category) {                                          // all products of one category
        const cat = await Category.findOne({ slug: category });
        const subs = cat ? await SubCategory.find({ category: cat._id }) : [];
        filter.subCategory = filter.subCategory.filter(id => subs.some(s => s._id.equals(id)));
    }
    const products = await Product.find(filter);
    res.json({ message: 'products', data: products.map(forUser) });
};

exports.getProduct = async (req, res) => {
    const filter = await visibleFilter();
    const product = await Product.findOne({ ...filter, slug: req.params.slug });
    if (!product) return res.status(404).json({ error: 'product not found' });
    res.json({ message: 'product', data: forUser(product) });
};

exports.addProduct = async (req, res) => {
    const { subCategorySlug, ...info } = req.body;
    const sub = await SubCategory.findOne({ slug: subCategorySlug, isDeleted: false });
    if (!sub) return res.status(404).json({ error: 'subcategory not found' });
    if (req.file) info.imgURL = 'uploads/' + req.file.filename;
    const data = await Product.create({ ...info, subCategory: sub._id });
    res.status(201).json({ message: 'product added', data });
};

exports.updateProduct = async (req, res) => {
    const product = await Product.findOne({ slug: req.params.slug, isDeleted: false });
    if (!product) return res.status(404).json({ error: 'product not found' });
    const { subCategorySlug, ...info } = req.body || {};         // subCategorySlug is not a real field
    product.set(info);
    if (subCategorySlug) {                                      // move the product to another subcategory
        const sub = await SubCategory.findOne({ slug: subCategorySlug, isDeleted: false });
        if (!sub) return res.status(404).json({ error: 'subcategory not found' });
        product.subCategory = sub._id;
    }
    if (req.file) product.imgURL = 'uploads/' + req.file.filename;
    await product.save();
    res.json({ message: 'product updated', data: product });
};

exports.deleteProduct = async (req, res) => {
    const product = await Product.findOne({ slug: req.params.slug, isDeleted: false });
    if (!product) return res.status(404).json({ error: 'product not found' });
    product.isDeleted = true;                                   
    await product.save();
    res.json({ message: 'product deleted' });
};

exports.getAdminProducts = async (req, res) => {                // admin: every product, exact stock
    const data = await Product.find({ isDeleted: false })
        .populate('subCategory', 'name slug')
        .sort({ createdAt: -1 });
    res.json({ message: 'all products', data });
};
