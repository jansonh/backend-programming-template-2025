const cocktailRepository = require('../repository/cocktailRepository');

async function createCocktail(data) {
  return cocktailRepository.create(data);
}

async function nameExists(Name) {
  const cocktails = await cocktailRepository.findByName(Name);
  return cocktails.length > 0;
}

async function cocktailIdExists(CocktailId) {
  const cocktail = await cocktailRepository.findByCocktailId(CocktailId);
  return !!cocktail;
}

async function searchCocktailByName(Name) {
  return cocktailRepository.searchByName(Name);
}

async function getAllCocktails(offset, limit) {
  const [data, total] = await Promise.all([
    cocktailRepository.findAllCocktails(offset, limit),
    cocktailRepository.countAll(),
  ]);
  return { total, offset, limit, count: data.length, data };
}

async function updateCocktailByCocktailId(CocktailId, updateData) {
  return cocktailRepository.updateCocktailByCocktailId(CocktailId, updateData);
}

async function deleteCocktailByCocktailId(cocktailId) {
  return cocktailRepository.deleteCocktailByCocktailId(cocktailId);
}

async function findByFirstLetter(letter) {
  return cocktailRepository.findByFirstLetter(letter);
}

async function getByCocktailId(CocktailId) {
  return cocktailRepository.findByCocktailId(CocktailId);
}

async function getPopularCocktails() {
  return cocktailRepository.findPopularCocktails();
}

async function getCocktailsByCountry(Country, offset, limit) {
  return cocktailRepository.findByCountry(Country, offset, limit);
}

async function getCocktailByGlass(Glass, offset, limit) {
  return cocktailRepository.findByGlass(Glass, offset, limit);
}

async function getCocktailFlavour(Flavour, offset, limit) {
  return cocktailRepository.findByFlavour(Flavour, offset, limit);
}

async function getCocktailAlcoholic(offset, limit) {
  return cocktailRepository.findAlcoholic(offset, limit);
}

async function getCocktailNonAlcoholic(offset, limit) {
  return cocktailRepository.findNonAlcoholic(offset, limit);
}

async function getLatestCocktail() {
  return cocktailRepository.findLatestCocktail();
}

async function getCategoryCocktail(Category) {
  return cocktailRepository.findByCategory(Category);
}

async function getRandomCocktail() {
  return cocktailRepository.findRandomCategory();
}

async function findByIngredientName(ingredient) {
  return cocktailRepository.findByIngredientName(ingredient);
}

async function findByAllIngredients(ingredients) {
  return cocktailRepository.findByAllIngredients(ingredients);
}

async function listValues(field) {
  return cocktailRepository.listDistinct(field);
}

async function getCocktailStats() {
  const [total, byCategory, byCountry, byGlass, alcoholStats] =
    await Promise.all([
      cocktailRepository.countAll(),
      cocktailRepository.groupBy('Category'),
      cocktailRepository.groupBy('Country'),
      cocktailRepository.groupBy('Glass'),
      cocktailRepository.groupBy('Alcoholic'),
    ]);

  return {
    total,
    byCategory,
    byCountry,
    byGlass,
    alcoholStats,
  };
}

module.exports = {
  createCocktail,
  searchCocktailByName,
  updateCocktailByCocktailId,
  getAllCocktails,
  findByFirstLetter,
  getByCocktailId,
  getPopularCocktails,
  getCocktailsByCountry,
  getCocktailByGlass,
  getCocktailFlavour,
  getCocktailAlcoholic,
  getCocktailNonAlcoholic,
  nameExists,
  cocktailIdExists,
  getLatestCocktail,
  getCategoryCocktail,
  getRandomCocktail,
  deleteCocktailByCocktailId,
  findByIngredientName,
  findByAllIngredients,
  listValues,
  getCocktailStats,
};
