module.exports = (db) =>
  db.model(
    'GachaPrize',
    db.Schema({
      name: { type: String, required: true },
      quota: { type: Number, required: true },
      stock: { type: Number, required: true },
    })
  );
