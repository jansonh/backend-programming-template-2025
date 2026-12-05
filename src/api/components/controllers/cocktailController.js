const cocktailService = require('../service/cocktailService');
const { errorResponder, errorTypes } = require('../../../core/error');
const {
  parseId,
  getPagination,
  toPreview,
  nowString,
} = require('../../../core/utils');

const MIN_ID = 10000;
const MAX_ID = 20000;
const ID_LABEL = 'CocktailId';

const LIST_FIELDS = {
  categories: 'Category',
  glasses: 'Glass',
  countries: 'Country',
  flavours: 'Flavour',
};

function requireBody(body) {
  if (!body || Object.keys(body).length === 0) {
    throw errorResponder(errorTypes.EMPTY_BODY, 'Request body is empty');
  }
}

function cocktailNotFound() {
  return errorResponder(errorTypes.NOT_FOUND, 'Cocktail not found');
}

async function createCocktail(req, res, next) {
  try {
    requireBody(req.body);
    const { Name } = req.body;
    if (!Name) {
      throw errorResponder(errorTypes.VALIDATION, 'Name is required');
    }
    const CocktailId = parseId(req.body.CocktailId, ID_LABEL, MIN_ID, MAX_ID);
    if (await cocktailService.nameExists(Name)) {
      throw errorResponder(
        errorTypes.NAME_ALREADY_TAKEN,
        'Name already exists'
      );
    }
    if (await cocktailService.cocktailIdExists(CocktailId)) {
      throw errorResponder(
        errorTypes.ID_ALREADY_TAKEN,
        'CocktailId already exists'
      );
    }
    const newCocktail = await cocktailService.createCocktail({
      ...req.body,
      CocktailId,
      dateModified: nowString(),
    });
    return res.status(201).json(newCocktail);
  } catch (error) {
    return next(error);
  }
}

async function getCocktailByName(req, res, next) {
  try {
    const { Name } = req.params;
    const cocktails = await cocktailService.searchCocktailByName(Name);
    if (cocktails.length === 0) {
      throw cocktailNotFound();
    }
    res.json(cocktails);
  } catch (error) {
    next(error);
  }
}

async function getAllCocktails(req, res, next) {
  try {
    const { offset, limit } = getPagination(req.query);
    res.json(await cocktailService.getAllCocktails(offset, limit));
  } catch (error) {
    next(error);
  }
}

async function updateCocktailById(req, res, next) {
  try {
    const CocktailId = parseId(req.params.CocktailId, ID_LABEL, MIN_ID, MAX_ID);
    requireBody(req.body);
    const updateData = { ...req.body };
    if ('CocktailId' in updateData) {
      if (Number(updateData.CocktailId) !== CocktailId) {
        throw errorResponder(
          errorTypes.VALIDATION,
          'CocktailId cannot be changed'
        );
      }
      delete updateData.CocktailId;
    }
    // eslint-disable-next-line no-underscore-dangle
    delete updateData._id;
    updateData.dateModified = nowString();

    const updated = await cocktailService.updateCocktailByCocktailId(
      CocktailId,
      updateData
    );
    if (!updated) {
      throw cocktailNotFound();
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

async function deleteCocktailById(req, res, next) {
  try {
    const CocktailId = parseId(req.params.CocktailId, ID_LABEL, MIN_ID, MAX_ID);
    const deleted =
      await cocktailService.deleteCocktailByCocktailId(CocktailId);
    if (!deleted) {
      throw cocktailNotFound();
    }
    res.json(deleted);
  } catch (error) {
    next(error);
  }
}

async function getByFirstLetter(req, res, next) {
  try {
    const { letter } = req.params;
    if (!/^[a-zA-Z]$/.test(letter)) {
      throw errorResponder(
        errorTypes.VALIDATION,
        'letter must be a single alphabet character'
      );
    }
    const cocktails = await cocktailService.findByFirstLetter(letter);
    if (cocktails.length === 0) {
      throw cocktailNotFound();
    }
    res.json(cocktails);
  } catch (error) {
    next(error);
  }
}

async function getByCocktailId(req, res, next) {
  try {
    const CocktailId = parseId(req.params.CocktailId, ID_LABEL, MIN_ID, MAX_ID);
    const cocktail = await cocktailService.getByCocktailId(CocktailId);
    if (!cocktail) {
      throw cocktailNotFound();
    }
    res.json(cocktail);
  } catch (error) {
    next(error);
  }
}

async function getPopularCocktails(req, res, next) {
  try {
    res.json(await cocktailService.getPopularCocktails());
  } catch (error) {
    next(error);
  }
}

async function getCountryByName(req, res, next) {
  try {
    const { offset, limit } = getPagination(req.query);
    const cocktails = await cocktailService.getCocktailsByCountry(
      req.params.Country,
      offset,
      limit
    );
    if (cocktails.length === 0) {
      throw errorResponder(
        errorTypes.NOT_FOUND,
        'No cocktails found for this country'
      );
    }
    res.json(cocktails);
  } catch (error) {
    next(error);
  }
}

async function getGlassCocktail(req, res, next) {
  try {
    const { offset, limit } = getPagination(req.query);
    const cocktails = await cocktailService.getCocktailByGlass(
      req.params.Glass,
      offset,
      limit
    );
    if (cocktails.length === 0) {
      throw errorResponder(errorTypes.NOT_FOUND, 'No cocktails found');
    }
    res.json(cocktails.map(toPreview));
  } catch (error) {
    next(error);
  }
}

async function getCocktailFlavour(req, res, next) {
  try {
    const { offset, limit } = getPagination(req.query);
    const cocktails = await cocktailService.getCocktailFlavour(
      req.params.Flavour,
      offset,
      limit
    );
    if (cocktails.length === 0) {
      throw errorResponder(errorTypes.NOT_FOUND, 'No cocktails found');
    }
    res.json(cocktails.map(toPreview));
  } catch (error) {
    next(error);
  }
}

async function getCocktailByAlcoholic(req, res, next) {
  try {
    const { offset, limit } = getPagination(req.query);
    const cocktails = await cocktailService.getCocktailAlcoholic(offset, limit);
    res.json(cocktails.map(toPreview));
  } catch (error) {
    next(error);
  }
}

async function getCocktailByNonAlcoholic(req, res, next) {
  try {
    const { offset, limit } = getPagination(req.query);
    const cocktails = await cocktailService.getCocktailNonAlcoholic(
      offset,
      limit
    );
    res.json(cocktails.map(toPreview));
  } catch (error) {
    next(error);
  }
}

async function getLatestCocktail(req, res, next) {
  try {
    res.json(await cocktailService.getLatestCocktail());
  } catch (error) {
    next(error);
  }
}

async function getCategoryCocktail(req, res, next) {
  try {
    const cocktails = await cocktailService.getCategoryCocktail(
      req.params.Category
    );
    if (cocktails.length === 0) {
      throw errorResponder(errorTypes.NOT_FOUND, 'No cocktails found');
    }
    res.json(cocktails.map(toPreview));
  } catch (error) {
    next(error);
  }
}

async function getRandomCocktail(req, res, next) {
  try {
    const [cocktail] = await cocktailService.getRandomCocktail();
    if (!cocktail) {
      throw cocktailNotFound();
    }
    res.json(cocktail);
  } catch (error) {
    next(error);
  }
}

async function getCocktailByIngredient(req, res, next) {
  try {
    const cocktails = await cocktailService.findByIngredientName(
      req.params.ingredient
    );
    if (cocktails.length === 0) {
      throw errorResponder(
        errorTypes.NOT_FOUND,
        'No cocktails found with that ingredient'
      );
    }
    res.json(cocktails);
  } catch (error) {
    next(error);
  }
}

// GET /cocktails/filter/ingredients?i=Gin,Lime  -> cocktail dengan SEMUA bahan
async function getCocktailByIngredients(req, res, next) {
  try {
    const ingredients = String(req.query.i || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    if (ingredients.length === 0) {
      throw errorResponder(
        errorTypes.VALIDATION,
        'Query "i" is required, e.g. ?i=Gin,Lime'
      );
    }
    const cocktails = await cocktailService.findByAllIngredients(ingredients);
    if (cocktails.length === 0) {
      throw errorResponder(
        errorTypes.NOT_FOUND,
        'No cocktails found with those ingredients'
      );
    }
    res.json(cocktails.map(toPreview));
  } catch (error) {
    next(error);
  }
}

// GET /cocktails/list/:type  (categories | glasses | countries | flavours)
async function listValues(req, res, next) {
  try {
    const field = LIST_FIELDS[req.params.type];
    if (!field) {
      throw errorResponder(
        errorTypes.VALIDATION,
        `type must be one of: ${Object.keys(LIST_FIELDS).join(', ')}`
      );
    }
    res.json(await cocktailService.listValues(field));
  } catch (error) {
    next(error);
  }
}

async function getCocktailStats(req, res, next) {
  try {
    res.json(await cocktailService.getCocktailStats());
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createCocktail,
  getCocktailByName,
  updateCocktailById,
  getByFirstLetter,
  getByCocktailId,
  getAllCocktails,
  getPopularCocktails,
  getCountryByName,
  getGlassCocktail,
  getCocktailFlavour,
  getCocktailByAlcoholic,
  getCocktailByNonAlcoholic,
  getLatestCocktail,
  getCategoryCocktail,
  getRandomCocktail,
  deleteCocktailById,
  getCocktailByIngredient,
  getCocktailByIngredients,
  listValues,
  getCocktailStats,
};
