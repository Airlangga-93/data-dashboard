import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // Mencegah halaman reload saat form di-submit
    
    // Logika Autentikasi Sederhana
    if (email === "admin@matikpos.com" && password === "admin123") {
      setError("");
      navigate("/"); // Jika benar, langsung arahkan ke Dashboard
    } else {
      setError("Email atau password salah! Coba lagi.");
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      
      {/* ================= PANEL KIRI: BRANDING ================= */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 text-white p-16 flex-col justify-between relative overflow-hidden">
        
        {/* Efek Cahaya / Glow Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] opacity-40"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <h1 className="text-3xl font-black tracking-widest flex items-center gap-2">
            MATIK<span className="text-blue-500">SALE</span>
          </h1>
        </div>

        {/* Copywriting / Tagline */}
        <div className="relative z-10 max-w-lg">
          <div className="w-12 h-1 bg-blue-500 mb-6 rounded-full"></div>
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Kelola Bisnis Anda dalam Satu Genggaman.
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed font-medium">
            Sistem Point of Sale terpercaya untuk memantau omset, inventaris, dan performa multi-cabang secara real-time.
          </p>
        </div>

        {/* Footer Panel Kiri */}
        <div className="relative z-10 flex justify-between items-center text-slate-500 text-sm font-medium">
          <p>&copy; 2026 MatikPOS. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Bantuan</a>
            <a href="#" className="hover:text-white transition-colors">Privasi</a>
          </div>
        </div>
      </div>

      {/* ================= PANEL KANAN: FORM LOGIN ================= */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8 sm:p-16 relative">
        
        {/* Badge Versi di Kanan Atas */}
        <div className="absolute top-8 right-8 text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 uppercase tracking-wide">
          Versi 2.1.0
        </div>

        <div className="w-full max-w-md">
          {/* Logo (Hanya Muncul di Mobile) */}
          <h1 className="text-3xl font-black tracking-widest flex items-center gap-2 lg:hidden mb-10 text-slate-900">
            MATIK<span className="text-blue-600">SALE</span>
          </h1>

          {/* Header Form */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">Login Admin</h2>
            <p className="text-slate-500 font-medium">Masukkan email dan password untuk mengakses pusat kendali MatikPOS.</p>
          </div>

          {/* Menampilkan Pesan Error Jika Salah */}
          {error && (
            <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-600 px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          {/* Form */}
          <form className="space-y-6" onSubmit={handleLogin}>
            
            {/* Input Email */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Akun</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">✉️</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@matikpos.com" 
                  className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all font-medium placeholder:font-normal"
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-slate-700">Password</label>
                <a href="#" className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline transition-all">
                  Lupa password?
                </a>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔒</span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className={`w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all font-medium ${!showPassword && password ? 'tracking-widest' : 'tracking-normal'} placeholder:tracking-normal placeholder:font-normal`}
                  required
                />
                {/* Tombol Mata (Toggle Password) */}
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Checkbox Remember Me */}
            <div className="flex items-center pt-2">
              <input 
                type="checkbox" 
                id="remember" 
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 focus:ring-2 cursor-pointer" 
              />
              <label htmlFor="remember" className="ml-3 text-sm font-medium text-slate-600 cursor-pointer select-none">
                Ingat saya di perangkat ini
              </label>
            </div>

            {/* Tombol Submit */}
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold tracking-wide text-lg hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 mt-4 group"
            >
              Masuk ke Sistem <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </form>
          
          {/* Footer Form */}
          <div className="mt-10 text-center text-sm font-medium text-slate-500">
            Belum mendaftarkan bisnis Anda? <br className="sm:hidden" />
            <a href="#" className="text-blue-600 font-bold hover:underline transition-all ml-1">
              Hubungi Tim Sales
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;