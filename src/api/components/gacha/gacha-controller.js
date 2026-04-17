const gachaService = require('./gacha-service');

/**
 * Endpoint untuk melakukan gacha
 */
async function gacha(request, response, next) {
  try {
    const { user_id: userid, user_name: username } = request.body;

    if (!userid || !username) {
      return response.status(400).json({
        message: 'User ID and user name are required',
      });
    }

    const result = await gachaService.performGacha(userid, username);

    if (result.prize) {
      return response.status(200).json({
        message: 'Congratulations',
        prize: result.prize,
      });
    }

    return response.status(200).json({
      message: 'Better luck next time',
    });
  } catch (error) {
    if (error.message.includes('limit')) {
      return response.status(400).json({
        message: error.message,
      });
    }

    return next(error);
  }
}

/**
 * Endpoint untuk melihat histori gacha user
 */
async function history(request, response, next) {
  try {
    const userId = request.params.user_id;

    const data = await gachaService.getHistory(userId);

    return response.status(200).json(data);
  } catch (error) {
    return next(error);
  }
}

/**
 * Endpoint untuk melihat sisa hadiah
 */
async function prizes(request, response, next) {
  try {
    const data = await gachaService.getPrizeRemaining();

    return response.status(200).json(data);
  } catch (error) {
    return next(error);
  }
}

/**
 * Endpoint untuk melihat daftar pemenang
 */
async function winners(request, response, next) {
  try {
    const data = await gachaService.getWinners();

    return response.status(200).json(data);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  gacha,
  history,
  prizes,
  winners,
};
