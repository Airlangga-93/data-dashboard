import React, { useState, useMemo } from "react";
import Header from "../components/Header";

const Bantuan = () => {
  // 1. Data Dummy Laporan Bantuan/Bug Report (ID diubah jadi LPR)
  const [laporanData, setLaporanData] = useState([
    { id: "LPR-001", outlet: "Warung Nasi Teh Ovy", kategori: "Bug Sistem", prioritas: "Tinggi", status: "Menunggu", waktu: "10 menit lalu", deskripsi: "Aplikasi sering force close sendiri saat mau simpan transaksi pembayaran QRIS." },
    { id: "LPR-002", outlet: "Barbershop 93", kategori: "Hardware", prioritas: "Sedang", status: "Diproses", waktu: "2 jam lalu", deskripsi: "Printer bluetooth merek X tidak mau connect ke aplikasi padahal di HP sudah tersambung." },
    { id: "LPR-003", outlet: "Basecamp Creative", kategori: "Saran Fitur", prioritas: "Rendah", status: "Menunggu", waktu: "Kemarin", deskripsi: "Tolong tambahkan fitur shift malam dong min, kasir kami gantian jam 10 malam." },
    { id: "LPR-004", outlet: "Toko Kelontong Berkah", kategori: "Pertanyaan", prioritas: "Rendah", status: "Selesai", waktu: "15 Jun 2026", deskripsi: "Cara nambahin produk yang ada barcode-nya gimana ya? Saya scan kok gak masuk." },
    { id: "LPR-005", outlet: "Matik Cafe N Resto", kategori: "Bug Sistem", prioritas: "Tinggi", status: "Selesai", waktu: "12 Jun 2026", deskripsi: "Struk tiba-tiba kepotong setengah waktu di-print, tolong dibantu min." },
  ]);

  // 2. State Filter & Modal
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [selectedLaporan, setSelectedLaporan] = useState(null);

  // 3. Logika Filter Laporan
  const filteredLaporan = useMemo(() => {
    return laporanData.filter(l => filterStatus === "Semua" || l.status === filterStatus);
  }, [laporanData, filterStatus]);

  // Kalkulasi Metrik
  const countMenunggu = laporanData.filter(l => l.status === "Menunggu").length;
  const countDiproses = laporanData.filter(l => l.status === "Diproses").length;

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-slate-50/50">
      <Header
        title="Pusat Bantuan & Bug"
        subtitle="Kelola laporan error, keluhan pengguna, dan masukan fitur dari jaringan outlet."
      />

      <div className="p-8 flex-1 flex flex-col gap-8">
        
        {/* ================= AREA STATISTIK LAPORAN ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 shadow-sm flex items-center justify-between group cursor-pointer hover:bg-rose-100 transition-colors" onClick={() => setFilterStatus("Menunggu")}>
            <div>
              <p className="text-[11px] font-bold text-rose-500 uppercase tracking-widest mb-1">Perlu Tindakan (Menunggu)</p>
              <h3 className="text-3xl font-black text-rose-700">{countMenunggu} <span className="text-sm font-medium">Laporan</span></h3>
            </div>
            <div className="text-4xl opacity-50 group-hover:scale-110 transition-transform">🚨</div>
          </div>
          
          <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 shadow-sm flex items-center justify-between group cursor-pointer hover:bg-amber-100 transition-colors" onClick={() => setFilterStatus("Diproses")}>
            <div>
              <p className="text-[11px] font-bold text-amber-600 uppercase tracking-widest mb-1">Sedang Dicek (Diproses)</p>
              <h3 className="text-3xl font-black text-amber-700">{countDiproses} <span className="text-sm font-medium">Laporan</span></h3>
            </div>
            <div className="text-4xl opacity-50 group-hover:scale-110 transition-transform">🛠️</div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between group cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setFilterStatus("Selesai")}>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Masalah Terselesaikan</p>
              <h3 className="text-3xl font-black text-slate-800">{laporanData.length - countMenunggu - countDiproses} <span className="text-sm font-medium">Laporan</span></h3>
            </div>
            <div className="text-4xl opacity-50 group-hover:scale-110 transition-transform">✅</div>
          </div>
        </div>

        {/* ================= AREA DAFTAR LAPORAN ================= */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col flex-1 overflow-hidden">
          
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-900 text-lg">Daftar Laporan</h3>
            <div className="flex gap-2 bg-white p-1 rounded-xl border border-slate-200">
              {["Semua", "Menunggu", "Diproses", "Selesai"].map(status => (
                <button 
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    filterStatus === status ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white">
                <tr className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-slate-100">
                  <th className="px-6 py-4">ID & Waktu</th>
                  <th className="px-6 py-4">Outlet Pelapor</th>
                  <th className="px-6 py-4">Kategori Laporan</th>
                  <th className="px-6 py-4">Prioritas</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm font-medium">
                {filteredLaporan.map((laporan) => (
                  <tr key={laporan.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-mono text-xs font-bold text-slate-800">{laporan.id}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{laporan.waktu}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-bold text-blue-600">{laporan.outlet}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold">
                        {laporan.kategori}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold flex items-center gap-1 ${
                        laporan.prioritas === 'Tinggi' ? 'text-rose-500' : 
                        laporan.prioritas === 'Sedang' ? 'text-amber-500' : 'text-emerald-500'
                      }`}>
                        {laporan.prioritas === 'Tinggi' ? '🔴' : laporan.prioritas === 'Sedang' ? '🟡' : '🟢'} {laporan.prioritas}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                        laporan.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        laporan.status === 'Diproses' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>
                        {laporan.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => setSelectedLaporan(laporan)}
                        className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm"
                      >
                        Tinjau Laporan
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredLaporan.length === 0 && (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">Hore! Tidak ada laporan dengan status ini.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ================= MODAL DETAIL LAPORAN ================= */}
      {selectedLaporan && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-100">
            
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{selectedLaporan.id}</span>
                  <span className="text-[10px] text-slate-400">{selectedLaporan.waktu}</span>
                </div>
                <h2 className="text-lg font-bold text-slate-800">{selectedLaporan.outlet}</h2>
              </div>
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase border ${
                selectedLaporan.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                selectedLaporan.status === 'Diproses' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                'bg-rose-50 text-rose-600 border-rose-100'
              }`}>
                {selectedLaporan.status}
              </span>
            </div>

            <div className="p-6">
              <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Kategori</p>
                  <p className="font-bold text-slate-700 text-sm">{selectedLaporan.kategori}</p>
                </div>
                <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Prioritas</p>
                  <p className={`font-bold text-sm ${
                    selectedLaporan.prioritas === 'Tinggi' ? 'text-rose-600' : 'text-amber-600'
                  }`}>{selectedLaporan.prioritas}</p>
                </div>
              </div>

              <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                <p className="text-xs font-bold text-blue-600 uppercase mb-2 flex items-center gap-2">
                  <span>💬</span> Deskripsi Laporan User
                </p>
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{selectedLaporan.deskripsi}"
                </p>
              </div>
            </div>

            {/* Aksi Super Admin */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-col gap-3">
              <button 
                onClick={() => alert(`Membuka WhatsApp untuk membalas keluhan ${selectedLaporan.outlet}...`)}
                className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold hover:bg-emerald-600 shadow-md transition-colors flex justify-center items-center gap-2"
              >
                <span>💬</span> Hubungi via WhatsApp
              </button>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedLaporan(null)}
                  className="flex-1 bg-white border border-slate-200 text-slate-600 py-2.5 rounded-xl font-bold hover:bg-slate-100 transition-colors"
                >
                  Tutup
                </button>
                {selectedLaporan.status !== 'Selesai' && (
                  <button 
                    onClick={() => {
                      alert(`Laporan ${selectedLaporan.id} ditandai sebagai Selesai.`);
                      setSelectedLaporan(null);
                    }}
                    className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-bold hover:bg-blue-700 shadow-md transition-colors"
                  >
                    Tandai Selesai ✅
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Bantuan;