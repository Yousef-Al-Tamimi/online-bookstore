
exports.isAuth = (req, res, next) => {
  if (!req.session.isLoggedIn) {
    return res.redirect('/login');
  }
  next();
};

exports.isAdmin = (req, res, next) => {
  if (req.session.user.role !== 'admin') {
    return res.redirect('/');
  }
  next();
};
