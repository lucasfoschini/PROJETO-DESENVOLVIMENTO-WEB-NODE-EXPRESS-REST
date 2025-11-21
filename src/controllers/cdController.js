const CD = require('../models/cd');

exports.list = async (req, res) => {
  try {
    const items = await CD.find().populate('author').sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to list CDs', error: err.message });
  }
};

exports.get = async (req, res) => {
  try {
    const item = await CD.findById(req.params.id).populate('author');
    if (!item) return res.status(404).json({ message: 'CD not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get CD', error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new CD(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create CD', error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await CD.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('author');
    if (!item) return res.status(404).json({ message: 'CD not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update CD', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await CD.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'CD not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete CD', error: err.message });
  }
};
