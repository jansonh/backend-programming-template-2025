const gachaService = require('./gacha-service');
const { errorResponder, errorTypes } = require('../../../core/errors');

async function handleGacha(request, response, next) {
  try {
    const { username } = request.body;

    if (!username) {
      throw errorResponder(
        errorTypes.UNPROCESSABLE_ENTITY,
        'username is required'
      );
    }

    const result = await gachaService.playGacha(username);

    return response.status(200).json({
      status: 'success',
      reward: result,
    });
  } catch (error) {
    return next(error);
  }
}

async function getHistory(request, response, next) {
  try {
    const { username } = request.params;
    const history = await gachaService.getUserHistory(username);

    return response.status(200).json(history);
  } catch (error) {
    return next(error);
  }
}

// 3. Endpoint Bonus: Sisa Kuota
async function getQuotas(request, response, next) {
  try {
    const quotas = await gachaService.getPrizeQuotas();

    return response.status(200).json(quotas);
  } catch (error) {
    return next(error);
  }
}

// 4. Endpoint Bonus: Daftar Pemenang
async function getWinners(request, response, next) {
  try {
    const winners = await gachaService.getMaskedWinners();

    return response.status(200).json(winners);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  handleGacha,
  getHistory,
  getQuotas,
  getWinners,
};
