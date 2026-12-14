# Online Bookstore

A full-stack bookstore web app built with **Node.js, Express and MongoDB**, following the **MVC** pattern. Users can browse books, add them to a cart and place orders. Admins manage the catalogue from a protected admin panel.

## Features

**Shop**
- Home page with the latest books, a full book list and a page for each book
- Shopping cart: add books (adding the same book again increases its quantity), remove items and see the total price
- Place an order from the cart and view your order history

**Accounts**
- Register and log in, with passwords hashed using **bcrypt**
- Sessions stored in MongoDB (`express-session` + `connect-mongodb-session`)
- Error messages shown with flash messages (for example, "email already exists")

**Admin panel** (`/admin`)
- Add, edit and delete books
- Protected by middleware: only logged-in users with the `admin` role can open it

## Tech

| Layer | Tools |
|---|---|
| Back end | Node.js, Express |
| Database | MongoDB, Mongoose |
| Views | EJS templates with shared partials |
| Auth | express-session, bcryptjs, connect-flash |

## Project structure

```
app.js              App setup: database, sessions, middleware, routes
seed.js             Creates the first admin account
models/             Mongoose models: User (with cart methods), Book, Order
controllers/        Logic for shop, auth, admin and error pages
routes/             Shop, auth and admin routes
middleware/         isAuth and isAdmin route guards
views/              EJS pages and partials
public/             Static files
```

## Run locally

You need **Node.js** and **MongoDB** running on `localhost:27017`.

```bash
npm install
node seed.js     # creates the demo admin account
npm start        # http://localhost:8080
```

Demo admin login: `admin@bookstore.test` / `admin123`

Optional environment variables: `MONGO_URI`, `SESSION_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`.
