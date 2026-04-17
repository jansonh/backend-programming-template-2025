const gachaRepository = require('./gacha-repository');
const maskName = require('../../../utils/mask-name');

/**
 * Daftar hadiah dan kuotanya
 */
const prizes = [
  { name: 'Emas 10 gram', quota: 1 },
  { name: 'Smartphone X', quota: 5 },
  { name: 'Smartwatch Y', quota: 10 },
  { name: 'Voucher Rp100.000', quota: 100 },
  { name: 'Pulsa Rp50.000', quota: 500 },
];

/**
 * Mengambil hadiah secara random
 */
function randomPrize() {
  const index = Math.floor(Math.random() * prizes.length);
  return prizes[index];
}

/**
 * Logic utama gacha
 */
async function performGacha(userId, userName) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const todayCount = await gachaRepository.countTodayGacha(userId, start);

  if (todayCount >= 5) {
    throw new Error('User has reached daily gacha limit');
  }

  let prize = randomPrize();

  const winnerCount = await gachaRepository.countPrizeWinner(prize.name);

  if (winnerCount >= prize.quota) {
    prize = null;
  }

  return gachaRepository.createGacha(
    userId,
    userName,
    prize ? prize.name : null
  );
}

/**
 * Mengambil histori gacha user
 */
async function getHistory(userId) {
  return gachaRepository.getHistoryByUser(userId);
}

/**
 * Mengambil daftar hadiah dan sisa kuota
 */
async function getPrizeRemaining() {
  const winnerCounts = await Promise.all(
    prizes.map((p) => gachaRepository.countPrizeWinner(p.name))
  );

  const result = prizes.map((prize, i) => ({
    prize: prize.name,
    quota: prize.quota,
    remaining: prize.quota - winnerCounts[i],
  }));

  return result;
}

/**
 * Mengambil daftar pemenang (nama disamarkan)
 */
async function getWinners() {
  const winners = await gachaRepository.getAllWinners();

  return winners.map((w) => ({
    prize: w.prize,
    user: maskName(w.user_name),
  }));
}

module.exports = {
  performGacha,
  getHistory,
  getPrizeRemaining,
  getWinners,
};
