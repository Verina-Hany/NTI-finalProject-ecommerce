module.exports = (err, req, res, next) => {
    console.log(err);
    if (err.code === 11000) return res.status(400).json({ error: 'this value already exists' });
    if (err.name === 'ValidationError') return res.status(400).json({ error: err.message });
    if (err.name === 'CastError') return res.status(400).json({ error: 'invalid id' });
    res.status(err.status || 500).json({ error: 'something went wrong' });
};