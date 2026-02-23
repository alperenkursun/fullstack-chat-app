# fullstack-chat-app

React 19 • Vite • Mantine UI • Node.js • Socket.io App

---

![fca](fca.webp)

---

Bu proje, kullanıcıların anlık olarak mesajlaşabildiği, modern arayüze sahip tam yığın (full-stack) bir gerçek zamanlı sohbet uygulamasıdır. Veritabanı kullanılmayan bu sistemde, sayfa yenilendiğinde sohbet geçmişi otomatik olarak temizlenir. 

### 🚀 Özellikler

- **Gerçek Zamanlı İletişim:** `socket.io` kullanılarak sunucu ve istemci arasında anlık (real-time) mesaj gönderme ve alma işlemleri.
- **Kullanıcı Deneyimi (UX):** Yeni mesaj geldiğinde veya gönderildiğinde sohbet alanının otomatik olarak en alta kaydırılması (auto-scroll) özelliği.
- **Geçici Sohbet Odası:** Veritabanı kullanılmayan hafif yapısı sayesinde, ekran (sayfa) yenilendiğinde eski mesajların otomatik olarak silinmesi.
- **Modern Responsive Tasarım:** `Mantine UI` kullanılarak geliştirilmiş, tüm cihazlarda kusursuz çalışan esnek yapı ve karanlık tema (dark mode) destekli estetik arayüz.
- **Gelişmiş Durum Yönetimi:** `useState`, `useEffect` ve `useRef` (React Hooks) ile optimize edilmiş anlık veri akışı.

### 🛠️ Teknoloji Yığını

- **Frontend:** React 19 (Vite)
- **Styling:** Mantine UI v7 (Modern React Component kütüphanesi) & PostCSS
- **Backend:** Node.js, Express.js
- **WebSocket:** Socket.io (Gerçek zamanlı çift yönlü iletişim)
- **Güvenlik & Ayarlar:** CORS (Çapraz Kaynak Paylaşımı), Nodemon

### 📋 Gereksinimler

- Node.js (v20+)
- npm veya yarn (v1.22+)

### 🔧 Kurulum ve Çalıştırma

```bash
# Projeyi klonlayın
git clone https://github.com/alperenkursun/fullstack-chat-app.git

# Proje klasörüne gidin
cd fullstack-chat-app

# 1. Adım: Sunucuyu (Backend) Başlatın
cd server
yarn install
yarn start

# 2. Adım: Yeni bir terminal açın ve İstemciyi (Frontend) Başlatın
cd ../client
yarn install
yarn dev
```

---

[Frontend Web Development Projeleri](https://academy.patika.dev/courses/frontend-web-development-projeleri/chat-uygulamasi)

[Patika Profile](https://academy.patika.dev/tr/@alpk)