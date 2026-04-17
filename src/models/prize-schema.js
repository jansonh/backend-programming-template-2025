module.exports = (db) =>
  db.model(
    'Prize',
    db.Schema({
      name: String,
      quota: Number,
      claimed: { type: Number, default: 0 },
    })
  );
