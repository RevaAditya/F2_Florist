import React, { useState, useEffect } from 'react';

// === DATA PRODUK BUNGA ===
// Menggunakan data statis sebagai contoh. Ini bisa diganti dengan data dari API.
const flowerProducts = [
  {
    id: 1,
    name: 'Buket Mawar Merah Klasik',
    category: 'Buket',
    price: 350000,
    description: 'Buket mawar merah premium yang melambangkan cinta dan gairah abadi. Sempurna untuk hari jadi atau momen romantis.',
    image: 'https://placehold.co/600x600/f87171/ffffff?text=Mawar+Merah',
  },
  {
    id: 2,
    name: 'Karangan Bunga Lily Putih',
    category: 'Karangan Bunga',
    price: 750000,
    description: 'Karangan bunga lily putih yang elegan, cocok untuk ucapan selamat atau sebagai dekorasi yang menenangkan.',
    image: 'https://placehold.co/600x600/d1d5db/ffffff?text=Lily+Putih',
  },
  {
    id: 3,
    name: 'Vas Bunga Matahari Ceria',
    category: 'Bunga Vas',
    price: 420000,
    description: 'Rangkaian bunga matahari cerah dalam vas kaca modern, membawa keceriaan dan semangat ke dalam ruangan.',
    image: 'https://placehold.co/600x600/facc15/ffffff?text=Bunga+Matahari',
  },
  {
    id: 4,
    name: 'Buket Tulip Warna-Warni',
    category: 'Buket',
    price: 480000,
    description: 'Kombinasi tulip aneka warna yang segar dan modern, hadiah sempurna untuk teman atau perayaan kelulusan.',
    image: 'https://placehold.co/600x600/a78bfa/ffffff?text=Tulip+Warni',
  },
  {
    id: 5,
    name: 'Anggrek Bulan Pot Keramik',
    category: 'Tanaman Hias',
    price: 650000,
    description: 'Tanaman anggrek bulan yang anggun dalam pot keramik minimalis, tahan lama dan cocok sebagai hadiah bisnis.',
    image: 'https://placehold.co/600x600/c084fc/ffffff?text=Anggrek+Bulan',
  },
  {
    id: 6,
    name: 'Flower Box Mawar & Krisan',
    category: 'Flower Box',
    price: 550000,
    description: 'Kotak bunga mewah berisi perpaduan mawar pink lembut dan krisan putih, hadiah yang elegan dan berkelas.',
    image: 'https://placehold.co/600x600/fb923c/ffffff?text=Flower+Box',
  },
   {
    id: 7,
    name: 'Buket Baby\'s Breath',
    category: 'Buket',
    price: 280000,
    description: 'Buket simpel namun menawan dari bunga baby\'s breath, melambangkan kemurnian dan cinta abadi.',
    image: 'https://placehold.co/600x600/a3a3a3/ffffff?text=Baby\'s+Breath',
  },
  {
    id: 8,
    name: 'Karangan Bunga Duka Cita',
    category: 'Karangan Bunga',
    price: 950000,
    description: 'Karangan bunga duka cita dengan kombinasi bunga putih dan dedaunan hijau, menyampaikan simpati yang tulus.',
    image: 'https://placehold.co/600x600/404040/ffffff?text=Bunga+Duka',
  },
];

// === KOMPONEN-KOMPONEN UI ===

// -- Komponen Animasi Loading --
const LoadingScreen = () => (
  <div className="fixed inset-0 bg-pink-50 flex items-center justify-center z-50">
    <div className="flex flex-col items-center">
      <svg className="w-24 h-24 text-pink-400 animate-pulse" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" strokeWidth="2" fill="currentColor" />
      </svg>
      <p className="mt-4 text-lg text-pink-600 font-semibold tracking-wider">FloraFlare</p>
    </div>
  </div>
);

// -- Komponen Header & Navigasi --
const Header = ({ setPage, cartItemCount }) => (
  <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-pink-600 cursor-pointer" onClick={() => setPage('home')}>
        FloraFlare
      </div>
      <nav className="hidden md:flex items-center space-x-8">
        <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors" onClick={(e) => { e.preventDefault(); setPage('home'); }}>Beranda</a>
        <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors" onClick={(e) => { e.preventDefault(); setPage('products'); }}>Produk</a>
        <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors">Tentang Kami</a>
        <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors">Kontak</a>
      </nav>
      <div className="relative cursor-pointer" onClick={() => setPage('cart')}>
        <svg className="w-6 h-6 text-gray-600 hover:text-pink-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
        {cartItemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartItemCount}</span>
        )}
      </div>
    </div>
  </header>
);

// -- Komponen Halaman Utama (Beranda) --
const HomePage = ({ setPage }) => (
  <div>
    {/* Hero Section */}
    <section className="bg-pink-50">
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 leading-tight">Keindahan Bunga untuk Setiap Momen</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Temukan karangan bunga, buket, dan tanaman hias yang dirangkai dengan penuh cinta untuk orang terkasih Anda.</p>
        <button onClick={() => setPage('products')} className="bg-pink-500 text-white font-bold py-3 px-8 rounded-full hover:bg-pink-600 transition-transform transform hover:scale-105">
          Lihat Koleksi
        </button>
      </div>
    </section>

    {/* Featured Products Section */}
    <section className="py-16">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Produk Terlaris</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {flowerProducts.slice(0, 3).map(product => (
                    <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                        <img src={product.image} alt={product.name} className="w-full h-64 object-cover"/>
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
                            <p className="text-pink-500 font-bold mt-2 text-lg">Rp {product.price.toLocaleString('id-ID')}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  </div>
);

// -- Komponen Halaman Produk --
const ProductPage = ({ products, addToCart }) => (
  <div className="bg-gray-50 py-16">
    <div className="container mx-auto px-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Koleksi Bunga Kami</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group">
            <div className="relative">
              <img src={product.image} alt={product.name} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold text-gray-800 flex-grow">{product.name}</h3>
              <p className="text-gray-600 text-sm mt-2">{product.category}</p>
              <p className="text-pink-500 font-bold mt-4 text-xl">Rp {product.price.toLocaleString('id-ID')}</p>
              <button onClick={() => addToCart(product)} className="w-full mt-4 bg-pink-500 text-white font-semibold py-2 px-4 rounded-full hover:bg-pink-600 transition-colors duration-300">
                Tambah ke Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// -- Komponen Halaman Keranjang --
const CartPage = ({ cart, updateQuantity, removeFromCart, setPage }) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Keranjang Belanja</h1>
        {cart.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-600 text-lg">Keranjang Anda masih kosong.</p>
            <button onClick={() => setPage('products')} className="mt-4 bg-pink-500 text-white font-bold py-3 px-8 rounded-full hover:bg-pink-600 transition-colors">
              Mulai Belanja
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-2/3">
              {cart.map(item => (
                <div key={item.id} className="flex items-center bg-white p-4 rounded-lg shadow-md mb-4">
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
                  <div className="flex-grow ml-4">
                    <h2 className="font-bold text-lg text-gray-800">{item.name}</h2>
                    <p className="text-pink-500">Rp {item.price.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="flex items-center">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 bg-gray-200 rounded-md">-</button>
                    <span className="mx-4">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 bg-gray-200 rounded-md">+</button>
                  </div>
                  <p className="font-bold w-32 text-right mx-4">Rp {(item.price * item.quantity).toLocaleString('id-ID')}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">&times;</button>
                </div>
              ))}
            </div>
            <div className="lg:w-1/3">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Ringkasan Pesanan</h2>
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span>Ongkos Kirim</span>
                  <span>Akan dihitung</span>
                </div>
                <div className="flex justify-between font-bold text-xl border-t pt-4">
                  <span>Total</span>
                  <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <button onClick={() => alert('Fitur checkout belum diimplementasikan.')} className="w-full mt-6 bg-pink-500 text-white font-bold py-3 rounded-full hover:bg-pink-600 transition-colors">
                  Lanjutkan ke Pembayaran
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


// -- Komponen Footer --
const Footer = () => (
    <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6 text-center">
            <p className="text-2xl font-bold mb-4">FloraFlare</p>
            <p className="mb-6">Jl. Kembang Raya No. 123, Jakarta, Indonesia</p>
            <div className="flex justify-center space-x-6 mb-8">
                <a href="#" className="hover:text-pink-400">Instagram</a>
                <a href="#" className="hover:text-pink-400">Facebook</a>
                <a href="#" className="hover:text-pink-400">WhatsApp</a>
            </div>
            <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} FloraFlare. Semua Hak Dilindungi.</p>
        </div>
    </footer>
);

// === KOMPONEN UTAMA APLIKASI ===
export default function App() {
  const [page, setPage] = useState('loading');
  const [cart, setCart] = useState([]);

  // Efek untuk simulasi loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage('home');
    }, 2000); // 2 detik loading
    return () => clearTimeout(timer);
  }, []);

  // Fungsi-fungsi untuk manajemen keranjang
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    alert(`${product.name} telah ditambahkan ke keranjang!`);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Menghitung total item di keranjang untuk notifikasi di header
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Fungsi untuk render halaman berdasarkan state 'page'
  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage setPage={setPage} />;
      case 'products':
        return <ProductPage products={flowerProducts} addToCart={addToCart} />;
      case 'cart':
        return <CartPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} setPage={setPage} />;
      default:
        return <HomePage setPage={setPage} />;
    }
  };

  if (page === 'loading') {
    return <LoadingScreen />;
  }

  return (
    <div className="font-sans bg-white">
      <Header setPage={setPage} cartItemCount={cartItemCount} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
