const { GachaPrize, GachaHistory } = require('../../../models');

async function getPrizes() {
  return GachaPrize.find({});
}

async function getTodayAttempts(username) {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  return GachaHistory.countDocuments({
    username,
    date: { $gte: startOfDay, $lte: endOfDay },
  });
}

async function createGachaRecord(username, prizeName) {
  return GachaHistory.create({ username, prizeName });
}

async function updatePrizeQuota(prizeId) {
  return GachaPrize.updateOne(
    { _id: prizeId, stock: { $gt: 0 } },
    { $inc: { stock: -1 } }
  );
}

async function getHistoryByUsername(username) {
  return GachaHistory.find({ username }).sort({ date: -1 });
}

async function getWinners() {
  return GachaHistory.find({
    prizeName: { $ne: 'Tidak memenangkan hadiah apapun' },
  }).sort({ date: -1 });
}

module.exports = {
  getPrizes,
  getTodayAttempts,
  createGachaRecord,
  updatePrizeQuota,
  getHistoryByUsername,
  getWinners,
};
