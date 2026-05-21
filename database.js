const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'reservations.db');
const db = new sqlite3.Database(dbPath);

// Tabloyu oluştur (eğer yoksa)
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      size INTEGER NOT NULL,
      date TEXT NOT NULL,
      note TEXT,
      preorderItems TEXT DEFAULT '',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`ALTER TABLE reservations ADD COLUMN preorderItems TEXT DEFAULT ''`, (err) => {
    if (err && !/duplicate column name/i.test(err.message)) {
      console.error('Rezervasyon şeması güncellenemedi:', err.message);
    }
  });
});

// Rezervasyon kaydet
const saveReservation = (data, callback) => {
  const { name, email, phone, size, date, note, preorderItems } = data;
  
  db.run(
    `INSERT INTO reservations (name, email, phone, size, date, note, preorderItems) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, email, phone, size, date, note || '', preorderItems || ''],
    function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, message: 'Rezervasyon başarıyla kaydedildi!' });
      }
    }
  );
};

// Tek rezervasyonu getir
const getReservationById = (id, callback) => {
  db.get(
    `SELECT * FROM reservations WHERE id = ?`,
    [id],
    (err, row) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, row);
      }
    }
  );
};

// Rezervasyon güncelle
const updateReservation = (id, data, callback) => {
  const { name, email, phone, size, date, note, preorderItems } = data;

  db.run(
    `UPDATE reservations
     SET name = ?, email = ?, phone = ?, size = ?, date = ?, note = ?, preorderItems = ?
     WHERE id = ?`,
    [name, email, phone, size, date, note || '', preorderItems || '', id],
    function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { changes: this.changes });
      }
    }
  );
};

// Rezervasyon sil
const deleteReservation = (id, callback) => {
  db.run(
    `DELETE FROM reservations WHERE id = ?`,
    [id],
    function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { changes: this.changes });
      }
    }
  );
};

// Tüm rezervasyonları getir
const getReservations = (callback) => {
  db.all(
    `SELECT * FROM reservations ORDER BY date DESC`,
    (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    }
  );
};

module.exports = {
  db,
  saveReservation,
  getReservationById,
  updateReservation,
  deleteReservation,
  getReservations
};
