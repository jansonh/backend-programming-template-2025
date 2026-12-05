const { errorResponder, errorTypes } = require('./error');

/**
 * Escape karakter spesial regex supaya input user tidak dianggap pola regex.
 * Underscore diubah jadi spasi (mis. "Old_Fashioned" -> "Old Fashioned").
 */
function escapeRegex(value) {
  return String(value)
    .replace(/_/g, ' ')
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Regex "sama persis, tidak peduli huruf besar/kecil". */
function exactRegex(value) {
  return { $regex: `^${escapeRegex(value)}$`, $options: 'i' };
}

/**
 * Validasi ID numerik dari URL/body. Melempar 400 jika bukan angka bulat
 * atau di luar rentang [min, max].
 */
function parseId(value, label, min, max) {
  const id = Number(value);
  if (value === undefined || value === '' || !Number.isInteger(id)) {
    throw errorResponder(
      errorTypes.VALIDATION,
      `${label} must be a whole number`
    );
  }
  if (id < min || id > max) {
    throw errorResponder(
      errorTypes.VALIDATION,
      `${label} must be within the range of ${min} to ${max}`
    );
  }
  return id;
}

/** Baca ?offset= dan ?limit= (limit maksimal 100). */
function getPagination(query) {
  const offset = Math.max(Number.parseInt(query.offset, 10) || 0, 0);
  const limit = Math.min(
    Math.max(Number.parseInt(query.limit, 10) || 10, 1),
    100
  );
  return { offset, limit };
}

/** Format ringkas seperti "filter.php" di TheCocktailDB. */
function toPreview(cocktail) {
  return {
    Name: cocktail.Name,
    DrinkThumb: cocktail.DrinkThumb,
    CocktailId: cocktail.CocktailId,
  };
}

function nowString() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

module.exports = {
  escapeRegex,
  exactRegex,
  parseId,
  getPagination,
  toPreview,
  nowString,
};
