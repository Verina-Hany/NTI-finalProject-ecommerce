const Category = require('../models/category.model');
const SubCategory = require('../models/subCategory.model');


exports.getCategories = async (req, res) => {
    const filter = { isActive: true, isDeleted: false };
    const categories = await Category.find(filter);
    const subs = await SubCategory.find(filter);
    const data = categories.map(c => ({
        ...c.toObject(),                                         
        subCategories: subs.filter(s => s.category.equals(c._id)) 
    }));
    res.json({ message: 'categories', data });
};


exports.addCategory = async (req, res) => {
    const { name, slug } = req.body;
    const data = await Category.create({ name, slug });
    res.status(201).json({ message: 'category added', data });
};

exports.addSubCategory = async (req, res) => {
    const { name, slug, categorySlug } = req.body;
    const category = await Category.findOne({ slug: categorySlug, isDeleted: false });
    if (!category) return res.status(404).json({ error: 'category not found' });
    const data = await SubCategory.create({ name, slug, category: category._id });
    res.status(201).json({ message: 'subcategory added', data });
};


exports.updateCategory = async (req, res) => {
    const data = await Category.findOne({ slug: req.params.slug, isDeleted: false });
    if (!data) return res.status(404).json({ error: 'category not found' });
    const { name, isActive } = req.body;
    if (name !== undefined) data.name = name;                    
    if (isActive !== undefined) data.isActive = isActive;
    await data.save();
    res.json({ message: 'category updated', data });
};


exports.deleteCategory = async (req, res) => {
    const data = await Category.findOne({ slug: req.params.slug, isDeleted: false });
    if (!data) return res.status(404).json({ error: 'category not found' });
    data.isDeleted = true;
    await data.save();
    res.json({ message: 'category deleted' });
};

exports.getAdminCategories = async (req, res) => {              // admin: also hidden ones
    const categories = await Category.find({ isDeleted: false });
    const subs = await SubCategory.find({ isDeleted: false });
    const data = categories.map(c => ({
        ...c.toObject(),
        subCategories: subs.filter(s => s.category.equals(c._id))
    }));
    res.json({ message: 'all categories', data });
};

exports.updateSubCategory = async (req, res) => {
    const data = await SubCategory.findOne({ slug: req.params.slug, isDeleted: false });
    if (!data) return res.status(404).json({ error: 'subcategory not found' });
    const { name, isActive } = req.body;
    if (name !== undefined) data.name = name;
    if (isActive !== undefined) data.isActive = isActive;
    await data.save();
    res.json({ message: 'subcategory updated', data });
};

exports.deleteSubCategory = async (req, res) => {
    const data = await SubCategory.findOne({ slug: req.params.slug, isDeleted: false });
    if (!data) return res.status(404).json({ error: 'subcategory not found' });
    data.isDeleted = true;                                      // soft delete
    await data.save();
    res.json({ message: 'subcategory deleted' });
};
