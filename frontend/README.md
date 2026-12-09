# Kampüs Etkinlikleri · Sprint 11 (Frontend + Backend)

İbrahim Eren Yayla · 2416501088

Sahte veri kaldırıldı; arayüz artık kendi Express + MongoDB API'mizle konuşuyor. Etkinlik listesi, detay, yaklaşan etkinlikler, arama ve kategori backend'den gelir. Kullanıcı kayıt olur, giriş yapar; token `localStorage`'da saklandığı için sayfa yenilenince oturum kaybolmaz. Giriş yapan kullanıcı etkinlik ekler, yalnızca kendi etkinliklerini düzenler ve siler.

## Çalıştırma

Backend ve frontend ayrı programlardır, ikisi de açık olmalıdır (iki terminal).

**1. Backend** (`backend/README.md`'ye bakın):

    cd backend
    npm install
    npm run seed
    npm run dev      # http://localhost:3000

**2. Frontend:**

    cd frontend
    npm install
    copy .env.example .env
    npm run dev      # http://localhost:5173

Diğer komutlar:

    npm run build    # tip kontrolü + dist/ klasörüne yayın sürümü
    npm run preview  # dist/ önizlemesi
    npm run lint     # Oxlint

## Ortam değişkenleri

| Değişken | Açıklama | Örnek |
|---|---|---|
| `VITE_API_BASE_URL` | Backend adresi | `http://localhost:3000` |

`.env` repoya girmez; `.env.example` örnektir. API adresi kodda yazılı değildir, yalnızca bu değişkenden okunur. Vite yalnızca adı `VITE_` ile başlayan değişkenleri tarayıcıya gönderir; `.env` değişince Vite yeniden başlatılmalıdır.

## Route listesi

| Adres | Sayfa | İçerik | Giriş |
|---|---|---|---|
| `/` | HomePage | Hakkında, yaklaşan etkinlikler (`GET /events/upcoming`) | – |
| `/events` | EventsPage | Arama ve kategori API'ye parametre olarak gider | – |
| `/events/:id` | EventDetailPage | Detay `GET /events/:id` ile kendi isteğini atar | – |
| `/login` | LoginPage | Giriş, hatalı bilgide mesaj | – |
| `/register` | RegisterPage | Kayıt, ardından otomatik giriş | – |
| `/forgot-password` | ForgotPasswordPage | E-posta ile bağlantı (demo) | – |
| `/admin` | AdminPage | Tablo; Düzenle ve Sil yalnızca sahibine | ✓ |
| `/admin/new` | AddEventPage | Yeni etkinlik formu | ✓ |
| `/admin/:id/edit` | EditEventPage | Güncelleme; sahibi değilse mesaj | ✓ |
| `*` | NotFoundPage | Sayfa bulunamadı | – |

Giriş isteyen sayfalar `ProtectedRoute` ile sarılıdır; giriş yoksa `/login`'e yönlendirir.

## API bağlantısı

- **Axios, tek ortak istemci** (`src/api/client.ts`): `baseURL` `.env`'den gelir. Request interceptor, `localStorage`'da token varsa her isteğe `Authorization: Bearer <token>` ekler. `fetch` kullanılmaz.
- **Hata mesajları:** yanıt yok → "Sunucuya ulaşılamadı.", 401 → "Giriş yapmalısınız.", 403 → "Bu etkinlik size ait değil.", 404 → "Kayıt bulunamadı.", diğerleri → backend'in mesajı.
- **Servisler:** `event-service.ts` (getEvents, getUpcomingEvents, getEventById, createEvent, updateEvent, deleteEvent), `auth-service.ts` (register, login, getCurrentUser).
- **AuthContext:** `user`, `loading`, `login`, `logout`. Açılışta token varsa `GET /auth/me` sorulur; 401 gelirse token silinir.
- **EventsContext:** liste, `loading`, `error`; ekleme, güncelleme ve silmede önce API, sonra state güncellenir (sayfa yenilemeye gerek kalmaz).
- **Tarih:** API `GG-AA-YYYY` kullanır, tarih kutusu `YYYY-AA-GG` ister; `format-date.ts` iki yöne çevirir.

## Ekrandaki durumlar

| Durum | Görünen |
|---|---|
| Veri bekleniyor | "Yükleniyor…" |
| Liste boş | "Henüz etkinlik yok." |
| İstek başarısız | Hata mesajı (`role="alert"`) |
| Olmayan etkinlik | "Etkinlik bulunamadı." |
| Form gönderiliyor | Düğme kilitli: "Gönderiliyor…", "Giriş yapılıyor…" |

## Klasör yapısı

    src/
      api/
        client.ts           ortak Axios istemcisi, interceptor, hata mesajları
        event-service.ts    etkinlik istekleri
        auth-service.ts     kayıt, giriş, /auth/me
      components/
        auth/     ProtectedRoute
        common/   ErrorMessage
        layout/   Header Navigation Footer
        events/   EventCard EventList EventFilter EventDetail
        forms/    EventForm
      context/
        AuthContext.tsx     (user, loading, login, logout)
        EventsContext.tsx   (events, loading, error, addEvent, updateEvent, deleteEvent)
      pages/      10 sayfa
      types/      campus-event.ts (CampusEvent, EventInput, ...)  user.ts (User)
      utils/      format-date.ts  validate-event.ts
      App.tsx     Header, Routes, Footer
      main.tsx    BrowserRouter + AuthProvider + EventsProvider

`vercel.json`: Vercel'de her adres `index.html`'e yönlenir; `/admin` gibi bir sayfada yenileme yapınca 404 olmaz.

## Canlı sürüm

https://ibrahimerenyayla-frontend2.vercel.app — Backend Sprint 12'de internete çıkınca Vercel'de `VITE_API_BASE_URL` tanımlanacak; o zamana kadar canlı sürüm API'ye bağlanamaz.

## Önceki sprintler

- Sprint 4: https://kampus-etkinlik-api-sprint4.vercel.app
- Sprint 5: https://kampus-etkinlik-api-sprint5.vercel.app