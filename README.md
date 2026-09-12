# MatchX Web

Vite + React + React Router ile hazırlanmış küçük bir proje. 4 sayfa var:

- `/` — Ana səhifə (bilgi amaçlı statik içerik)
- `/privacy-policy` — Məxfilik siyasəti (placeholder metin, gerçek hukuki metinle değiştirilmeli)
- `/forgot-pass` — Şifremi unuttum formu → `POST /nam/Auth/ForgetPass`
- `/reset` — Yeni şifre belirleme → `POST /nam/Anonymous/UpdatePass`
  **Bu path'i değiştirme**: backend'in gönderdiği e-posta linki doğrudan
  `https://www.matchx.az/reset?token=...&id=...` şeklinde üretiliyor
  (bkz. `EFAuthDAL.ForgetPass`). Path değişirse mail linkleri kırılır.
- `/tournament-agreement/:token` — yalnız həmin komanda nümayəndəsi üçün
  yaradılan turnir sazişi linki. Məsələn:
  `https://www.matchx.az/tournament-agreement/UNIQUE_TOKEN`

## Kurulum

```bash
npm install
cp .env.example .env   # sonra .env içine backend adresini yaz
npm run dev
```

## API bağlantısı — tek yer

Backend adresi kod içinde hiçbir yerde hardcode edilmedi. Tek kaynak:

- `.env` dosyasındaki `VITE_API_BASE_URL`
- `src/api/client.js` — backend'e giden her istek buradan geçer

Backend URL'i değişirse (veya prod/staging farklıysa) sadece `.env`
dosyasını değiştirmen yeterli; hiçbir component'e dokunmana gerek yok.
Vercel deployunda isə eyni dəyəri **Project Settings → Environment
Variables** bölməsində `VITE_API_BASE_URL` adı ilə əlavə et. Dəyişəni
əlavə etdikdən və ya dəyişdirdikdən sonra yeni deploy lazımdır.
Yeni bir endpoint kullanacaksan da onu `client.js` içine bir fonksiyon
olarak ekle, component'lerin içine `fetch` yazma — böylece backend'in
tuttuğu response şekli (`{ success, message, statusCode, ... }`) tek
yerde parse edilmiş olur.

## Yeni sayfa nasıl eklenir

Örnek: "Haqqımızda" sayfası eklemek istiyorsun.

**1. Sayfa dosyasını oluştur** — `src/pages/About.jsx`:

```jsx
export default function About() {
  return (
    <div className="container">
      <section className="section">
        <p className="eyebrow">MatchX</p>
        <h1>Haqqımızda</h1>
        <p>Buraya metni yaz.</p>
      </section>
    </div>
  );
}
```

`container` / `section` / `eyebrow` class'ları `src/styles/global.css`
içinde tanımlı, diğer sayfalarla aynı görünümü otomatik alırsın.

**2. `src/App.jsx` içine route ekle:**

```jsx
import About from "./pages/About";
// ...
<Route path="/haqqimizda" element={<About />} />
```

**3. (istersen) `src/components/NavBar.jsx` içine menüye ekle:**

```jsx
<li>
  <NavLink to="/haqqimizda">Haqqımızda</NavLink>
</li>
```

Bu kadar — build veya backend tarafında hiçbir şey değişmez.

## Backend'e yeni bir endpoint bağlamak

`src/api/client.js` içine bir fonksiyon ekle:

```js
export function someNewCall(param) {
  return callApi("/nam/Controller/Action", { query: { param } });
}
```

Sonra sayfanda import edip çağır. `callApi` zaten hata yönetimini
(bağlantı hatası, JSON parse hatası vb.) ortaklaştırıyor.

## Build

```bash
npm run build   # dist/ klasörüne statik dosyalar üretir
```

`dist/` klasörünü herhangi bir statik hosting'e (Nginx, Vercel, Netlify,
Cloudflare Pages...) yükleyebilirsin.

namig abilov 
