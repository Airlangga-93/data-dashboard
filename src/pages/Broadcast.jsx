import React, { useState } from "react";
import Header from "../components/Header";

const Broadcast = () => {
  // 1. State untuk Form Input Notifikasi Baru
  const [judul, setJudul] = useState("");
  const [pesan, setPesan] = useState("");
  const [jenis, setJenis] = useState("Info");

  // 2. State untuk Filter Riwayat (Dinamis sesuai permintaanmu)
  const [timeRange, setTimeRange] = useState("Hari Ini");

  // 3. Data Dummy Riwayat Broadcast yang berbeda-beda setiap Tab
  const historyData = {
    "Hari Ini": [
      { id: 1, judul: "Maintenance Server Nanti Malam", pesan: "Server akan direstart pada pukul 00:00 WIB selama 15 menit.", jenis: "Peringatan", target: "Semua Outlet", waktu: "10:30 WIB" },
    ],
    "7 Hari Terakhir": [
      { id: 2, judul: "Fitur Laporan Excel Diperbarui", pesan: "Sekarang Anda bisa mengunduh laporan dengan format yang lebih rapi.", jenis: "Info", target: "Outlet Aktif", waktu: "15 Jun 2026" },
      { id: 3, judul: "Tips Tingkatkan Omset", pesan: "Gunakan fitur diskon otomatis di jam sepi untuk menarik pelanggan.", jenis: "Tips", target: "Semua Outlet", waktu: "12 Jun 2026" },
    ],
    "Bulan Lalu": [
      { id: 4, judul: "Selamat Hari Raya Waisak", pesan: "Segenap tim MatikOS mengucapkan selamat merayakan hari raya.", jenis: "Info", target: "Semua Outlet", waktu: "23 Mei 2026" },
      { id: 5, judul: "Peringatan Keamanan Akun", pesan: "Jangan pernah membagikan OTP atau password kepada siapa pun.", jenis: "Peringatan", target: "Semua Outlet", waktu: "10 Mei 2026" },
      { id: 6, judul: "Update Sistem v1.2.4", pesan: "Harap perbarui aplikasi di PlayStore untuk mencegah error kasir.", jenis: "Peringatan", target: "Pengguna Pasif", waktu: "02 Mei 2026" },
    ]
  };

  const handleKirim = (e) => {
    e.preventDefault();
    if (!judul || !pesan) {
      alert("Judul dan pesan tidak boleh kosong!");
      return;
    }
    alert(`Mengirim pesan "${judul}" ke seluruh jaringan outlet...`);
    setJudul("");
    setPesan("");
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-slate-50/50">
      <Header
        title="Broadcast Notifikasi"
        subtitle="Kirim pengumuman, peringatan sistem, atau tips ke seluruh aplikasi kasir outlet."
      />

      <div className="p-8 flex-1 flex flex-col xl:flex-row gap-8">
        
        {/* ================= KOLOM KIRI: FORM & PREVIEW ================= */}
        <div className="w-full xl:w-5/12 flex flex-col gap-6">
          
          <form onSubmit={handleKirim} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col gap-5">
            <h3 className="font-bold text-slate-900 text-lg border-b border-slate-100 pb-4">Tulis Pesan Baru</h3>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Jenis Pesan</label>
              <select 
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-sm rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors cursor-pointer"
              >
                <option value="Info">ℹ️ Informasi Umum</option>
                <option value="Peringatan">⚠️ Peringatan Sistem / Maintenance</option>
                <option value="Tips">💡 Tips & Trik</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Judul Notifikasi</label>
              <input 
                type="text" 
                placeholder="Cth: Update Aplikasi MatikOS v2.0"
                maxLength={40}
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="border border-slate-200 text-sm rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Isi Pesan</label>
              <textarea 
                placeholder="Tulis pesan lengkap yang akan dibaca oleh kasir atau pemilik toko..."
                rows={4}
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                className="border border-slate-200 text-sm rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors resize-none"
              ></textarea>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Target Penerima</label>
              <select className="bg-slate-50 border border-slate-200 text-sm rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors cursor-pointer">
                <option>Semua Outlet (Aktif & Pasif)</option>
                <option>Hanya Outlet Aktif</option>
                <option>Hanya Outlet Pasif (Lama tidak login)</option>
              </select>
            </div>

            <button 
              type="submit"
              className="mt-2 bg-blue-600 text-white py-3.5 rounded-xl font-bold shadow-md hover:bg-blue-700 transition-colors flex justify-center items-center gap-2"
            >
              <span>🚀</span> Kirim Broadcast Sekarang
            </button>
          </form>

        </div>

        {/* ================= KOLOM TENGAH: PREVIEW HP ================= */}
        <div className="w-full xl:w-3/12 flex justify-center items-start pt-4">
          <div className="w-[280px] h-[580px] bg-slate-900 rounded-[40px] p-2.5 shadow-2xl relative border-[6px] border-slate-800">
            {/* Kamera Depan Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>
            
            {/* Layar Dalam HP */}
            <div className="w-full h-full bg-slate-100 rounded-[32px] overflow-hidden flex flex-col relative">
              {/* Header Aplikasi Kasir */}
              <div className="h-16 bg-blue-600 flex items-center px-4">
                <div className="w-6 h-6 bg-white/20 rounded-md"></div>
                <div className="w-24 h-4 bg-white/20 rounded-md ml-3"></div>
              </div>
              <div className="p-4 grid grid-cols-2 gap-3 opacity-30">
                <div className="h-20 bg-slate-300 rounded-xl"></div>
                <div className="h-20 bg-slate-300 rounded-xl"></div>
                <div className="col-span-2 h-32 bg-slate-300 rounded-xl"></div>
              </div>

              {/* Pop-up Simulasi Notifikasi */}
              {(judul || pesan) ? (
                <div className="absolute top-20 left-3 right-3 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 animate-fade-in">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm">
                      {jenis === 'Peringatan' ? '⚠️' : jenis === 'Tips' ? '💡' : 'ℹ️'}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Notifikasi Sistem</span>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm leading-tight mb-1.5">{judul}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{pesan}</p>
                  <div className="mt-3 text-center text-blue-600 text-xs font-bold">Tutup</div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-xs text-slate-400 font-medium text-center px-6">Ketik judul dan pesan untuk melihat preview.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================= KOLOM KANAN: RIWAYAT BROADCAST (DINAMIS) ================= */}
        <div className="w-full xl:w-4/12 flex flex-col gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden">
            
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-lg mb-4">Riwayat Pengiriman</h3>
              
              {/* Tab Filter Sesuai Permintaan */}
              <div className="flex bg-slate-100 p-1 rounded-xl">
                {["Hari Ini", "7 Hari Terakhir", "Bulan Lalu"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setTimeRange(tab)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                      timeRange === tab 
                        ? "bg-white text-slate-800 shadow-sm" 
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col gap-4 overflow-y-auto">
              {historyData[timeRange].length > 0 ? (
                historyData[timeRange].map((item) => (
                  <div key={item.id} className="group p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${
                        item.jenis === 'Peringatan' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                        item.jenis === 'Tips' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-blue-50 text-blue-600 border-blue-100'
                      }`}>
                        {item.jenis}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">{item.waktu}</span>
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm mb-1">{item.judul}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{item.pesan}</p>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                      <span>🎯</span> Target: {item.target}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-slate-400 text-sm font-medium">
                  Tidak ada pesan yang dikirim pada periode ini.
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Broadcast;