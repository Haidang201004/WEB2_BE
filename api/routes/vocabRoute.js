const express = require('express');
const router = express.Router();

const {
  getAllVocabs,
  getVocabById,
  createVocab,
  updateVocab,
  deleteVocab
} = require('../controllers/vocabController');

router.get('/', getAllVocabs);
router.get('/:id', getVocabById);
router.post('/', createVocab);      // <- chắc chắn là router.post, không phải app.post
router.put('/:id', updateVocab);
router.delete('/:id', deleteVocab);

module.exports = router;