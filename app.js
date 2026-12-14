const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoDBSession = require('connect-mongodb-session')(session);
const flash = require('connect-flash');
const User = require('./models/user'); 

const app = express();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mybookstore';
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Successfully connected to the database!");
  })
  .catch(err => console.log('Database connection error:', err));

const sessionStore = new MongoDBSession({
  uri: MONGO_URI,
  collection: 'sessions'
});

app.set('view engine', 'ejs');
app.set('views', 'views'); 

app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, 'public')));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'dev-only-secret',
    resave: false,
    saveUninitialized: false,
    store: sessionStore 
  })
);

app.use(flash());

app.use((req, res, next) => { 
  res.locals.isAuthenticated = req.session.isLoggedIn;
  res.locals.isAdmin = req.session.user ? req.session.user.role === 'admin' : false;
  next();
});

app.use((req, res, next) => {
  if (!req.session.user) {
    return next();
  }
  User.findById(req.session.user._id)
    .then(user => {
      req.user = user;       next();
    })
    .catch(err => console.log(err));
});

const shopRoutes = require('./routes/shop');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const errorController = require('./controllers/errors');

app.use('/admin', adminRoutes);
app.use(shopRoutes);
app.use(authRoutes);
app.use(errorController.get404);

app.listen(8080);
console.log('Server is running on port 8080. Open http://localhost:8080');
