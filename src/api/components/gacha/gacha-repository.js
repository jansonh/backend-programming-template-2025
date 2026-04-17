const { Prize, GachaLog } = require('../../../models');

async function countUserPullsToday(userId) {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  return GachaLog.countDocuments({
    userId,
    created_at: { $gte: startOfToday },
  });
}

async function getAvailablePrizes() {
  return Prize.find({ $expr: { $lt: ['$claimed', '$quota'] } });
}

async function recordGachaPull(userId, isWinner, prizeId = null) {
  return GachaLog.create({
    userId,
    is_winner: isWinner,
    prizeId,
  });
}

async function claimPrize(prizeId) {
  return Prize.findByIdAndUpdate(
    prizeId,
    { $inc: { claimed: 1 } },
    { new: true }
  );
}

async function getUserHistory(userId) {
  return GachaLog.find({ userId })
    .sort({ created_at: -1 })
    .populate('prizeId', 'name');
}

async function seedPrizes() {
  const initialPrizes = [
    { name: 'Emas 10 gram', quota: 1 },
    { name: 'Smartphone X', quota: 5 },
    { name: 'Smartwatch Y', quota: 10 },
    { name: 'Voucher Rp100.000', quota: 100 },
    { name: 'Pulsa Rp50.000', quota: 500 },
  ];
  return Prize.insertMany(initialPrizes);
}

async function getAllPrizes() {
  return Prize.find({});
}

async function getWinnersList() {
  return GachaLog.find({ is_winner: true })
    .sort({ created_at: -1 })
    .populate('userId', 'fullName')
    .populate('prizeId', 'name');
}

module.exports = {
  countUserPullsToday,
  getAvailablePrizes,
  recordGachaPull,
  claimPrize,
  getUserHistory,
  seedPrizes,
  getAllPrizes,
  getWinnersList,
};
