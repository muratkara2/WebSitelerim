const express = require('express');
const cors = require('cors');
const path = require('path');
const { saveReservation, getReservationById, updateReservation, deleteReservation, getReservations } = require('./database');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Ana sayfa
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Hakkımızda sayfası
app.get('/menu', (req, res) => {
  res.sendFile(path.join(__dirname, 'menu.html'));
});

// Rezervasyon kaydet
app.post('/api/reservation', (req, res) => {
  const { name, email, phone, size, date, note, preorderItems } = req.body;

  // Basit validasyon
  if (!name || !email || !phone || !size || !date) {
    return res.status(400).json({ 
      error: 'Lütfen tüm zorunlu alanları doldurunuz.' 
    });
  }

  saveReservation(req.body, (err, result) => {
    if (err) {
      console.error('Veritabanı hatası:', err);
      return res.status(500).json({ 
        error: 'Rezervasyon kaydedilirken hata oluştu.' 
      });
    }
    
    res.json({ 
      success: true, 
      message: 'Rezervasyon başarıyla kaydedildi!',
      id: result.id 
    });
  });
});

// Rezervasyon güncelle
app.put('/api/reservation/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, phone, size, date } = req.body;

  if (!name || !email || !phone || !size || !date) {
    return res.status(400).json({
      error: 'Lütfen tüm zorunlu alanları doldurunuz.'
    });
  }

  getReservationById(id, (findErr, reservation) => {
    if (findErr) {
      console.error('Veritabanı hatası:', findErr);
      return res.status(500).json({
        error: 'Rezervasyon kontrol edilirken hata oluştu.'
      });
    }

    if (!reservation) {
      return res.status(404).json({
        error: 'Rezervasyon bulunamadı.'
      });
    }

    updateReservation(id, req.body, (err, result) => {
      if (err) {
        console.error('Veritabanı hatası:', err);
        return res.status(500).json({
          error: 'Rezervasyon güncellenirken hata oluştu.'
        });
      }

      if (!result.changes) {
        return res.status(404).json({
          error: 'Rezervasyon güncellenemedi.'
        });
      }

      res.json({
        success: true,
        message: 'Rezervasyon başarıyla güncellendi!'
      });
    });
  });
});

// Rezervasyon sil
app.delete('/api/reservation/:id', (req, res) => {
  const { id } = req.params;

  getReservationById(id, (findErr, reservation) => {
    if (findErr) {
      console.error('Veritabanı hatası:', findErr);
      return res.status(500).json({
        error: 'Rezervasyon kontrol edilirken hata oluştu.'
      });
    }

    if (!reservation) {
      return res.status(404).json({
        error: 'Rezervasyon bulunamadı.'
      });
    }

    deleteReservation(id, (err, result) => {
      if (err) {
        console.error('Veritabanı hatası:', err);
        return res.status(500).json({
          error: 'Rezervasyon silinirken hata oluştu.'
        });
      }

      if (!result.changes) {
        return res.status(404).json({
          error: 'Rezervasyon silinemedi.'
        });
      }

      res.json({
        success: true,
        message: 'Rezervasyon başarıyla silindi!'
      });
    });
  });
});

// Tüm rezervasyonları getir (admin için)
app.get('/api/reservations', (req, res) => {
  getReservations((err, rows) => {
    if (err) {
      console.error('Veritabanı hatası:', err);
      return res.status(500).json({ 
        error: 'Veriler alınırken hata oluştu.' 
      });
    }
    
    res.json({ 
      success: true, 
      data: rows 
    });
  });
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`🚀 Server http://localhost:${PORT} adresinde çalışıyor`);
  console.log(`📄 Index: http://localhost:${PORT}/index.html`);
  console.log(`📋 Menu: http://localhost:${PORT}/menu.html`);
});
