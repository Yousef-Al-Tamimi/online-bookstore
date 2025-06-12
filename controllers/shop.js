const Book = require('../models/book');
const Order = require('../models/order');

exports.getIndex = (req, res, next) => {
 
  Book.find()
    .sort({ createdAt: -1 })
    .limit(6)
    .then(books => {
      res.render('shop/index', {
        books: books, 
        title: 'Bookstore',
        path: '/'
      });
    })
    .catch(err => console.log(err));
};


exports.getBooks = (req, res, next) => {
  Book.find()
    .then(books => {
      res.render('shop/books-list', {
        books: books,
        title: 'All Books',
        path: '/books'
      });
    })
    .catch(err => console.log(err));
};

exports.getBook = (req, res, next) => {
  const bookId = req.params.bookId;
  Book.findById(bookId)
    .then(book => {
      res.render('shop/book-detail', {
        book: book,
        title: book.title,
        path: '/books'
      });
    })
    .catch(err => console.log(err));
};

exports.getCart = (req, res, next) => {
    req.user
    .populate('cart.items.bookId')
    .then(user => {
        const books = user.cart.items;
        let totalPrice = 0;
        books.forEach(p => {
            totalPrice += p.quantity * p.bookId.price;
        });
        res.render('shop/cart', {
            path: '/cart',
            title: 'Your Cart',
            books: books,
            totalPrice: totalPrice
        });
    })
    .catch(err => console.log(err));
};

exports.postCart = (req, res, next) => {
  const bookId = req.body.bookId;
  Book.findById(bookId)
    .then(book => {
      return req.user.addToCart(book);
    })
    .then(result => {
      res.redirect('/cart');
    });
};

exports.postCartDeleteItem = (req, res, next) => {
    const bookId = req.body.bookId;
    req.user
        .removeFromCart(bookId)
        .then(result => {
            res.redirect('/cart');
        })
        .catch(err => console.log(err));
};

exports.getOrders = (req, res, next) => {
    Order.find({ 'user.userId': req.user._id })
        .then(orders => {
            res.render('shop/orders', {
                path: '/orders',
                title: 'Your Orders',
                orders: orders
            });
        })
        .catch(err => console.log(err));
};

exports.postOrder = (req, res, next) => {
    req.user
    .populate('cart.items.bookId')
    .then(user => {
        const books = user.cart.items.map(i => {
            return { quantity: i.quantity, book: { ...i.bookId._doc } };
        });
        const order = new Order({
            user: {
                name: req.user.name,
                userId: req.user
            },
            books: books
        });
        return order.save();
    })
    .then(result => {
        return req.user.clearCart();
    })
    .then(() => {
        res.redirect('/orders');
    })
    .catch(err => console.log(err));
};
