import express from 'express';
import {
  getBooks,
  getBookById,
  createBook,
  editBookById,
  deleteBookById,
} from './controller.js';

export const router = express.Router();

router.get('/books', getBooks);
router.post('/books', createBook);
router.get('/books/:id', getBookById);
router.put('/books/:id', editBookById);
router.delete('/books/:id', deleteBookById);
