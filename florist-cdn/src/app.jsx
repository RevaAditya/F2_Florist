import React, { useState, useEffect } from 'react';
import "tailwindcss";
import { GoogleLogin } from '@react-oauth/google';

// === IMPORT GAMBAR LOKAL ===
import imgHeavenly from './assets/Image/Heavenly B-ready Bouquet.jpg';
import imgJajan from './assets/Image/Jajan Bouquet.jpg';
import imgMatcha from './assets/Image/Matcha B-Ready Bouquet.jpg';
import imgRetro from './assets/Image/Retro B-ready.jpg';
import imgSunset from './assets/Image/Sunset B-ready Bouquet.jpg';

// === KONFIGURASI API ===
const API_URL = import.meta.env.VITE_API_URL || "http://localhost/florist-cdn/api-florist";
const IMAGE_FALLBACK_URL = "https://placehold.co/600x600/fdf2f8/ec4899?text=Bunga+Cantik";

// === FITUR BARU: Pencocokan Gambar Super Pintar ===
const getLocalImage = (identifier) => {
  if (!identifier) return null;
  const name = String(identifier).toLowerCase();
  
  if (name.includes('heavenly')) return imgHeavenly;
  if (name.includes('jajan')) return imgJajan;
  if (name.includes('matcha')) return imgMatcha;
  if (name.includes('retro')) return imgRetro;
  if (name.includes('sunset')) return imgSunset;
  
  return null;
};

// === KOMPONEN SMART IMAGE DIPERBARUI ===
const SmartImage = ({ imagePath, className, alt, localFallback }) => {
  const bestImage = localFallback || imagePath || IMAGE_FALLBACK_URL;
  const [imgSrc, setImgSrc] = useState(bestImage);

  useEffect(() => {
    setImgSrc(bestImage);
  }, [bestImage]);

  return (
    <img
      src={imgSrc}
      className={className}
      alt={alt}
      onError={() => {
        if (imgSrc !== IMAGE_FALLBACK_URL) {
          setImgSrc(IMAGE_FALLBACK_URL);
        }
      }}
    />
  );
};

// === 1. KOMPONEN LOADING SCREEN ===
const LoadingScreen = () => (
  <div className="fixed inset-0 bg-pink-50 flex items-center justify-center z-50">
    <div className="flex flex-col items-center">
      <svg className="w-24 h-24 text-amber-500 animate-spin" viewBox="0 0 100 100" fill="currentColor">
        <g transform="translate(50,50)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((degree) => (
            <path key={degree} d="M0,-45 C20,-45 25,-15 0,-15 C-25,-15 -20,-45 0,-45 Z" transform={`rotate(${degree})`} />
          ))}
        </g>
        <circle cx="50" cy="50" r="12" />
      </svg>
      <p className="mt-4 text-lg text-amber-500 font-semibold tracking-wider">F2.Florist</p>
    </div>
  </div>
);

// === 2. KOMPONEN LOGIN & REGISTER DIPERBARUI ===
const LoginPage = ({ onLogin, onCancel, isCheckoutTrigger }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (username.length < 3 || password.length < 3) {
      alert("Username dan Password minimal 3 karakter!");
      return;
    }
    setLoading(true);
    const endpoint = isRegistering ? 'register.php' : 'login.php';

    try {
      const res = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      
      const data = await res.json();
      if (data.status === 'success') {
        if (isRegistering) {
          alert("Registrasi Berhasil! Silakan Login.");
          setIsRegistering(false);
          setPassword('');
        } else {
          onLogin(data.user);
        }
      } else {
        alert(data.message);
      }
    } catch {
      alert("Gagal koneksi ke server. Pastikan XAMPP nyala!");
    } finally {
      setLoading(false);
    }
  };

const handleSocialLogin = (platform) => {
    switch(platform) {
      case 'WhatsApp':
        window.open('https://wa.me/6282125092114?text=Halo%20F2.Florist,%20saya%20ingin%20tanya%20tentang%20produk.', '_blank');
        break;
      case 'Instagram':
        window.open('https://www.instagram.com/f2.florist', '_blank');
        break;
      case 'Facebook':
        window.open('https://www.facebook.com/profile.php?id=100094436500213', '_blank');
        break;
// GANTI TOMBOL GOOGLE YANG LAMA DENGAN KODE INI:
<div className="flex justify-center items-center bg-white border-2 border-gray-100 rounded-xl hover:bg-gray-50 transition shadow-sm">
  <GoogleLogin
    onSuccess={async (credentialResponse) => {
      console.log("Sukses:", credentialResponse);
      try {
        const res = await fetch(`${API_URL}/verifikasi_google.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: credentialResponse.credential })
        });
        const data = await res.json();
        if (data.status === 'success') {
          onLogin(data.user);
          alert("Login Google Berhasil!");
        } else {
          alert("Login Google gagal: " + data.message);
        }
      } catch (err) {
        console.error("Error:", err);
        alert("Gagal menghubungi server backend.");
      }
    }}
    onError={() => alert("Login Gagal!")}
    useOneTap
  />
</div>
        break;
    }
  };

  const handleGuestLogin = () => {
    onLogin({ 
      id: 0, 
      username: 'Pelanggan Tamu', 
      role: 'customer' 
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] px-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border-t-8 border-pink-500 relative animate-in fade-in zoom-in duration-300">
        <button onClick={onCancel} className="absolute top-5 right-5 text-gray-400 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center transition">✕</button>
        
        <div className="text-center mb-6">
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">
            {isRegistering ? 'Buat Akun Baru' : 'Selamat Datang'}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            {isCheckoutTrigger ? 'Login dulu yuk buat proses pesanan kamu di F2.Florist.' : 'Masuk untuk mengelola pesanan F2.Florist kamu.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Username" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 transition" value={username} onChange={e => setUsername(e.target.value.replace(/\s/g, ''))} required />
          <input type="password" placeholder="Password" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 transition" value={password} onChange={e => setPassword(e.target.value)} required />
          <button disabled={loading} type="submit" className={`w-full text-white font-bold py-4 rounded-xl shadow-md transition ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600 hover:shadow-lg'}`}>
            {loading ? 'Memproses...' : (isRegistering ? 'Daftar Sekarang' : 'Masuk Secara Manual')}
          </button>
        </form>

        <div className="mt-6 mb-5 flex items-center justify-center space-x-3">
          <span className="h-px bg-gray-200 w-full"></span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Opsi Lainnya</span>
          <span className="h-px bg-gray-200 w-full"></span>
        </div>

        <div className="space-y-3">
          <button type="button" onClick={handleGuestLogin} className="w-full flex items-center justify-center space-x-3 bg-gray-800 text-white font-bold py-3.5 rounded-xl hover:bg-gray-900 transition shadow-sm group">
            <svg className="w-5 h-5 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Lanjut Sebagai Tamu (Guest)</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => handleSocialLogin('Google')} className="flex items-center justify-center space-x-2 bg-white border-2 border-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:border-gray-200 hover:bg-gray-50 transition shadow-sm group">
              <svg className="w-5 h-5 group-hover:scale-110 transition" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Google</span>
            </button>
            <button type="button" onClick={() => handleSocialLogin('Facebook')} className="flex items-center justify-center space-x-2 bg-[#1877F2] text-white font-bold py-3 rounded-xl hover:bg-[#166FE5] transition shadow-sm group">
              <svg className="w-5 h-5 group-hover:scale-110 transition" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook</span>
            </button>
          </div>

          <button type="button" onClick={() => handleSocialLogin('WhatsApp')} className="w-full flex items-center justify-center space-x-3 bg-[#25D366] text-white font-bold py-3.5 rounded-xl hover:bg-[#1EBE55] transition shadow-sm group">
            <svg className="w-6 h-6 group-hover:scale-110 transition" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.031 0C5.398 0 .015 5.385.015 12.016c0 2.12.553 4.192 1.603 6.012l-1.703 6.208 6.353-1.674c1.761.954 3.754 1.458 5.763 1.458 6.634 0 12.015-5.385 12.015-12.016S18.665 0 12.031 0zm0 21.966c-1.802 0-3.568-.485-5.112-1.398l-.367-.217-3.8.1 1.01-3.702-.238-.38c-1.002-1.597-1.531-3.45-1.531-5.353 0-5.503 4.48-9.983 9.983-9.983 5.504 0 9.984 4.48 9.984 9.983 0 5.503-4.48 9.983-9.984 9.983zm5.485-7.496c-.301-.151-1.782-.881-2.059-.982-.277-.101-.478-.151-.679.151-.201.302-.779.982-.955 1.183-.176.201-.352.226-.653.075-1.396-.704-2.585-1.921-3.197-3.218-.088-.184.088-.172.383-.746.101-.201.05-.377-.025-.528-.075-.151-.679-1.636-.93-2.239-.245-.591-.493-.511-.679-.521-.176-.01-.377-.01-.578-.01-.201 0-.528.075-.804.377-.276.302-1.055 1.031-1.055 2.515 0 1.484 1.08 2.917 1.231 3.118.151.201 2.124 3.243 5.143 4.545 2.056.887 2.87.973 3.931.821 1.139-.163 2.615-1.069 2.991-2.1.377-1.031.377-1.912.264-2.1-.113-.188-.415-.302-.716-.453z"/>
            </svg>
            <span>Login dengan No. WhatsApp</span>
          </button>
        </div>

        <div className="mt-8 text-center bg-gray-50 p-4 rounded-xl border border-gray-100">
          <p className="text-sm text-gray-600 font-medium">
            {isRegistering ? 'Sudah punya akun?' : 'Baru di F2.Florist?'}
          </p>
          <button type="button" onClick={() => setIsRegistering(!isRegistering)} className="mt-1 text-pink-500 font-black hover:text-pink-600 transition">
            {isRegistering ? 'Masuk Sekarang' : 'Daftar Akun Baru'}
          </button>
        </div>

      </div>
    </div>
  );
};

// === 3. KOMPONEN PAYMENT & ANIMASI ===
const PaymentModal = ({ total, onConfirm, onCancel }) => {
  const [step, setStep] = useState('choice'); 
  const methods = [
    { id: 'tf', name: 'Transfer Bank BCA', icon: '🏦' },
    { id: 'qris', name: 'QRIS / Dana / OVO', icon: '📱' },
    { id: 'cod', name: 'Bayar di Toko (Offline)', icon: '🏠' }
  ];

  if (step === 'success') {
    return (
      <div className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-5xl animate-bounce mb-6">✓</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Pembayaran Berhasil!</h2>
        <p className="text-gray-500 mb-8 max-w-xs">Pesanan kamu telah kami terima dan akan segera diproses. Terima kasih sudah mempercayai F2.Florist! ✨</p>
        <button onClick={onConfirm} className="bg-pink-500 text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-pink-600 transition">Lihat Riwayat Pesanan</button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[80] flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-t-8 border-pink-500">
        <div className="bg-gray-50 p-6 text-center border-b">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Total yang harus dibayar</p>
          <h2 className="text-3xl font-black text-gray-800">Rp {total.toLocaleString()}</h2>
        </div>
        <div className="p-6">
          <p className="font-bold text-gray-700 mb-4 text-sm uppercase">Pilih Metode Pembayaran:</p>
          <div className="space-y-3">
            {methods.map(m => (
              <button key={m.id} onClick={() => setStep('success')} className="w-full flex items-center p-4 border-2 border-gray-100 rounded-2xl hover:border-pink-300 hover:bg-pink-50 transition-all group">
                <span className="text-2xl mr-4">{m.icon}</span>
                <span className="font-semibold text-gray-600 group-hover:text-pink-600">{m.name}</span>
              </button>
            ))}
          </div>
          <button onClick={onCancel} className="w-full mt-6 text-gray-400 text-sm font-medium hover:text-red-500 transition">Batal</button>
        </div>
      </div>
    </div>
  );
};

// === KOMPONEN UTUH: HUBUNGI KAMI & MAPS ===
const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch(`${API_URL}/contact.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.status === 'success') {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div id="contact-section" className="bg-gray-50 py-16 px-6 border-t border-gray-100">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Lokasi & Kontak Kami</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="p-10 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-amber-500 mb-6">Tinggalkan Pesan</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="text" placeholder="Nama Anda" required className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 transition" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              <input type="email" placeholder="Email Anda" required className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 transition" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              <textarea placeholder="Pesan Anda..." required rows="4" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 transition resize-none" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              <button disabled={status === 'loading'} type="submit" className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-xl transition shadow-lg">
                {status === 'loading' ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
              {status === 'success' && <p className="text-green-500 text-center font-semibold mt-2">Pesan berhasil terkirim! Terima kasih.</p>}
              {status === 'error' && <p className="text-red-500 text-center font-semibold mt-2">Gagal mengirim pesan. Coba lagi nanti.</p>}
            </form>
          </div>
          
          <div className="bg-gray-100 relative min-h-[400px]">
            <iframe 
              src="https://maps.google.com/maps?q=Jl.%20Taman%20Osaka%20no.%2038,%20Lippo%20Karawaci%20Barat&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi F2.Florist"
            ></iframe>
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg border border-gray-100">
              <h3 className="font-bold text-gray-800 flex items-center"><span className="mr-2">📍</span> Lokasi Kami</h3>
              <p className="text-gray-600 text-sm mt-1">Jl. Taman Osaka no. 38, Lippo Karawaci Barat, Indonesia</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// === 4. KOMPONEN HEADER DIPERBARUI ===
const Header = ({ setPage, cartItemCount, user, onLogout, onOpenLogin }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    setPage(page);
    setIsMobileMenuOpen(false); 
  };

  const handleContactClick = () => {
    setPage('home');
    setIsMobileMenuOpen(false);
    setTimeout(() => { document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' }); }, 100);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center relative">
        
        <div className="text-2xl font-bold text-amber-500 cursor-pointer" onClick={() => handleNavClick('home')}>
          F2.Florist
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <button onClick={() => handleNavClick('home')} className="text-gray-600 hover:text-pink-500 font-medium transition-colors">Beranda</button>
          <button onClick={() => handleNavClick('products')} className="text-gray-600 hover:text-pink-500 font-medium transition-colors">Produk</button>
          <button onClick={() => handleNavClick('history')} className="text-gray-600 hover:text-pink-500 font-medium transition-colors">Riwayat</button>
          <button onClick={handleContactClick} className="text-gray-600 hover:text-pink-500 font-medium transition-colors">Hubungi Kami</button>
        </nav>

        <div className="flex items-center space-x-4 md:space-x-5">
          <div className="relative cursor-pointer group mt-1" onClick={() => handleNavClick('cart')}>
            <svg className="w-6 h-6 text-gray-600 group-hover:text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartItemCount > 0 && <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce">{cartItemCount}</span>}
          </div>

          <div className="hidden md:flex items-center space-x-3 border-l pl-5">
            {user ? (
              <>
                <span className="text-sm font-semibold text-gray-700">Hi, {user.username}</span>
                <button onClick={onLogout} className="text-xs bg-gray-100 hover:bg-red-50 text-red-500 px-3 py-1 rounded-full border border-red-200 transition">Keluar</button>
              </>
            ) : (
              <button onClick={onOpenLogin} className="text-sm font-bold text-pink-500 border border-pink-500 px-4 py-1 rounded-full hover:bg-pink-500 hover:text-white transition">Login</button>
            )}
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-600 hover:text-pink-500 focus:outline-none pl-2 border-l border-gray-200">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t absolute w-full shadow-lg z-50">
          <div className="flex flex-col px-6 py-4 space-y-4">
            <button onClick={() => handleNavClick('home')} className="text-left text-gray-700 font-medium hover:text-pink-500">Beranda</button>
            <button onClick={() => handleNavClick('products')} className="text-left text-gray-700 font-medium hover:text-pink-500">Produk</button>
            <button onClick={() => handleNavClick('history')} className="text-left text-gray-700 font-medium hover:text-pink-500">Riwayat</button>
            <button onClick={handleContactClick} className="text-left text-gray-700 font-medium hover:text-pink-500">Hubungi Kami</button>
            
            <div className="border-t pt-4 flex flex-col space-y-3">
              {user ? (
                <>
                  <span className="text-sm font-semibold text-gray-700">Hi, {user.username}</span>
                  <button onClick={() => { onLogout(); setIsMobileMenuOpen(false); }} className="text-left text-red-500 font-medium hover:underline">Keluar</button>
                </>
              ) : (
                <button onClick={() => { onOpenLogin(); setIsMobileMenuOpen(false); }} className="text-center font-bold text-pink-500 border border-pink-500 py-2 rounded-xl hover:bg-pink-500 hover:text-white transition">Login</button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

// === 5. APP UTAMA DIPERBARUI (MENGARAH KE HOME SAAT LOGIN CUSTOMER) ===
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('f2_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      
      if (parsedUser.role === 'admin') {
        setPage('admin');
      }
    }
    setTimeout(() => setLoading(false), 1500);
  }, []);

  const handleLogin = (u) => {
    setUser(u);
    localStorage.setItem('f2_user', JSON.stringify(u));
    setShowLogin(false);
    
    if (u.role === 'admin') {
      setPage('admin');
    } else {
      // CUSTOMER DIARAHKAN KE BERANDA (HOME) SETELAH LOGIN
      if (pendingAction) {
        setPage(pendingAction);
        setPendingAction(null);
      } else {
        setPage('home'); // <- PERUBAHAN ADA DI SINI
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('f2_user');
    setCart([]);
    setPage('home'); 
  };

  const navigateTo = (p) => {
    if ((p === 'history' || p === 'admin') && !user) {
      setPendingAction(p);
      setShowLogin(true);
    } else {
      setPage(p);
    }
  };

  const handleCheckoutTrigger = () => {
    if (!user) {
      setPendingAction('cart');
      setShowLogin(true);
      return;
    }
    setShowPayment(true);
  };

  const finalizeOrder = async () => {
    const total = cart.reduce((s, i) => s + (parseInt(i.price) * i.quantity), 0);
    try {
      const res = await fetch(`${API_URL}/order.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: user.id, total, cart })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setCart([]);
        setShowPayment(false);
        setPage('history');
      }
    } catch {
      alert("Gagal memproses pesanan.");
      setShowPayment(false);
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <div className="font-sans bg-white min-h-screen flex flex-col">
      {showLogin && (
        <LoginPage onLogin={handleLogin} onCancel={() => { setShowLogin(false); setPendingAction(null); }} isCheckoutTrigger={pendingAction === 'cart'} />
      )}

      {showPayment && (
        <PaymentModal 
          total={cart.reduce((s, i) => s + (parseInt(i.price) * i.quantity), 0)} 
          onConfirm={finalizeOrder} 
          onCancel={() => setShowPayment(false)} 
        />
      )}

      {user?.role === 'admin' && page === 'admin' ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : (
        <>
          <Header setPage={navigateTo} cartItemCount={cart.reduce((a,c)=>a+c.quantity,0)} user={user} onLogout={handleLogout} onOpenLogin={() => setShowLogin(true)} />
          <main className="flex-grow">
            
            {page === 'home' && (
              <>
                <HeroSection setPage={navigateTo} />
                <TentangKamiSection />
                <ProdukPilihanSection setPage={navigateTo} />
                <GallerySection />
                <ContactPage />
              </>
            )}
            
            {page === 'products' && <ProductPage addToCart={(p) => {
              setCart(prev => {
                const ex = prev.find(x => x.id === p.id);
                if (ex) return prev.map(x => x.id === p.id ? {...x, quantity: x.quantity + 1} : x);
                return [...prev, {...p, quantity: 1}];
              });
              alert(`${p.name} sudah masuk keranjang!`);
            }} />}
            
            {page === 'history' && <HistoryPage user={user} />}
            
            {page === 'cart' && (
              <div className="container mx-auto py-16 px-6">
                <h2 className="text-3xl font-bold mb-8 text-gray-800">Keranjang Belanja</h2>
                {cart.length === 0 ? (
                  <div className="text-center py-20 bg-gray-50 rounded-2xl">
                    <p className="text-gray-500">Keranjang Anda masih kosong nih.</p>
                    <button onClick={() => setPage('products')} className="mt-4 text-pink-500 font-bold underline">Cari Bunga Sekarang</button>
                  </div>
                ) : (
                  <div className="bg-white p-8 rounded-2xl shadow-lg border">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center border-b py-4">
                        <div className="flex items-center space-x-4">
                          <SmartImage localFallback={item.localImg} imagePath={item.image} className="w-16 h-16 object-cover rounded-lg" alt={item.name} />
                          <div>
                            <h3 className="font-bold text-gray-800">{item.name}</h3>
                            <p className="text-pink-500 font-bold text-sm">Rp {parseInt(item.price).toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <button onClick={() => setCart(c => c.map(i => i.id === item.id ? {...i, quantity: Math.max(1, i.quantity - 1)} : i))} className="w-8 h-8 bg-gray-100 rounded-full font-bold">-</button>
                          <span className="font-bold">{item.quantity}</span>
                          <button onClick={() => setCart(c => c.map(i => i.id === item.id ? {...i, quantity: i.quantity + 1} : i))} className="w-8 h-8 bg-gray-100 rounded-full font-bold">+</button>
                          <button onClick={() => setCart(c => c.filter(i => i.id !== item.id))} className="text-red-400 font-bold ml-4">×</button>
                        </div>
                      </div>
                    ))}
                    <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                      <span className="text-2xl font-bold text-gray-800">Total: Rp {cart.reduce((s, i) => s + (parseInt(i.price) * i.quantity), 0).toLocaleString()}</span>
                      <button onClick={handleCheckoutTrigger} className="w-full md:w-auto bg-green-500 text-white px-12 py-3 rounded-full font-bold shadow-lg hover:bg-green-600 transition">Checkout Sekarang</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>
          <Footer setPage={navigateTo} />
        </>
      )}
    </div>
  );
}

// === KOMPONEN BERANDA ===
const HeroSection = ({ setPage }) => (
  <section className="bg-pink-50 py-24 text-center">
    <div className="container mx-auto px-6">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">Keindahan Bunga untuk Setiap Momen</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">Temukan karangan bunga dan buket yang dirangkai dengan penuh cinta untuk orang terkasih Anda.</p>
      <button onClick={() => setPage('products')} className="bg-pink-500 text-white font-bold py-4 px-12 rounded-full shadow-lg transform hover:scale-105 transition">Lihat Koleksi</button>
    </div>
  </section>
);

const TentangKamiSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center gap-12">
      <div className="md:w-1/2">
        <img src={imgSunset} alt="Tentang F2.Florist" className="rounded-3xl shadow-xl w-full object-cover h-80" />
      </div>
      <div className="md:w-1/2">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Tentang F2.Florist</h2>
        <p className="text-gray-600 mb-4 leading-relaxed">Berdiri dengan passion untuk menghadirkan senyuman melalui keindahan bunga. F2.Florist berdedikasi menyediakan karangan bunga segar, buket cantik, dan papan bunga berkualitas tinggi untuk segala momen spesial Anda.</p>
        <p className="text-gray-600 leading-relaxed">Setiap tangkai bunga dirangkai langsung oleh florist profesional kami dengan penuh cinta dan ketelitian, memastikan setiap pesan yang Anda ingin sampaikan tersampaikan dengan sempurna.</p>
      </div>
    </div>
  </section>
);

const ProdukPilihanSection = ({ setPage }) => (
  <section className="py-20 bg-gray-50 border-y border-gray-100">
    <div className="container mx-auto px-6 max-w-6xl">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Produk Pilihan Kami</h2>
        <p className="text-gray-500">Rekomendasi terbaik bulan ini khusus untuk Anda</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {[
          { name: 'Heavenly B-ready', img: imgHeavenly }, 
          { name: 'Matcha B-Ready', img: imgMatcha }, 
          { name: 'Retro B-ready', img: imgRetro }
        ].map((item, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition group">
            <img src={item.img} alt={item.name} className="w-full h-48 object-cover group-hover:scale-105 transition duration-500" />
            <div className="p-6 text-center">
              <h3 className="font-bold text-lg text-gray-800 mb-2">{item.name}</h3>
              <button onClick={() => setPage('products')} className="mt-2 text-pink-500 font-bold border-b-2 border-pink-500 pb-1 hover:text-pink-600">Lihat Detail</button>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-12">
        <button onClick={() => setPage('products')} className="bg-gray-800 text-white px-8 py-3 rounded-full font-bold hover:bg-gray-700 transition">Lihat Semua Produk</button>
      </div>
    </div>
  </section>
);

const GallerySection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6 max-w-6xl">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Gallery Kami</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[imgHeavenly, imgJajan, imgMatcha, imgRetro, imgSunset].map((imgUrl, i) => (
          <div key={i} className="relative overflow-hidden rounded-xl group aspect-square shadow-sm">
            <img src={imgUrl} alt={`Gallery ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-white font-bold text-xl">♥</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// === KOMPONEN PRODUK DIPERBARUI ===
const ProductPage = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState('');

  const fallbackProducts = [
    { id: 1, name: "Heavenly B-ready Bouquet", description: "Buket cantik bernuansa biru surgawi yang elegan.", price: 150000, stock: 10, category: "Buket", localImg: imgHeavenly },
    { id: 2, name: "Jajan Bouquet", description: "Buket unik berisi aneka snack manis kesukaan.", price: 85000, stock: 15, category: "Snack", localImg: imgJajan },
    { id: 3, name: "Matcha B-Ready Bouquet", description: "Buket bernuansa hijau matcha yang menenangkan.", price: 120000, stock: 5, category: "Buket", localImg: imgMatcha },
    { id: 4, name: "Retro B-ready", description: "Buket gaya klasik retro yang tak lekang oleh waktu.", price: 175000, stock: 8, category: "Buket", localImg: imgRetro },
    { id: 5, name: "Sunset B-ready Bouquet", description: "Warna jingga senja yang hangat dalam satu genggaman.", price: 140000, stock: 12, category: "Buket", localImg: imgSunset }
  ];

  useEffect(() => { 
    fetch(`${API_URL}/products.php`)
      .then(res => { 
        if (!res.ok) throw new Error('Gagal'); 
        return res.json(); 
      })
      .then(data => { 
        if (Array.isArray(data) && data.length > 0) { 
          const mappedData = data.map(item => ({
            ...item,
            localImg: getLocalImage(item.name) || getLocalImage(item.image) || null
          }));
          setProducts(mappedData); 
        } else { 
          setProducts(fallbackProducts); 
        } 
      })
      .catch(() => { 
        setProducts(fallbackProducts);
      })
      .finally(() => setIsLoadingProducts(false));
  }, []);
  
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Koleksi Produk Kami</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => {
            const isOutOfStock = parseInt(product.stock) <= 0;
            return (
              <div key={product.id} className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <SmartImage localFallback={product.localImg} imagePath={product.image} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" alt={product.name} />
                  {isOutOfStock && <div className="absolute inset-0 bg-black/40 flex items-center justify-center font-bold text-white uppercase tracking-widest">Habis</div>}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
                  <p className="text-gray-500 text-xs mb-2 uppercase tracking-wide">{product.category}</p>
                  <p className="text-gray-600 text-sm flex-grow line-clamp-2">{product.description}</p>
                  <p className="text-pink-500 font-bold text-xl mt-4">Rp {parseInt(product.price).toLocaleString('id-ID')}</p>
                  <button disabled={isOutOfStock} onClick={() => addToCart(product)} className={`w-full mt-4 font-bold py-2 rounded-xl transition ${isOutOfStock ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-pink-500 text-white hover:bg-pink-600 shadow-md'}`}>
                    {isOutOfStock ? 'Stock Kosong' : 'Tambah Ke Keranjang'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const HistoryPage = ({ user }) => {
  const [history, setHistory] = useState([]);
  useEffect(() => { if (user) fetch(`${API_URL}/order.php?user_id=${user.id}`).then(res => res.json()).then(data => setHistory(data)); }, [user]);
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-6">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Riwayat Belanja</h2>
        <div className="space-y-4">
          {history.length === 0 ? <div className="bg-white p-10 rounded-2xl text-center shadow text-gray-500">Belum ada transaksi.</div> : 
            history.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-amber-400 flex justify-between items-center transition hover:shadow-md">
                <div><p className="text-lg font-bold text-gray-800">Order ID: #{order.id}</p><p className="text-sm text-gray-500">{order.order_date}</p></div>
                <div className="text-right"><p className="text-2xl font-black text-pink-500">Rp {parseInt(order.total_price).toLocaleString('id-ID')}</p><span className="text-xs font-bold px-3 py-1 bg-green-100 text-green-700 rounded-full">{order.status}</span></div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
};

// === KOMPONEN ADMIN DASHBOARD (DENGAN FITUR UPDATE STOK LANGSUNG) ===
const AdminDashboard = ({ onLogout }) => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState([]);
  
  // State untuk menyimpan nilai stok sementara yang sedang diketik admin
  const [editingStock, setEditingStock] = useState({});
  const [updatingId, setUpdatingId] = useState(null); // Efek loading saat update

  useEffect(() => { 
    fetch(`${API_URL}/order.php?is_admin=true`).then(res => res.json()).then(data => setOrders(data));
    fetch(`${API_URL}/products.php`).then(res => res.json()).then(data => setProducts(data));
    fetch(`${API_URL}/contact.php`).then(res => res.json()).then(data => setMessages(data)).catch(()=>setMessages([]));
  }, []);

  // Fungsi untuk mengirim data stok baru ke database
  const handleUpdateStock = async (productId) => {
    const newStock = editingStock[productId];
    if (newStock === undefined || newStock === "") return;

    setUpdatingId(productId);
    try {
      const res = await fetch(`${API_URL}/update_stock.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: productId, stock: newStock })
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        // Langsung update angka di layar tanpa perlu refresh halaman
        setProducts(products.map(p => p.id === productId ? { ...p, stock: newStock } : p));
        // Bersihkan input field untuk produk ini
        setEditingStock(prev => {
          const temp = { ...prev };
          delete temp[productId];
          return temp;
        });
      } else {
        alert("Gagal memperbarui stok: " + data.message);
      }
    } catch (err) {
      alert("Gagal menghubungi server. Pastikan XAMPP menyala.");
    } finally {
      setUpdatingId(null);
    }
  };

  const totalRevenue = orders.reduce((sum, o) => sum + (parseInt(o.total_price) || 0), 0);
  const totalOrders = orders.length;
  const lowStockCount = products.filter(p => parseInt(p.stock) <= 5).length;
  const totalMessages = messages.length;

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center font-black text-xl shadow-lg">F2</div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">Admin Workspace</h1>
              <p className="text-xs text-gray-400">Kelola Toko F2.Florist Anda</p>
            </div>
          </div>
          <button onClick={onLogout} className="bg-red-500/10 text-red-400 border border-red-500/50 px-5 py-2 rounded-lg font-bold hover:bg-red-500 hover:text-white transition flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            <span>Keluar</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 mt-8 space-y-8">
        
        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Pendapatan</p>
              <h3 className="text-2xl font-black text-gray-800">Rp {totalRevenue.toLocaleString('id-ID')}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Pesanan</p>
              <h3 className="text-2xl font-black text-gray-800">{totalOrders} <span className="text-sm font-normal text-gray-400">Order</span></h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Stok Menipis (≤5)</p>
              <h3 className="text-2xl font-black text-gray-800">{lowStockCount} <span className="text-sm font-normal text-gray-400">Produk</span></h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Pesan Masuk</p>
              <h3 className="text-2xl font-black text-gray-800">{totalMessages} <span className="text-sm font-normal text-gray-400">Pesan</span></h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* PESANAN MASUK */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="font-bold text-gray-800 text-lg flex items-center"><span className="w-2 h-6 bg-blue-500 rounded-full mr-3"></span>Daftar Pesanan Masuk</h2>
              </div>
              <div className="p-0 overflow-x-auto">
                {orders.length === 0 ? <p className="p-6 text-gray-400 text-center">Belum ada pesanan.</p> : (
                  <table className="w-full text-left border-collapse min-w-[500px]">
                    <thead>
                      <tr className="text-xs text-gray-400 uppercase bg-white border-b">
                        <th className="px-6 py-3 font-medium">Order ID</th>
                        <th className="px-6 py-3 font-medium">Customer</th>
                        <th className="px-6 py-3 font-medium">Total Harga</th>
                        <th className="px-6 py-3 font-medium text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.map(o => (
                        <tr key={o.id} className="hover:bg-gray-50 transition">
                          <td className="px-6 py-4 font-bold text-gray-700">#{o.id}</td>
                          <td className="px-6 py-4 font-medium text-gray-800 flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center mr-3 text-xs uppercase font-bold">{String(o.username).charAt(0)}</div>
                            {o.username}
                          </td>
                          <td className="px-6 py-4 font-bold text-pink-500">Rp {parseInt(o.total_price).toLocaleString('id-ID')}</td>
                          <td className="px-6 py-4 text-right">
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{o.status || 'Selesai'}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            {/* PESAN KONTAK */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h2 className="font-bold text-gray-800 text-lg flex items-center"><span className="w-2 h-6 bg-pink-500 rounded-full mr-3"></span>Pesan Pelanggan (Contact Us)</h2>
              </div>
              <div className="p-6 space-y-4">
                {messages.length === 0 ? <p className="text-sm text-gray-400 text-center py-4">Kotak masuk kosong.</p> : messages.map(m => (
                  <div key={m.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 relative group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-800 text-sm">{m.name}</p>
                        <p className="text-xs text-pink-500 font-medium">{m.email}</p>
                      </div>
                      <span className="text-xs text-gray-400 bg-white px-2 py-1 rounded border shadow-sm">Pesan Baru</span>
                    </div>
                    <p className="text-gray-600 text-sm mt-2 bg-white p-3 rounded-lg border border-gray-100 italic">"{m.message}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: MONITOR & UPDATE STOK LANSUNG */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="font-bold text-gray-800 text-lg flex items-center"><span className="w-2 h-6 bg-amber-500 rounded-full mr-3"></span>Monitor & Edit Stok</h2>
              </div>
              <div className="p-0 max-h-[600px] overflow-y-auto">
                <ul className="divide-y divide-gray-100">
                  {products.map(p => {
                    const stock = parseInt(p.stock);
                    let stockColor = "bg-green-100 text-green-700";
                    if (stock <= 5 && stock > 0) stockColor = "bg-amber-100 text-amber-700";
                    if (stock === 0) stockColor = "bg-red-100 text-red-700";
                    
                    const isEditing = editingStock[p.id] !== undefined;

                    return (
                      <li key={p.id} className="p-5 hover:bg-gray-50 transition flex flex-col xl:flex-row xl:justify-between xl:items-center gap-3">
                        <div className="flex-1">
                          <p className="font-bold text-gray-800 text-sm line-clamp-1">{p.name}</p>
                          <div className="flex items-center mt-1">
                            <span className="text-xs text-gray-400 uppercase tracking-wider mr-2">{p.category}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black ${stockColor}`}>
                              Sisa: {stock}
                            </span>
                          </div>
                        </div>
                        
                        {/* INPUT FIELD UNTUK UPDATE STOK */}
                        <div className="flex items-center space-x-2">
                          <input 
                            type="number" 
                            min="0"
                            placeholder="Stok Baru"
                            className="w-20 p-2 text-center text-sm border border-gray-300 rounded-lg outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
                            value={isEditing ? editingStock[p.id] : ''}
                            onChange={(e) => setEditingStock({ ...editingStock, [p.id]: e.target.value })}
                          />
                          <button 
                            disabled={updatingId === p.id || !isEditing || editingStock[p.id] === ""}
                            onClick={() => handleUpdateStock(p.id)}
                            className={`px-3 py-2 rounded-lg text-xs font-bold transition shadow-sm whitespace-nowrap
                              ${(updatingId === p.id) ? 'bg-gray-300 text-gray-500' 
                                : (isEditing && editingStock[p.id] !== "") ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                          >
                            {updatingId === p.id ? '...' : 'Update'}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// === FOOTER ===
const Footer = ({ setPage }) => {
  const [searchKategori, setSearchKategori] = useState('Buket');
  const [searchKeyword, setSearchKeyword] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Mengarahkan ke halaman Produk untuk mencari: ${searchKategori} - ${searchKeyword || 'Semua'}`);
    setPage('products');
  };

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-700">
        
        <div>
          <h4 className="text-sm font-semibold tracking-wider mb-4 uppercase text-amber-500">Cari Produk Cepat</h4>
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg">
            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <input type="radio" name="kategori" checked={searchKategori === 'Buket'} onChange={() => setSearchKategori('Buket')} className="w-4 h-4 text-pink-500 focus:ring-pink-500" />
                  <span className="text-sm font-medium group-hover:text-pink-600 transition">Buket Bunga</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <input type="radio" name="kategori" checked={searchKategori === 'Papan'} onChange={() => setSearchKategori('Papan')} className="w-4 h-4 text-pink-500 focus:ring-pink-500" />
                  <span className="text-sm font-medium group-hover:text-pink-600 transition">Bunga Papan</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <input type="radio" name="kategori" checked={searchKategori === 'Meja'} onChange={() => setSearchKategori('Meja')} className="w-4 h-4 text-pink-500 focus:ring-pink-500" />
                  <span className="text-sm font-medium group-hover:text-pink-600 transition">Bunga Meja</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <input type="radio" name="kategori" checked={searchKategori === 'Custom'} onChange={() => setSearchKategori('Custom')} className="w-4 h-4 text-pink-500 focus:ring-pink-500" />
                  <span className="text-sm font-medium group-hover:text-pink-600 transition">Custom Order</span>
                </label>
              </div>
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  placeholder="Ketik nama bunga..." 
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition"
                />
                <button type="submit" className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-xl text-sm font-bold shadow transition">
                  Cari ›
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="md:pl-8 border-t md:border-t-0 md:border-l border-gray-700 pt-6 md:pt-0">
          <h4 className="text-sm font-semibold tracking-wider mb-4 uppercase text-amber-500">Butuh Bantuan?</h4>
          <div className="space-y-4 text-sm text-gray-300">
            <div>
              <p className="mb-1 text-gray-400">Hubungi Kami:</p>
              <a href="#" className="text-xl font-bold text-white hover:text-pink-400 transition">+62 821-2509-2114</a>
            </div>
            <div>
              <p className="mb-1 text-gray-400">Tanya Umum:</p>
              <a href="mailto:info@f2florist.com" className="text-gray-200 hover:text-pink-400 transition">info@f2florist.com</a>
            </div>
            <div>
              <p className="mb-1 text-gray-400">Sales & Corporate:</p>
              <a href="mailto:sales@f2florist.com" className="text-gray-200 hover:text-pink-400 transition">sales@f2florist.com</a>
            </div>
            <div>
              <p className="mb-1 text-gray-400">Karir:</p>
              <a href="#" className="text-gray-200 hover:text-pink-400 transition">Bergabung dengan Tim Kami</a>
            </div>
          </div>
        </div>

        <div className="md:pl-8 border-t md:border-t-0 md:border-l border-gray-700 pt-6 md:pt-0">
          <h4 className="text-sm font-semibold tracking-wider mb-4 uppercase text-amber-500">Terhubung dengan Kami</h4>
          <div className="flex flex-wrap gap-3 mb-6">
            <a href="https://www.facebook.com/profile.php?id=100094436500213&mibextid=ZbWKwL" className="w-10 h-10 bg-gray-700 text-white flex items-center justify-center rounded-xl hover:bg-pink-500 transition font-bold text-xl shadow-sm fa-facebook fa-lg">f</a>
            <a href="https://www.tiktok.com/@f2.florist" className="w-10 h-10 bg-gray-700 text-white flex items-center justify-center rounded-xl hover:bg-pink-500 transition font-bold text-xl shadow-sm fa-tiktok fa-lg">TT</a>
            <a href="https://wa.me/+6282125092114" className="w-10 h-10 bg-gray-700 text-white flex items-center justify-center rounded-xl hover:bg-pink-500 transition font-bold text-xl shadow-sm fa-whatsapp fa-lg">WA</a>
            <a href="https://www.instagram.com/f2.florist" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 text-white flex items-center justify-center rounded-xl hover:bg-pink-500 transition font-bold text-xl shadow-sm fa-instagram fa-lg">IG</a>
          </div>
          <button onClick={() => {
            setPage('home');
            setTimeout(() => { document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' }); }, 100);
          }} className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold shadow text-sm transition">
            Kirim Feedback Website
          </button>
        </div>
      </div>

      <div className="bg-gray-900 py-6 text-center">
        <div className="container mx-auto px-6 flex flex-wrap justify-center items-center text-sm font-semibold text-gray-400 gap-y-2">
          <button onClick={() => setPage('products')} className="hover:text-pink-400 transition px-3">Koleksi Buket</button>
          <span className="hidden sm:inline opacity-30">|</span>
          <button onClick={() => setPage('products')} className="hover:text-pink-400 transition px-3">Bunga Papan</button>
          <span className="hidden sm:inline opacity-30">|</span>
          <button onClick={() => setPage('products')} className="hover:text-pink-400 transition px-3">Custom Order</button>
          <span className="hidden sm:inline opacity-30">|</span>
          <button onClick={() => setPage('products')} className="hover:text-pink-400 transition px-3">Penawaran Harga</button>
          <span className="hidden sm:inline opacity-30">|</span>
          <button onClick={() => {
            setPage('home');
            setTimeout(() => { document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' }); }, 100);
          }} className="hover:text-pink-400 transition px-3">Kontak Kami</button>
        </div>
        <p className="text-gray-500 text-xs mt-4 font-medium">&copy; {new Date().getFullYear()} F2.Florist. Semua Hak Dilindungi.</p>
      </div>
    </footer>
  );
};