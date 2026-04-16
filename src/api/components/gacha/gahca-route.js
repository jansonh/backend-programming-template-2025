const express = require('express');

const gachaController = require('./gacha-controller');

const route = express.Router();

module.exports = (app) => {
  app.use('/gacha', route);

  // Melakukan percobaan gacha (Maksimal 5x per hari)
  route.post('/attempt', gachaController.handleGacha);

  // Get histori gacha berdasarkan username
  route.get('/history/:username', gachaController.getHistory);

  // Get sisa kuota semua hadiah
  route.get('/quotas', gachaController.getQuotas);

  // Get daftar pemenang (dengan nama disamarkan)
  route.get('/winners', gachaController.getWinners);
};
