// Preorder form and preview handling
document.addEventListener('DOMContentLoaded', () => {
  const preorderButton = document.querySelector('.preorder-apply');
  const previewList = document.querySelector('.preview-list');
  const previewEmpty = document.querySelector('.preview-empty');
  const preorderForm = document.getElementById('preorder-form');
  const reservationForm = document.getElementById('reservation-form');

  preorderButton?.addEventListener('click', () => {
    if (!previewList || !previewEmpty) return;

    const selected = Array.from(document.querySelectorAll('.option-card input[type="checkbox"]:checked'))
      .map(input => input.value);

    previewList.innerHTML = '';
    if (!selected.length) {
      previewEmpty.textContent = 'Henüz seçim yapılmadı.';
      previewList.classList.remove('preview-list--visible');
      return;
    }

    previewEmpty.textContent = 'Masaya hazırlanacak yiyecek ve içecekler:';
    selected.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      previewList.appendChild(li);
    });
    previewList.classList.add('preview-list--visible');
    document.getElementById('rezervasyon')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  
  preorderForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(preorderForm);
    

    fetch('/api/preorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData))
    })
    .then(response => response.json())
    .then(() => {
      alert('Ön sipariş başarıyla alındı!');
      preorderForm.reset();
    })
    .catch(error => console.error('Error:', error));
  });

  reservationForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(reservationForm);
    const data = Object.fromEntries(formData);
    const selectedItems = Array.from(document.querySelectorAll('.option-card input[type="checkbox"]:checked'))
      .map(input => input.value);

    data.preorderItems = selectedItems.join(', ');
    

    fetch('http://localhost:3000/api/reservation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
      if (result.success) {
        alert('Rezervasyon başarıyla kaydedildi! Kısa sürede sana iletişim kuracağız.');
        reservationForm.reset();
      } else {
        alert('Hata: ' + (result.error || 'Bilinmeyen hata'));
      }
    })
    .catch(error => {
      console.error('Hata:', error);
      alert('Bağlantı hatası. Lütfen sunucunun çalıştığını kontrol et.');
    });
  });
});
