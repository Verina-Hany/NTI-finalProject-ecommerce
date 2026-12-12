exports.getAddresses = async (req, res) => {
    res.json({ message: 'addresses', data: req.user.addresses });
};

exports.addAddress = async (req, res) => {
    const { details, isDefault } = req.body;
    if (!details) return res.status(400).json({ error: 'details is required' });
    const user = req.user;                                      
    const makeDefault = isDefault === true || user.addresses.length === 0; 
    if (makeDefault) user.addresses.forEach(a => (a.isDefault = false));
    user.addresses.push({ details, isDefault: makeDefault });
    await user.save();
    res.status(201).json({ message: 'address added', data: user.addresses });
};