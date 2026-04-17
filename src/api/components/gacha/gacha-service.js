const gachaRepository = require('./gacha-repository');
const { errorResponder, errorTypes } = require('../../../core/errors');

async function doGachaPull(userId) {
  const todayPulls = await gachaRepository.countUserPullsToday(userId);
  if (todayPulls >= 5) {
    throw errorResponder(
      errorTypes.UNPROCESSABLE_ENTITY,
      'Anda telah mencapai batas max (5x) hari ini.'
    );
  }

  const availablePrizes = await gachaRepository.getAvailablePrizes();

  const roll = Math.random();
  const isWinner = roll <= 0.4 && availablePrizes.length > 0;

  if (!isWinner) {
    await gachaRepository.recordGachaPull(userId, false);
    return {
      message:
        'Sorry, Anda tidak memenangkan hadiah apapun kali ini. Coba lagi!',
    };
  }

  const randomPrizeIndex = Math.floor(Math.random() * availablePrizes.length);
  const wonPrize = availablePrizes[randomPrizeIndex];

  await gachaRepository.claimPrize(wonPrize.id);
  await gachaRepository.recordGachaPull(userId, true, wonPrize.id);

  return { message: `Selamat! Anda memenangkan: ${wonPrize.name}` };
}

async function getHistory(userId) {
  const history = await gachaRepository.getUserHistory(userId);

  return history.map((log) => ({
    tanggal: log.created_at,
    status: log.is_winner ? 'Win' : 'Lost',
    hadiah: log.is_winner && log.prizeId ? log.prizeId.name : 'None',
  }));
}

async function seedPrizes() {
  return gachaRepository.seedPrizes();
}

async function getPrizesList() {
  const prizes = await gachaRepository.getAllPrizes();

  return prizes.map((prize) => ({
    id: prize.id,
    nama_hadiah: prize.name,
    kuota_total: prize.quota,
    kuota_tersisa: prize.quota - prize.claimed,
  }));
}

function maskName(name) {
  if (!name) return '-';
  if (name.length <= 2) return `${name[0]}*`;

  const firstLetter = name[0];
  const lastLetter = name[name.length - 1];
  const stars = '*'.repeat(name.length - 2);

  return firstLetter + stars + lastLetter;
}

async function getMaskedWinners() {
  const winners = await gachaRepository.getWinnersList();

  return winners.map((log) => ({
    id: log.id,
    pemenang: log.userId ? maskName(log.userId.fullName) : '-',
    hadiah: log.prizeId ? log.prizeId.name : 'Unknown',
    waktu: log.created_at,
  }));
}

module.exports = {
  doGachaPull,
  getHistory,
  seedPrizes,
  getPrizesList,
  getMaskedWinners,
};
