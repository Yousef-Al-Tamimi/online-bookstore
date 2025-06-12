const Book = require('../models/book');

exports.getAddBook = (req, res, next) => {
  res.render('admin/edit-book', { 
    title: 'Add Book',
    path: '/admin/add-book',
    editing: false 
  });
};

exports.postAddBook = (req, res, next) => {
  const { title, author, price, imageUrl, description } = req.body;
  const book = new Book({
    title,
    author,
    price,
    imageUrl,
    description,
    userId: req.user._id 
  });
  book.save()
    .then(result => {
      console.log('Admin created a book');
      res.redirect('/admin/list-books');
    })
    .catch(err => console.log(err));
};


exports.getListBooks = (req, res, next) => {
 
  Book.find({ userId: req.user._id })
    .then(books => {
      res.render('admin/list-books', {
        books: books,
        title: 'Admin Books',
        path: '/admin/list-books'
      });
    })
    .catch(err => console.log(err));
};


exports.getEditBook = (req, res, next) => {
  const bookId = req.params.bookId;
  Book.findById(bookId)
    .then(book => {
      if (!book) {
        return res.redirect('/');
      }
      res.render('admin/edit-book', {
        title: 'Edit Book',
        path: '/admin/edit-book',
        editing: true, 
        book: book
      });
    })
    .catch(err => console.log(err));
};


exports.postEditBook = (req, res, next) => {
  const { bookId, title, author, price, imageUrl, description } = req.body;
  Book.findById(bookId)
    .then(book => {
      if (book.userId.toString() !== req.user._id.toString()) {
        return res.redirect('/');
      }
      book.title = title;
      book.author = author;
      book.price = price;
      book.imageUrl = imageUrl;
      book.description = description;
   
      return book.save().then(result => {
        console.log('UPDATED BOOK!');
        res.redirect('/admin/list-books');
      });
    })
    .catch(err => console.log(err));
};


exports.postDeleteBook = (req, res, next) => {
  const bookId = req.body.bookId;
  Book.deleteOne({ _id: bookId, userId: req.user._id })
    .then(() => {
      console.log('DELETED BOOK');
      res.redirect('/admin/list-books');
    })
    .catch(err => console.log(err));
};
