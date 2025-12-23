const express = require('express');
const router = express.Router();
const {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  updateBookByIdHandler,
  deleteBookByIdHandler,
} = require('./handler');

router.post('/books', addBookHandler);
router.get('/books', getAllBooksHandler);
router.get('/books/:bookId', getBookByIdHandler); 
router.put('/books/:bookId', updateBookByIdHandler);
router.delete('/books/:bookId', deleteBookByIdHandler);

module.exports = router;