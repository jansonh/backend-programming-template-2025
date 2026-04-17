const gachaService = require('./gacha-service');
const { errorResponder, errorTypes } = require('../../../core/errors');

async function doGachaPull(request, response, next) {
  try {
    const { userId } = request.body;

    const result = await gachaService.doGachaPull(userId);

    return response.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

async function getHistory(request, response, next) {
  try {
    const { userId } = request.query;

    if (!userId) {
      throw errorResponder(
        errorTypes.UNPROCESSABLE_ENTITY,
        'userId query parameter is required'
      );
    }

    const history = await gachaService.getHistory(userId);

    return response.status(200).json({ history });
  } catch (error) {
    return next(error);
  }
}

async function seedPrizes(request, response, next) {
  try {
    const result = await gachaService.seedPrizes();
    return response.status(200).json({
      message: 'Sukses memasukkan hadiah ke database!',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
}

async function getPrizes(request, response, next) {
  try {
    const prizes = await gachaService.getPrizesList();

    return response.status(200).json({
      message: 'Katalog Hadiah',
      data: prizes,
    });
  } catch (error) {
    return next(error);
  }
}

async function getWinners(request, response, next) {
  try {
    const winners = await gachaService.getMaskedWinners();

    return response.status(200).json({
      message: 'Daftar Pemenang Terbaru Kita!',
      data: winners,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  doGachaPull,
  getHistory,
  seedPrizes,
  getWinners,
  getPrizes,
};
