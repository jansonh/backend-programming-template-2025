const ingredientRepository = require('../repository/ingredientRepository');

async function createIngredient(data) {
  return ingredientRepository.createIngredient(data);
}

async function ingredientNameExists(Name) {
  const ingredients = await ingredientRepository.getIngredientByName(Name);
  return ingredients.length > 0;
}

async function ingredientIdExists(IngredientId) {
  const ingredient = await ingredientRepository.getIngredientById(IngredientId);
  return !!ingredient;
}

async function searchIngredientByName(Name) {
  return ingredientRepository.searchIngredientByName(Name);
}

async function updateIngredientById(IngredientId, updateData) {
  return ingredientRepository.updateIngredientById(IngredientId, updateData);
}

async function deleteIngredientById(IngredientId) {
  return ingredientRepository.deleteIngredientById(IngredientId);
}

async function getIngredientById(IngredientId) {
  return ingredientRepository.getIngredientById(IngredientId);
}

async function getAllIngredient(offset, limit) {
  const [data, total] = await Promise.all([
    ingredientRepository.getAllIngredient(offset, limit),
    ingredientRepository.countAll(),
  ]);
  return { total, offset, limit, count: data.length, data };
}

module.exports = {
  createIngredient,
  ingredientNameExists,
  ingredientIdExists,
  searchIngredientByName,
  updateIngredientById,
  deleteIngredientById,
  getIngredientById,
  getAllIngredient,
};
