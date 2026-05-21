# MKO Cafe - Rezervasyon Sistemi

Bu proje, üniversitede bilgisayar programcılığı okuyan bir öğrencinin yapabileceği seviyede hazırlanmış basit bir cafe rezervasyon sistemidir. Amacım çok karmaşık bir yapı kurmadan, çalışan ve anlaşılır bir sistem çıkarmaktı.

## Projede Neler Var?

- Ana sayfadan rezervasyon oluşturma
- Masada hazır olmasını istediğin yiyecek ve içecekleri seçebilme
- Admin panelinden gelen rezervasyonları görme
- Admin tarafında rezervasyonları düzenleme ve silme
- SQLite ile basit veritabanı kullanımı

## Dosyalar

- `server.js` - Express sunucusu ve API işlemleri
- `database.js` - SQLite kayıt, güncelleme ve silme işlemleri
- `main.js` - Ön yüz tarafındaki form ve seçim işlemleri
- `admin.html` - Gelen rezervasyonları gösteren yönetim sayfası
- `index.html` - Ana sayfa
- `menu.html` - Hakkımızda / menü sayfası
- `package.json` - Proje bağımlılıkları
- `reservations.db` - Otomatik oluşan veritabanı dosyası

## Kurulum

Projeyi çalıştırmak için önce paketleri kurmak gerekiyor:

```bash
npm install
```

Sonra sunucuyu başlat:

```bash
npm start
```

Sunucu açılınca proje şu adreste çalışır:

```bash
http://localhost:3000
```

## Kullanım

### Kullanıcı Tarafı

- `http://localhost:3000/index.html` - Ana sayfa ve rezervasyon formu
- `http://localhost:3000/menu.html` - Cafe hakkında sayfa

### Admin Tarafı

- `http://localhost:3000/admin.html` - Gelen rezervasyonları görme, düzenleme ve silme sayfası

## API Endpoints

### `POST /api/reservation`
Yeni rezervasyon kaydeder.

Örnek veri:

```json
{
  "name": "Merve Kaya",
  "email": "merve@example.com",
  "phone": "05XX XXX XX XX",
  "size": 4,
  "date": "2026-05-15",
  "note": "Ek istekler...",
  "preorderItems": "Safranlı Honey Latte, Trüflü Burrata Tost"
}
```

### `GET /api/reservations`
Tüm rezervasyonları listeler.

### `PUT /api/reservation/:id`
Seçili rezervasyonu günceller.

### `DELETE /api/reservation/:id`
Seçili rezervasyonu siler.

## Veritabanı

Projede SQLite kullanılıyor. Veritabanı ilk açılışta otomatik oluşuyor ve `reservations.db` içinde tutuluyor.

Tablo yapısı:

```text
- id
- name
- email
- phone
- size
- date
- note
- preorderItems
- createdAt
```

## Kısa Not

Bu projede amaç görsel olarak çok büyük bir şey yapmak değil, temel mantığı düzgün çalışan bir rezervasyon sistemi kurmaktı. O yüzden yapı mümkün olduğunca sade tutuldu. Üniversitede ders için yapılmış bir proje gibi okunacak şekilde düzenledim.

İyi çalışmalar.
