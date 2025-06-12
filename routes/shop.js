const express = require('express');
const shopController = require('../controllers/shop');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();


router.get('/', shopController.getIndex);
router.get('/books', shopController.getBooks);
router.get('/books/:bookId', shopController.getBook);

router.get('/cart', authMiddleware.isAuth, shopController.getCart);
router.post('/cart', authMiddleware.isAuth, shopController.postCart);
router.post('/cart-delete-item', authMiddleware.isAuth, shopController.postCartDeleteItem);

router.get('/orders', authMiddleware.isAuth, shopController.getOrders);
router.post('/create-order', authMiddleware.isAuth, shopController.postOrder);

module.exports = router;
