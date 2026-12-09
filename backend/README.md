# Kampüs Etkinlik API

Express ile yazılmış REST API. Veriler MongoDB'de tutulur (Mongoose ile). Sprint 10 ile kullanıcı kaydı, giriş ve JWT: etkinlikleri herkes okuyabilir, ama yalnızca giriş yapmış kullanıcı oluşturabilir ve yalnızca sahibi değiştirip silebilir. Sprint 11 ile React arayüzü (`frontend/`) bu API'ye bağlandı; CORS yalnızca o arayüzün adresine izin verir.

## Çalıştırma

    npm install
    npm run seed     # 1 seed kullanıcısı ve 6 örnek etkinlik (2'si geçmiş tarihli)
    npm run dev      # sadece src/ klasörünü izler

Sunucu `http://localhost:3000` adresinde açılır. `JWT_SECRET` ya da `CORS_ORIGIN` tanımlı değilse veya MongoDB'ye bağlanamazsa sunucu açılmaz.

`npm run seed` önce `events` ve `users` collection'larını boşaltır, sonra bir seed kullanıcısı (parolası rastgele, veritabanında hash olarak) ve onun sahibi olduğu 6 etkinlik ekler.

Arayüzü denemek için backend açıkken ikinci bir terminalde `frontend/` klasöründe `npm run dev` çalıştırın (`frontend/README.md`).

## Ortam değişkenleri

`.env.example` dosyasını `.env` olarak kopyalayıp doldurun. Gerçek değerler sadece `.env` içinde durur; `.env` GitHub'a gönderilmez. Kodda hiçbir secret için yedek değer yoktur.

| Değişken | Açıklama | Örnek |
|---|---|---|
| PORT | Sunucunun dinlediği port | 3000 |
| MONGODB_URI | MongoDB bağlantı adresi (sonu `/kampus`) | mongodb://127.0.0.1:27017/kampus |
| JWT_SECRET | Token'ları imzalayan gizli anahtar (uzun, rastgele) | — |
| JWT_EXPIRES_IN | Token'ın geçerlilik süresi | 1h |
| CORS_ORIGIN | İzin verilen frontend adresi (sonunda `/` yok) | http://localhost:5173 |

Rastgele bir secret üretmek için:

    node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

## CORS

Tarayıcı, bir sitenin başka bir adresteki API'ye istek atmasını varsayılan olarak engeller. `src/app.js` içinde `cors({ origin: process.env.CORS_ORIGIN })` ile yalnızca `.env`'deki frontend adresine izin verilir; yanıtta `Access-Control-Allow-Origin: http://localhost:5173` başlığı döner. Başka bir siteden gelen istek tarayıcıda "blocked by CORS policy" hatasıyla engellenir. Adres harfi harfine eşleşmelidir: `localhost` ile `127.0.0.1` farklı origin sayılır. Postman tarayıcı olmadığı için CORS'a takılmaz.

## REST sözleşmesi

### Kimlik

| Method | Endpoint | Token | Başarılı | Hata |
|---|---|---|---|---|
| POST | /auth/register | — | 201 `{ _id, name, email }` | 400 eksik alan / parola < 6, 409 aynı e-posta |
| POST | /auth/login | — | 200 `{ token, user }` | 400 eksik alan, 401 yanlış e-posta ya da parola |
| GET | /auth/me | Bearer | 200 `{ _id, name, email }` | 401 |

### Etkinlikler

| Method | Endpoint | Token | Başarılı | Hata |
|---|---|---|---|---|
| GET | /health | — | 200 | — |
| GET | /events (`?search=`, `?category=`) | — | 200 | — |
| GET | /events/upcoming | — | 200 | — |
| GET | /events/:id | — | 200 | 404 |
| POST | /events | Bearer | 201 | 400, 401 |
| PATCH | /events/:id | Bearer, sahibi | 200 | 400, 401, 403, 404 |
| DELETE | /events/:id | Bearer, sahibi | 204 | 401, 403, 404 |

- **Parola:** bcryptjs ile hash'lenir, veritabanında `passwordHash` olarak durur. Hiçbir yanıtta `passwordHash` yoktur (User modelinde `toJSON` ayarı).
- **Login:** e-posta bulunamazsa da parola yanlışsa da aynı yanıt döner: `401 Invalid email or password`.
- **Token:** `Authorization: Bearer <token>` başlığıyla gönderilir. Token yoksa, `Bearer` öneki yoksa, bozuksa, başka bir secret ile imzalanmışsa ya da süresi dolmuşsa 401 döner (`jwt.verify`).
- **owner:** her etkinliğin sahibi. Body'den değil token'dan alınır; body'de gönderilen `owner` yok sayılır. PATCH ile değiştirilemez.
- **401 ve 403:** 401 "seni tanımıyorum" (token yok ya da geçersiz), 403 "seni tanıyorum ama bu senin değil" (başkasının etkinliği).
- **Tarih:** API'de her yerde `"GG-AA-YYYY"`. Veritabanında gerçek `Date` olarak tutulur.

Bütün hatalar aynı biçimde döner:

    { "error": { "message": "Event not found" } }

## Klasörler

| Dosya | Görevi |
|---|---|
| `src/server.js` | `.env` okur, `JWT_SECRET` ya da `CORS_ORIGIN` yoksa durur, veritabanına bağlanır, sonra sunucuyu açar |
| `src/app.js` | Express uygulaması, CORS (`CORS_ORIGIN`), `/health`, `/auth`, `/events`, 404 ve hata middleware'i |
| `src/config/database.js` | `MONGODB_URI` ile bağlantı |
| `src/middleware/auth.js` | `requireAuth`: Bearer token'ı doğrular, `req.user.id` yazar |
| `src/models/user-model.js` | User: name, email (unique, lowercase, trim), passwordHash |
| `src/models/event-model.js` | Event: tarih GG-AA-YYYY, `owner` (User referansı) |
| `src/controllers/auth-controller.js` | `register`, `login`, `me` |
| `src/controllers/event-controller.js` | CRUD, arama, upcoming, sahiplik kontrolü |
| `src/routes/auth-routes.js` | `/auth/register`, `/auth/login`, `/auth/me` |
| `src/routes/event-routes.js` | `/events`; yazma rotaları `requireAuth` ile |
| `src/utils/date.js` | `parseDate`, `formatDate`, `todayStart` |
| `src/data/seed-events.js` | 6 örnek etkinlik |
| `src/seed.js` | Seed kullanıcısı ve etkinlikler |
| `requests/kampus-api.json` | Kendi Postman koleksiyonum |
| `requests/run-results.json` | Sprint 9 ders test koleksiyonunun Newman sonucu |