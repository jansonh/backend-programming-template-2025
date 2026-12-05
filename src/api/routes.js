const express = require('express');

const cocktailRoutes = require('./components/routes/cocktailRoutes');
const ingredientRoutes = require('./components/routes/ingredientRoutes');

module.exports = () => {
  const app = express.Router();

  // ingredientRoutes harus lebih dulu: /cocktails/ingredient/all tidak boleh
  // tertangkap oleh /cocktails/ingredient/:ingredient milik cocktailRoutes.
  app.use('/cocktails', ingredientRoutes);
  app.use('/cocktails', cocktailRoutes);

  return app;
};
