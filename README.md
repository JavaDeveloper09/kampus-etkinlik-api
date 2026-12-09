# Kampüs Etkinlik

- `frontend/`: React + Vite arayüzü (kurulum ve route listesi için `frontend/README.md`)
- `backend/`: Express REST API (çalıştırma ve REST sözleşmesi için `backend/README.md`)

Sprint 11'den beri ikisi birlikte çalışır: önce backend (`npm run dev`, port 3000), sonra frontend (`npm run dev`, port 5173). Her iki klasörde de `.env.example` dosyası `.env` olarak kopyalanıp doldurulur.

## Sprint 1: HTML

Sadece HTML ile yazılmış beş sayfa: `sprint1/` klasöründe.

Canlı adres: https://kampus-etkinlik-api-sprint1.vercel.app

## Sprint 2: CSS ve Responsive

Sprint 1'deki HTML'e CSS giydirildi: `sprint2/` klasöründe, stil dosyası `sprint2/css/2416501088.css`.

- Renk ve font öğrenci numarasından: ton 8, `system-ui`
- Tablolar yerine grid ile kartlar; telefonda tek sütun
- Formlarda hatalı alan kırmızı

Canlı adres: https://kampus-etkinlik-api-sprint2.vercel.app

## Sprint 3: JavaScript ve DOM

Sayfalar tek bir veri dosyasından üretiliyor: `sprint3/` klasöründe.

- `js/data.js`: 6 etkinlik
- `js/event-list.js`: kartları üretir; ana sayfada yaklaşan 2 etkinlik, liste sayfasında arama ve kategori filtresi
- `js/event-detail.js`: `?id=` ile doğru etkinliği açar, bulunamazsa hata kutusu
- `js/event-form.js`: ekleme ve güncelleme formunun doğrulaması; başarıda oluşan nesneyi gösterir

Canlı adres: https://kampus-etkinlik-api-sprint3.vercel.app

## Sprint 4: React ve TypeScript

Sprint 3'teki site Vite + React + TypeScript ile yeniden yazıldı: `frontend/` klasöründe.

- `src/types/campus-event.ts`: `CampusEvent` arayüzü ve 4 değerli `Category` tipi
- `src/data/events.ts`: 6 etkinlik, `CampusEvent[]` tipinde
- `src/utils/filter-events.ts`: saf fonksiyonlar; arama, kategori filtresi, id ile bulma
- `src/App.tsx`: 5 sayfanın hepsi; sayfa geçişi ve arama `useState` ile, sekme başlığı `useEffect` ile
- `src/App.css`: Sprint 3'ün CSS'i; afiş `public/beyin.jpg`

Canlı adres: https://kampus-etkinlik-api-sprint4.vercel.app

## Sprint 5: React Bileşenleri

Sprint 4'teki tek `App.tsx` bileşenlere bölündü: `frontend/` klasöründe. Ekran Sprint 4 ile aynı.

- `src/components/layout/`: Header, Navigation, Footer
- `src/components/events/`: EventCard, EventList, EventFilter, EventDetail
- `src/components/forms/`: EventForm
- Veri props ile aşağı, olaylar callback ile yukarı; state App'te (lifting state)
- `src/types/page.ts` ve `src/utils/format-date.ts`: bileşenlerin ortak kullandığı parçalar

Canlı adres: https://kampus-etkinlik-api-sprint5.vercel.app

## Sprint 6: Router, Context ve Yönetim

Uygulama gerçek adreslere kavuştu: `frontend/` klasöründe. 10 route, EventsContext ile ortak liste, yönetim panelinde ekle / güncelle / onaylı sil, doğrulamalı formlar.

- `src/pages/`: 10 sayfa (Ana Sayfa, Etkinlikler, Detay, Yönetim, Ekle, Güncelle, Giriş, Kayıt, Şifremi Unuttum, Bulunamadı)
- `src/context/EventsContext.tsx`: liste ve üç fonksiyon; sayfalar `useEvents()` ile okur
- `src/utils/validate-event.ts`: etkinlik formu kuralları
- Route listesi ve kurulum: `frontend/README.md`

Canlı adres: https://ibrahimerenyayla-frontend2.vercel.app

## Sprint 7: Express ve REST API

İlk backend: `backend/` klasöründe. Etkinlikler bellekteki bir dizide tutuluyordu.

- `src/app.js` ve `src/server.js`: Express uygulaması, `cors` ve `express.json`
- `GET /health`: sunucu ayakta mı, öğrenci numarası
- `GET /events` (`?category=`), `GET /events/:id`, `POST /events`
- Hatalar tek biçimde: `{ "error": { "message": "…" } }`, eşleşmeyen adres 404
- `requests/kampus-api.json`: Postman koleksiyonu

## Sprint 8: MongoDB ve Mongoose

Etkinlikler artık bellekteki dizide değil, MongoDB'de duruyor: `backend/` klasöründe. Adresler Sprint 7 ile aynı.

- `src/config/database.js`: `MONGODB_URI` ile bağlanır; önce veritabanı, sonra sunucu
- `src/models/event-model.js`: Event schema'sı (required, trim, enum, minlength, timestamps)
- `src/data/seed-events.js` + `src/seed.js`: `npm run seed` ile 6 etkinlik; her çalıştırmada yine 6
- `src/controllers/event-controller.js`: `find`, `findById`, `create`; geçersiz id 404, eksik veri 400
- Bağlantı adresi sadece `backend/.env` içinde; örnek için `backend/.env.example`

## Sprint 9: Tam CRUD ve sorgular

Güncelleme, silme, arama ve yaklaşan etkinlikler: `backend/` klasöründe.

- `PATCH /events/:id`: sadece gönderilen alanlar değişir, 200; boş body ve korunan alanlar 400
- `DELETE /events/:id`: 204, gövde yok
- `GET /events?search=&category=`: başlıkta arama (`$regex`), kategori filtresi
- `GET /events/upcoming`: bugün ve sonrası, en yakın önce (`$gte`)
- `src/utils/date.js`: tarih API'de `GG-AA-YYYY`, veritabanında gerçek `Date`
- `requests/run-results.json`: ders test koleksiyonu, 18 istek, 45 test, 0 hata

## Sprint 10: Kayıt, giriş ve JWT

Kullanıcılar ve yetki: `backend/` klasöründe. Okuma serbest, yazma token ister, değiştirme yalnızca sahibine açık.

- `POST /auth/register` (201, aynı e-posta 409), `POST /auth/login` (`{ token, user }`), `GET /auth/me`
- `src/models/user-model.js`: parola bcryptjs ile hash; `passwordHash` hiçbir yanıtta yok
- `src/middleware/auth.js`: `Authorization: Bearer <token>` doğrulanır (`jwt.verify`), aksi 401
- Etkinlikte `owner`: token'dan gelir; başkasının etkinliği 403
- `JWT_SECRET` ve `JWT_EXPIRES_IN` sadece `.env` içinde

## Sprint 11: Frontend ile backend'i bağlama

Sahte veri kaldırıldı; arayüz kendi API'mizle konuşuyor: `frontend/` ve `backend/` klasörlerinde.

- `frontend/src/api/client.ts`: tek ortak Axios istemcisi; adres `VITE_API_BASE_URL`'den, token interceptor ile `Authorization: Bearer` başlığına
- `frontend/src/api/event-service.ts`, `auth-service.ts`: bütün istekler buradan; `fetch` yok
- Liste, detay ve yaklaşanlar API'den; arama ve kategori `/events?search=&category=` parametresi olarak gider
- Her sayfada "Yükleniyor…", "Henüz etkinlik yok.", hata mesajı (`role="alert"`) ve "bulunamadı" durumları
- `AuthContext`: kayıt, giriş, çıkış; token `localStorage`'da, açılışta `GET /auth/me` ile oturum geri yüklenir
- `ProtectedRoute`: yönetim, ekleme ve düzenleme giriş ister; Düzenle ve Sil yalnızca etkinliğin sahibine görünür
- Ekleme ve düzenlemede önce API, sonra state; düğme kilidi ile çift gönderim yok
- `backend/src/app.js`: CORS yalnızca `CORS_ORIGIN` adresine izin verir
- `src/data/` silindi