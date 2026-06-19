import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Outlets from "./pages/Outlets";
import TransaksiGlobal from "./pages/TransaksiGlobal"; 
import Broadcast from "./pages/Broadcast";
import Bantuan from "./pages/Bantuan";
import Login from "./pages/Login";

// Komponen sementara untuk halaman baru agar tidak blank screen sebelum dibuat kodenya
const PlaceholderPage = ({ title }) => (
  <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-slate-50/50 p-8">
    <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm text-center">
      <span className="text-5xl mb-4 block">🚧</span>
      <h1 className="text-2xl font-bold text-slate-800">Halaman {title}</h1>
      <p className="text-slate-500 mt-2">Modul ini sedang dalam tahap pengembangan.</p>
    </div>
  </div>
);

const AppContent = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {!isLoginPage && <Sidebar />}
      
      <main className="flex-1 overflow-y-auto relative">
        <Routes>
          {/* Rute Autentikasi */}
          <Route path="/login" element={<Login />} />
          
          {/* Rute Utama Super Admin */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/outlets" element={<Outlets />} />
          <Route path="/transaksi" element={<TransaksiGlobal />} /> 
          <Route path="/bantuan" element={<Bantuan />} /> 
          <Route path="/broadcast" element={<Broadcast />} /> 
          
          {/* Rute Baru (Gunakan placeholder sementara) */}
          <Route path="/bantuan" element={<PlaceholderPage title="Pusat Bantuan (Bug)" />} />
          <Route path="/versi-apk" element={<PlaceholderPage title="Kontrol Versi APK" />} />
          
          {/* Catch-all jika URL ngawur (404) */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-8">
              <span className="text-5xl mb-4">🚧</span>
              <h1 className="text-2xl font-bold text-slate-800">Halaman Tidak Ditemukan</h1>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;