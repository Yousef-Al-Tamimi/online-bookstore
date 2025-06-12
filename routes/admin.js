const express = require('express');
const adminController = require('../controllers/admin');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();


router.use(authMiddleware.isAuth, authMiddleware.isAdmin);

router.get('/list-books', adminController.getListBooks);

router.get('/add-book', adminController.getAddBook);

router.post('/add-book', adminController.postAddBook);

router.get('/edit-book/:bookId', adminController.getEditBook);

router.post('/edit-book', adminController.postEditBook);

router.post('/delete-book', adminController.postDeleteBook);

module.exports = router;
