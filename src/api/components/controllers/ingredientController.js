const ingredientService = require('../service/ingredientService');
const { errorResponder, errorTypes } = require('../../../core/error');
const { parseId, getPagination, nowString } = require('../../../core/utils');

const MIN_ID = 1;
const MAX_ID = 1000;
const ID_LABEL = 'IngredientId';

function requireBody(body) {
  if (!body || Object.keys(body).length === 0) {
    throw errorResponder(errorTypes.EMPTY_BODY, 'Request body is empty');
  }
}

function ingredientNotFound() {
  return errorResponder(errorTypes.NOT_FOUND, 'Ingredient not found');
}

async function createIngredient(req, res, next) {
  try {
    requireBody(req.body);
    const { Name } = req.body;
    if (!Name) {
      throw errorResponder(errorTypes.VALIDATION, 'Name is required');
    }
    const IngredientId = parseId(
      req.body.IngredientId,
      ID_LABEL,
      MIN_ID,
      MAX_ID
    );
    if (await ingredientService.ingredientNameExists(Name)) {
      throw errorResponder(
        errorTypes.NAME_ALREADY_TAKEN,
        'Name already exists'
      );
    }
    if (await ingredientService.ingredientIdExists(IngredientId)) {
      throw errorResponder(
        errorTypes.ID_ALREADY_TAKEN,
        'IngredientId already exists'
      );
    }
    const newIngredient = await ingredientService.createIngredient({
      ...req.body,
      IngredientId,
      dateModified: nowString(),
    });
    return res.status(201).json(newIngredient);
  } catch (error) {
    return next(error);
  }
}

async function updateIngredientById(req, res, next) {
  try {
    const IngredientId = parseId(
      req.params.IngredientId,
      ID_LABEL,
      MIN_ID,
      MAX_ID
    );
    requireBody(req.body);
    const updateData = { ...req.body };
    if ('IngredientId' in updateData) {
      if (Number(updateData.IngredientId) !== IngredientId) {
        throw errorResponder(
          errorTypes.VALIDATION,
          'IngredientId cannot be changed'
        );
      }
      delete updateData.IngredientId;
    }
    // eslint-disable-next-line no-underscore-dangle
    delete updateData._id;
    updateData.dateModified = nowString();

    const updated = await ingredientService.updateIngredientById(
      IngredientId,
      updateData
    );
    if (!updated) {
      throw ingredientNotFound();
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

async function deleteIngredientById(req, res, next) {
  try {
    const IngredientId = parseId(
      req.params.IngredientId,
      ID_LABEL,
      MIN_ID,
      MAX_ID
    );
    const deleted = await ingredientService.deleteIngredientById(IngredientId);
    if (!deleted) {
      throw ingredientNotFound();
    }
    res.json(deleted);
  } catch (error) {
    next(error);
  }
}

async function getIngredientByName(req, res, next) {
  try {
    const ingredients = await ingredientService.searchIngredientByName(
      req.params.IngredientName
    );
    if (ingredients.length === 0) {
      throw ingredientNotFound();
    }
    res.json(ingredients);
  } catch (error) {
    next(error);
  }
}

async function getIngredientById(req, res, next) {
  try {
    const IngredientId = parseId(
      req.params.IngredientId,
      ID_LABEL,
      MIN_ID,
      MAX_ID
    );
    const ingredient = await ingredientService.getIngredientById(IngredientId);
    if (!ingredient) {
      throw ingredientNotFound();
    }
    res.json(ingredient);
  } catch (error) {
    next(error);
  }
}

async function getAllIngredient(req, res, next) {
  try {
    const { offset, limit } = getPagination(req.query);
    res.json(await ingredientService.getAllIngredient(offset, limit));
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createIngredient,
  updateIngredientById,
  deleteIngredientById,
  getIngredientByName,
  getIngredientById,
  getAllIngredient,
};
