const Author = require('../models/author');

exports.list = async (req, res) => {
  try {
    const items = await Author.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to list authors', error: err.message });
  }
};

exports.get = async (req, res) => {
  try {
    const item = await Author.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Author not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get author', error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new Author(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create author', error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Author.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Author not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update author', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Author.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Author not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete author', error: err.message });
  }
};
