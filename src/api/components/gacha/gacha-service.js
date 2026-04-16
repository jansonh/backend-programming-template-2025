const gachaRepository = require('./gacha-repository');

async function playGacha(username) {
  const attempts = await gachaRepository.getTodayAttempts(username);
  if (attempts >= 5) {
    throw new Error('Daily quota exceeded (Max 5 times)');
  }

  const availablePrizes = await gachaRepository.getPrizes();
  const validPrizes = availablePrizes.filter((p) => p.stock > 0);

  const prizeRates = [
    { name: 'Emas 10 gram', rate: 1.0 },
    { name: 'Smartphone X', rate: 4.0 },
    { name: 'Smartwatch Y', rate: 10.0 },
    { name: 'Voucher Rp100.000', rate: 20.0 },
    { name: 'Pulsa Rp50.000', rate: 25.0 },
  ];

  const randomValue = Math.random() * 100;
  let cumulativeRate = 0;
  let targetPrizeName = null;

  for (const prize of prizeRates) {
    cumulativeRate += prize.rate;
    if (randomValue < cumulativeRate) {
      targetPrizeName = prize.name;
      break;
    }
  }

  let wonPrize = null;
  let resultName = 'Tidak memenangkan hadiah apapun';

  if (targetPrizeName) {
    wonPrize = validPrizes.find((p) => p.name === targetPrizeName);
  }

  if (wonPrize) {
    await gachaRepository.updatePrizeQuota(wonPrize._id);
    resultName = wonPrize.name;
  }

  await gachaRepository.createGachaRecord(username, resultName);

  return resultName;
}

// Fungsi ini formatnya dibuat 100% identik dengan gaya 'books-service'
async function getUserHistory(username) {
  return gachaRepository.getHistoryByUsername(username);
}

async function getPrizeQuotas() {
  const prizes = await gachaRepository.getPrizes();

  return prizes.map((p) => ({
    nama_hadiah: p.name,
    kuota_awal: p.quota,
    sisa_kuota: p.stock,
  }));
}

async function getMaskedWinners() {
  const winners = await gachaRepository.getWinners();

  const maskName = (name) => {
    if (!name) return '***';
    if (name.length <= 2) return `${name[0]}*`;

    const firstChar = name[0];
    const lastChar = name[name.length - 1];
    const middleStars = '*'.repeat(name.length - 2);

    return firstChar + middleStars + lastChar;
  };

  return winners.map((w) => ({
    pemenang: maskName(w.username),
    hadiah: w.prizeName,
    tanggal: w.date,
  }));
}

module.exports = {
  playGacha,
  getUserHistory,
  getPrizeQuotas,
  getMaskedWinners,
};
