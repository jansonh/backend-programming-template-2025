const express = require('express');
const gachaController = require('./gacha-controller');

const route = express.Router();

module.exports = (app) => {
  app.use('/gacha', route);
  // melakukan gacha
  route.post('/', gachaController.gacha);
  // histori gacha
  route.get('/history/:user_id', gachaController.history);
  // hadiah yang tersisa
  route.get('/prizes', gachaController.prizes);
  // daftar pemenang
  route.get('/winners', gachaController.winners);
};
