module.exports = (db) =>
  db.model(
    'GachaHistory',
    db.Schema({
      username: { type: String, required: true },
      prizeName: { type: String, default: 'Tidak memenangkan hadiah apapun' }, // Sesuai instruksi soal [cite: 10]},
      date: { type: Date, default: Date.now },
    })
  );
