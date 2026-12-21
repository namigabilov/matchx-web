# MatchX Web

Vite + React + React Router ile hazırlanmış statik tərəfdaşlıq səhifəsidir.
MatchX artıq ayrıca turnir platforması deyil; turnirlər və futbol icması
SmartStat tətbiqində və smartstat.tech saytında təqdim olunur.

- `/` — SmartStat-a yönləndirən statik ana səhifə
- `/privacy-policy` — Məxfilik siyasəti

## Kurulum

```bash
npm install
npm run dev
```

## Statik məzmun

Frontend heç bir MatchX backend endpoint-inə sorğu göndərmir. Turnir,
qeydiyyat və hesab funksiyaları SmartStat-a həvalə olunub.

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

## Build

```bash
npm run build   # dist/ klasörüne statik dosyalar üretir
```

`dist/` klasörünü herhangi bir statik hosting'e (Nginx, Vercel, Netlify,
Cloudflare Pages...) yükleyebilirsin.

namig abilov 
