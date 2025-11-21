const DVD = require('../models/dvd');

exports.list = async (req, res) => {
  try {
    const items = await DVD.find().populate('author').sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to list DVDs', error: err.message });
  }
};

exports.get = async (req, res) => {
  try {
    const item = await DVD.findById(req.params.id).populate('author');
    if (!item) return res.status(404).json({ message: 'DVD not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get DVD', error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new DVD(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create DVD', error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await DVD.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('author');
    if (!item) return res.status(404).json({ message: 'DVD not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update DVD', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await DVD.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'DVD not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete DVD', error: err.message });
  }
};
