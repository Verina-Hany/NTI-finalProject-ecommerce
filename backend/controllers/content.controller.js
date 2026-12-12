const Faq = require('../models/faq.model');
const Page = require('../models/page.model');
const Setting = require('../models/setting.model');

const PAGES = ['terms', 'privacy', 'copyrights'];               


exports.getFaqs = async (req, res) => {                         
    const data = await Faq.find({ isDeleted: false }).sort({ createdAt: 1 });
    res.json({ message: 'faqs', data });
};

exports.addFaq = async (req, res) => {                         
    const { question, answer } = req.body;
    const data = await Faq.create({ question, answer });
    res.status(201).json({ message: 'faq added', data });
};

exports.updateFaq = async (req, res) => {
    const faq = await Faq.findOne({ _id: req.params.id, isDeleted: false });
    if (!faq) return res.status(404).json({ error: 'faq not found' });
    const { question, answer } = req.body;
    if (question !== undefined) faq.question = question;
    if (answer !== undefined) faq.answer = answer;
    await faq.save();
    res.json({ message: 'faq updated', data: faq });
};

exports.deleteFaq = async (req, res) => {
    const faq = await Faq.findOne({ _id: req.params.id, isDeleted: false });
    if (!faq) return res.status(404).json({ error: 'faq not found' });
    faq.isDeleted = true;
    await faq.save();
    res.json({ message: 'faq deleted' });
};

exports.getPage = async (req, res) => {                        
    const data = await Page.findOne({ slug: req.params.slug });
    if (!data) return res.status(404).json({ error: 'page not found' });
    res.json({ message: 'page', data });
};

exports.savePage = async (req, res) => {                        
    const { slug } = req.params;
    const { title, content } = req.body;
    if (!PAGES.includes(slug)) return res.status(400).json({ error: 'page must be terms, privacy or copyrights' });
    if (!content) return res.status(400).json({ error: 'content is required' });
    const data = await Page.findOneAndUpdate(
        { slug },
        { title: title || slug, content },
        { upsert: true, returnDocument: 'after', runValidators: true }  
    );
    res.json({ message: 'page saved', data });
};


exports.getSocial = async (req, res) => {                       
    const data = (await Setting.findOne()) || {};
    res.json({ message: 'social links', data });
};

exports.saveSocial = async (req, res) => {                      
    const { facebook, instagram, twitter, whatsapp, tiktok } = req.body;
    const data = await Setting.findOneAndUpdate(
        {}, { facebook, instagram, twitter, whatsapp, tiktok },
        { upsert: true, returnDocument: 'after' }
    );
    res.json({ message: 'social links saved', data });
};