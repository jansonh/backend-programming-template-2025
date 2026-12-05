const Ingredient = require('../../../models/ingredientModel');
const { escapeRegex, exactRegex } = require('../../../core/utils');

function sortByName(a, b) {
  const wordA = a.Name.split(' ').length;
  const wordB = b.Name.split(' ').length;

  if (wordA === wordB) {
    return a.Name.localeCompare(b.Name);
  }
  return wordA - wordB;
}

async function createIngredient(data) {
  return Ingredient.create(data);
}

async function getIngredientByName(Name) {
  const ingredients = await Ingredient.find(
    { Name: exactRegex(Name) },
    { _id: 0 }
  );
  return ingredients.sort(sortByName);
}

async function searchIngredientByName(Name) {
  const ingredients = await Ingredient.find(
    { Name: { $regex: escapeRegex(Name), $options: 'i' } },
    { _id: 0 }
  );
  return ingredients.sort(sortByName);
}

async function getIngredientById(IngredientId) {
  return Ingredient.findOne({ IngredientId }, { _id: 0 });
}

async function updateIngredientById(IngredientId, updateData) {
  return Ingredient.findOneAndUpdate({ IngredientId }, updateData, {
    new: true,
    runValidators: true,
    projection: { _id: 0 },
  });
}

async function deleteIngredientById(IngredientId) {
  return Ingredient.findOneAndDelete(
    { IngredientId },
    { projection: { _id: 0 } }
  );
}

async function getAllIngredient(offset, limit) {
  return Ingredient.find({}, { _id: 0 })
    .sort({ IngredientId: 1 })
    .skip(offset)
    .limit(limit)
    .exec();
}

function countAll() {
  return Ingredient.countDocuments();
}

module.exports = {
  createIngredient,
  getIngredientByName,
  searchIngredientByName,
  getIngredientById,
  updateIngredientById,
  deleteIngredientById,
  getAllIngredient,
  countAll,
};
