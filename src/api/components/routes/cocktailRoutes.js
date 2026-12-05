const express = require('express');

const router = express.Router();
const cocktailController = require('../controllers/cocktailController');

// Semua route diawali /api/cocktails
router.post('/', cocktailController.createCocktail);
router.get('/all', cocktailController.getAllCocktails);
router.get('/search/:Name', cocktailController.getCocktailByName);
router.get('/popular', cocktailController.getPopularCocktails);
router.get('/latest', cocktailController.getLatestCocktail);
router.get('/random', cocktailController.getRandomCocktail);
router.get('/stats', cocktailController.getCocktailStats);
router.get('/alcoholic', cocktailController.getCocktailByAlcoholic);
router.get('/nonalcoholic', cocktailController.getCocktailByNonAlcoholic);
router.get('/list/:type', cocktailController.listValues);
router.get('/filter/ingredients', cocktailController.getCocktailByIngredients);
router.get('/id/:CocktailId', cocktailController.getByCocktailId);
router.get('/letter/:letter', cocktailController.getByFirstLetter);
router.get('/country/:Country', cocktailController.getCountryByName);
router.get('/glass/:Glass', cocktailController.getGlassCocktail);
router.get('/flavour/:Flavour', cocktailController.getCocktailFlavour);
router.get('/category/:Category', cocktailController.getCategoryCocktail);
router.get(
  '/ingredient/:ingredient',
  cocktailController.getCocktailByIngredient
);
router.put('/update/:CocktailId', cocktailController.updateCocktailById);
router.delete('/delete/:CocktailId', cocktailController.deleteCocktailById);

module.exports = router;
