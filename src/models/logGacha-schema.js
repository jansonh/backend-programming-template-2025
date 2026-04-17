module.exports = (db) =>
  db.model(
    'GachaLog',
    db.Schema({
      userId: { type: db.Schema.Types.ObjectId, ref: 'Users' },
      is_winner: { type: Boolean, default: false },
      prizeId: { type: db.Schema.Types.ObjectId, ref: 'Prize', default: null },
      created_at: { type: Date, default: Date.now },
    })
  );
