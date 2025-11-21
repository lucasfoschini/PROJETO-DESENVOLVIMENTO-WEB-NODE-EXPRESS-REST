const Book = require('../models/book');

exports.list = async (req, res) => {
  try {
    const items = await Book.find().populate('author').sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to list books', error: err.message });
  }
};

exports.get = async (req, res) => {
  try {
    const item = await Book.findById(req.params.id).populate('author');
    if (!item) return res.status(404).json({ message: 'Book not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Failed to get book', error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new Book(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create book', error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).populate('author');
    if (!item) return res.status(404).json({ message: 'Book not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update book', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Book.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete book', error: err.message });
  }
};
