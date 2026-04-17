const Gacha = require('../../../models');

/**
 * Menyimpan hasil gacha ke database
 */
async function createGacha(userId, userName, prize) {
  return Gacha.create({
    user_id: userId,
    user_name: userName,
    prize,
  });
}

/**
 * Menghitung jumlah gacha user hari ini
 */
async function countTodayGacha(userId, startDate) {
  return Gacha.countDocuments({
    user_id: userId,
    created_at: { $gte: startDate },
  });
}

/**
 * Menghitung jumlah pemenang hadiah tertentu
 */
async function countPrizeWinner(prizeName) {
  return Gacha.countDocuments({
    prize: prizeName,
  });
}

/**
 * Mengambil histori gacha user
 */
async function getHistoryByUser(userId) {
  return Gacha.find({ user_id: userId }).sort({ created_at: -1 });
}

/**
 * Mengambil semua pemenang
 */
async function getAllWinners() {
  return Gacha.find({
    prize: { $ne: null },
  });
}

module.exports = {
  createGacha,
  countTodayGacha,
  countPrizeWinner,
  getHistoryByUser,
  getAllWinners,
};
