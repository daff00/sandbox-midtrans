// Import React dan hooks (useState untuk menyimpan data, useEffect untuk menjalankan fungsi saat halaman dibuka)
import React, { useState, useEffect } from 'react';
// Import axios untuk mempermudah kita melakukan HTTP request ke backend
import axios from 'axios';

// Buat interface TypeScript untuk mendefinisikan bentuk data Produk kita (sesuai dengan backend)
interface Product {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
}

// Ini adalah Komponen Utama aplikasi kita
const App: React.FC = () => {
  // Buat state 'products' untuk menyimpan daftar produk dari database, nilai awalnya array kosong []
  const [products, setProducts] = useState<Product[]>([]);
  // Buat state 'loading' untuk menampilkan teks loading saat mengambil data
  const [loading, setLoading] = useState<boolean>(true);

  // Ambil URL backend dari file .env yang sudah kita buat tadi
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // useEffect ini akan berjalan satu kali saja saat halaman web pertama kali dimuat
  useEffect(() => {
    // Buat fungsi asynchronous untuk mengambil data produk dari backend
    const fetchProducts = async () => {
      try {
        // Lakukan GET request ke endpoint /products di backend kita
        const response = await axios.get(`${backendUrl}/products`);
        // Simpan data produk yang didapat dari backend ke dalam state 'products'
        setProducts(response.data);
        // Ubah status loading menjadi false karena data sudah berhasil diambil
        setLoading(false);
      } catch (error) {
        // Jika terjadi error (misal backend mati), tampilkan di console
        console.error('Gagal mengambil data produk:', error);
        setLoading(false);
      }
    };

    // Jalankan fungsi fetchProducts yang baru saja kita buat
    fetchProducts();
  }, [backendUrl]); // Array dependency, memberitahu React untuk menjalankan ulang jika backendUrl berubah

  // Fungsi ini akan dipanggil saat user menekan tombol "Beli" pada salah satu produk
  const handleCheckout = async (product: Product) => {
    try {
      // Siapkan data yang akan dikirim ke backend (produk dan data dummy pelanggan)
      const payload = {
        item: product,
        // Untuk tutorial ini, kita hardcode nama dan email pelanggannya
        customerName: "Fedora Linux User", 
        customerEmail: "user@fedora.local"
      };

      // Lakukan POST request ke endpoint /payment/create-transaction di backend kita
      const response = await axios.post(`${backendUrl}/payment/create-transaction`, payload);
      
      // Ambil 'token' Midtrans dari response backend
      const { token } = response.data;

      // Panggil fungsi bawaan Midtrans (window.snap.pay) dengan token tersebut untuk memunculkan popup!
      window.snap.pay(token, {
        // Fungsi ini dipanggil jika pembayaran berhasil
        onSuccess: function (result: any) {
          alert("Pembayaran Sukses!");
          console.log(result);
        },
        // Fungsi ini dipanggil jika pembayaran tertunda (misal via transfer bank tapi belum dibayar)
        onPending: function (result: any) {
          alert("Menunggu Pembayaran Anda!");
          console.log(result);
        },
        // Fungsi ini dipanggil jika pembayaran gagal
        onError: function (result: any) {
          alert("Pembayaran Gagal!");
          console.log(result);
        },
        // Fungsi ini dipanggil jika user menutup popup tanpa menyelesaikan pembayaran
        onClose: function () {
          alert("Anda menutup popup tanpa menyelesaikan pembayaran");
        }
      });
    } catch (error) {
      // Tangkap dan tampilkan error jika gagal meminta token ke backend
      console.error('Gagal membuat transaksi:', error);
      alert('Terjadi kesalahan saat memproses pembayaran.');
    }
  };

  // Jika state loading masih true, tampilkan tulisan "Loading..." di layar
  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading produk...</div>;
  }

  // Tampilan utama aplikasi kita (UI)
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>Toko MERN Midtrans</h1>
      
      {/* Container untuk membungkus semua produk dengan layout flexbox agar berjejer rapi */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        
        {/* Lakukan mapping/looping pada array products untuk menampilkan setiap produknya */}
        {products.map((product) => (
          // Setiap elemen hasil map butuh key unik (kita pakai _id dari MongoDB)
          <div key={product._id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', width: '250px', textAlign: 'center' }}>
            {/* Tampilkan gambar produk */}
            <img src={product.imageUrl} alt={product.name} style={{ width: '100%', borderRadius: '4px' }} />
            {/* Tampilkan nama produk */}
            <h3>{product.name}</h3>
            {/* Tampilkan harga produk. Kita format agar tampil rapi sebagai Rupiah */}
            <p>Rp {product.price.toLocaleString('id-ID')}</p>
            {/* Tombol Beli yang saat diklik akan menjalankan fungsi handleCheckout untuk produk tersebut */}
            <button 
              onClick={() => handleCheckout(product)} 
              style={{ backgroundColor: '#007bff', color: 'white', padding: '10px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}
            >
              Beli Sekarang
            </button>
          </div>
        ))}

      </div>
    </div>
  );
};

// Export komponen App agar bisa digunakan oleh file main.tsx
export default App;