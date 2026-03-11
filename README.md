<div align="center">

# 🛒 MERN Stack + Midtrans Payment Gateway

*Fullstack E-Commerce* sederhana untuk mempelajari integrasi **Midtrans Payment Gateway** (Sandbox) menggunakan **MERN Stack** dan **TypeScript**.

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

</div>

---

## ✨ Fitur Utama

| Fitur | Keterangan |
|-------|------------|
| 🗄️ **Database** | Menampilkan daftar produk dari MongoDB |
| 💳 **Payment** | Integrasi Midtrans Snap API dengan popup pembayaran |
| 🔒 **TypeScript** | Digunakan di Backend & Frontend untuk kode yang lebih aman |
| 📦 **Monorepo** | Backend dan Frontend dalam satu repositori |

---

## 🛠️ Persyaratan Sistem

Pastikan kamu sudah menginstal semua yang diperlukan sebelum memulai:

- ✅ [**Node.js**](https://nodejs.org/) — Versi terbaru disarankan
- ✅ [**MongoDB**](https://www.mongodb.com/) — Berjalan secara lokal di port `27017`
- ✅ [**Akun Midtrans**](https://midtrans.com/) — Gunakan kunci akses dari environment **Sandbox**

---

## 🚀 Cara Menjalankan Proyek

### ⚙️ 1. Setup Backend

**Masuk ke folder backend:**
```bash
cd backend
```

**Install dependensi:**
```bash
npm install
```

**Buat file `.env`** di dalam folder `backend`:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/midtrans_shop
MIDTRANS_SERVER_KEY=SB-Mid-server-KUNCI_SERVER_KAMU_DISINI
MIDTRANS_CLIENT_KEY=SB-Mid-client-KUNCI_CLIENT_KAMU_DISINI
```

**Isi database dengan data produk dummy (Seeder):**
```bash
npm run seed
```

**Jalankan server backend:**
```bash
npm run dev
```
> 🟢 Server backend berjalan di `http://localhost:5001`

---

### 🎨 2. Setup Frontend

**Masuk ke folder frontend:**
```bash
cd frontend
```

**Install dependensi:**
```bash
npm install
```

**Buat file `.env`** di dalam folder `frontend`:
```env
VITE_BACKEND_URL=http://localhost:5001/api
```

> ⚠️ Jangan lupa tambahkan **Client Key Midtrans** kamu di `frontend/index.html` pada bagian `<script>`.

**Jalankan server frontend:**
```bash
npm run dev
```
> 🟢 Aplikasi React berjalan di `http://localhost:5173`

---

## 💳 Simulasi Pembayaran

> Karena aplikasi menggunakan mode **Sandbox**, tidak diperlukan uang sungguhan.
```
1. Klik tombol "Beli Sekarang" pada produk
         ↓
2. Pilih metode BCA Virtual Account di popup Midtrans
         ↓
3. Salin nomor Virtual Account yang diberikan
         ↓
4. Buka Midtrans Sandbox Simulator
         ↓
5. Pilih BCA VA → masukkan nomor → Inquire → Pay
         ↓
6. ✅ Status pembayaran: SUKSES!
```

---

<div align="center">

Dibuat dengan ❤️ sebagai proyek pembelajaran **MERN Stack** & **Payment Gateway**

</div>