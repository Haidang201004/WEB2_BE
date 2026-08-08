const Vocab = require('../models/vocabModel');

// GET tất cả
exports.getAllVocabs = async (req, res) => {
  try {
    const vocabs = await Vocab.find();
    res.status(200).json(vocabs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET 1 từ theo id
exports.getVocabById = async (req, res) => {
  try {
    const vocab = await Vocab.findById(req.params.id);
    if (!vocab) return res.status(404).json({ message: 'Vocab not found' });
    res.status(200).json(vocab);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST tạo mới
exports.createVocab = async (req, res) => {
  try {
    const newVocab = new Vocab(req.body);
    const saved = await newVocab.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT cập nhật
exports.updateVocab = async (req, res) => {
  try {
    const updated = await Vocab.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Vocab not found' });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE xoá
exports.deleteVocab = async (req, res) => {
  try {
    const deleted = await Vocab.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Vocab not found' });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};