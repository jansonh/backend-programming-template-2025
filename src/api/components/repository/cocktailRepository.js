const Cocktail = require('../../../models/cocktailModel');
const { escapeRegex, exactRegex } = require('../../../core/utils');

const INGREDIENT_FIELDS = Array.from(
  { length: 15 },
  (_, i) => `Ingredient${i + 1}`
);

function sortByName(a, b) {
  const wordA = a.Name.split(' ').length;
  const wordB = b.Name.split(' ').length;

  if (wordA === wordB) {
    return a.Name.localeCompare(b.Name);
  }
  return wordA - wordB;
}

async function create(data) {
  return Cocktail.create(data);
}

async function findByName(Name) {
  const cocktail = await Cocktail.find({ Name: exactRegex(Name) }, { _id: 0 });
  return cocktail.sort(sortByName);
}

async function searchByName(Name) {
  const cocktail = await Cocktail.find(
    { Name: { $regex: escapeRegex(Name), $options: 'i' } },
    { _id: 0 }
  );
  return cocktail.sort(sortByName);
}

async function findAllCocktails(offset, limit) {
  return Cocktail.find({}, { _id: 0 })
    .sort({ CocktailId: 1 })
    .skip(offset)
    .limit(limit)
    .exec();
}

async function updateCocktailByCocktailId(CocktailId, updateData) {
  return Cocktail.findOneAndUpdate({ CocktailId }, updateData, {
    new: true,
    runValidators: true,
    projection: { _id: 0 },
  });
}

async function deleteCocktailByCocktailId(CocktailId) {
  return Cocktail.findOneAndDelete({ CocktailId }, { projection: { _id: 0 } });
}

async function findByFirstLetter(letter) {
  return Cocktail.find(
    { Name: { $regex: `^${escapeRegex(letter)}`, $options: 'i' } },
    { _id: 0 }
  ).sort({ Name: 1 });
}

async function findByCocktailId(CocktailId) {
  return Cocktail.findOne({ CocktailId }, { _id: 0 });
}

async function findPopularCocktails() {
  return Cocktail.find({ Popular: true }, { _id: 0 });
}

async function findByCountry(Country, offset, limit) {
  return Cocktail.find({ Country: exactRegex(Country) }, { _id: 0 })
    .skip(offset)
    .limit(limit)
    .exec();
}

async function findByGlass(Glass, offset, limit) {
  return Cocktail.find({ Glass: exactRegex(Glass) }, { _id: 0 })
    .skip(offset)
    .limit(limit)
    .exec();
}

async function findByFlavour(Flavour, offset, limit) {
  return Cocktail.find({ Flavour: exactRegex(Flavour) }, { _id: 0 })
    .skip(offset)
    .limit(limit)
    .exec();
}

async function findAlcoholic(offset, limit) {
  return Cocktail.find({ Alcoholic: true }, { _id: 0 })
    .skip(offset)
    .limit(limit)
    .exec();
}

async function findNonAlcoholic(offset, limit) {
  return Cocktail.find({ Alcoholic: false }, { _id: 0 })
    .skip(offset)
    .limit(limit)
    .exec();
}

async function findLatestCocktail() {
  return Cocktail.find({}, { _id: 0 }).sort({ dateModified: -1 }).limit(10);
}

async function findByCategory(Category) {
  return Cocktail.find({ Category: exactRegex(Category) }, { _id: 0 });
}

async function findRandomCategory() {
  return Cocktail.aggregate([
    { $sample: { size: 1 } },
    { $project: { _id: 0 } },
  ]);
}

/** Cocktail yang mengandung SALAH SATU field Ingredient1..15 = nama bahan. */
async function findByIngredientName(ingredient) {
  const regex = { $regex: escapeRegex(ingredient), $options: 'i' };
  return Cocktail.find(
    { $or: INGREDIENT_FIELDS.map((field) => ({ [field]: regex })) },
    { _id: 0 }
  );
}

/** Cocktail yang mengandung SEMUA bahan di daftar (AND). */
async function findByAllIngredients(ingredients) {
  const conditions = ingredients.map((ingredient) => {
    const regex = { $regex: escapeRegex(ingredient), $options: 'i' };
    return { $or: INGREDIENT_FIELDS.map((field) => ({ [field]: regex })) };
  });
  return Cocktail.find({ $and: conditions }, { _id: 0 });
}

/** Nilai unik sebuah field, tanpa nilai kosong, urut abjad. */
async function listDistinct(field) {
  const values = await Cocktail.distinct(field);
  return values.filter((value) => value).sort((a, b) => a.localeCompare(b));
}

function countAll() {
  return Cocktail.countDocuments();
}

function groupBy(field) {
  const alias = field.toLowerCase();

  return Cocktail.aggregate([
    {
      $group: {
        _id: `$${field}`,
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        [alias]: '$_id',
        count: 1,
        _id: 0,
      },
    },
    {
      $sort: { count: -1 },
    },
  ]);
}

module.exports = {
  create,
  findByName,
  searchByName,
  updateCocktailByCocktailId,
  findAllCocktails,
  findByFirstLetter,
  findByCocktailId,
  findPopularCocktails,
  findByCountry,
  findByGlass,
  findByFlavour,
  findAlcoholic,
  findNonAlcoholic,
  findLatestCocktail,
  findByCategory,
  findRandomCategory,
  deleteCocktailByCocktailId,
  findByIngredientName,
  findByAllIngredients,
  listDistinct,
  countAll,
  groupBy,
};
