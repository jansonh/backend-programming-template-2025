const express = require('express');

const gachaRoute = require('./components/gacha/gacha-route');
const books = require('./components/books/books-route');
const users = require('./components/users/users-route');

module.exports = () => {
  const app = express.Router();

  gachaRoute(app);
  books(app);
  users(app);

  return app;
};
