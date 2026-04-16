const express = require('express');

const books = require('./components/books/books-route');
const users = require('./components/users/users-route');
const gacha = require('./components/gacha/gahca-route'); // Pastikan ejaan file ini sesuai dengan yang ada di foldermu

module.exports = () => {
  const app = express.Router();

  books(app);
  users(app);
  gacha(app);

  return app;
};
