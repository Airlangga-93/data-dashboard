import React, { useState } from "react";
import Header from "../components/Header";

const TransaksiGlobal = () => {
  // State untuk navigasi rentang waktu
  const [timeRange, setTimeRange] = useState("Hari Ini");

  // Data Dummy untuk Top Outlet
  const topOutlets = [
    { nama: "Matik Cafe N Resto", kategori: "F&B", omset: "Rp 12,5 Jt", persentase: 85 },
    { nama: "Toko Kelontong Berkah", kategori: "Retail", omset: "Rp 8,2 Jt", persentase: 60 },
    { nama: "Basecamp Creative", kategori: "F&B", omset: "Rp 5,4 Jt", persentase: 40 },
    { nama: "Warung Nasi Teh Ovy", kategori: "F&B", omset: "Rp 3,1 Jt", persentase: 25 },
  ];

  // Data Dummy untuk Distribusi Kategori
  const categories = [
    { nama: "F&B (Kafe, Resto, Warung)", nilai: "65%", color: "bg-blue-500" },
    { nama: "Retail (Toko Kelontong, Baju)", nilai: "25%", color: "bg-emerald-500" },
    { nama: "Jasa (Salon, Bengkel)", nilai: "10%", color: "bg-amber-500" },
  ];

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-slate-50/50">
      <Header
        title="Analitik Ekosistem"
        subtitle="Wawasan data perputaran ekonomi seluruh UKM pengguna MatikOS."
      />

      <div className="p-8 flex-1 flex flex-col gap-8">
        
        {/* ================= TOP BAR: TABS NAVIGASI ================= */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-fit">
          <div className="flex gap-1">
            {["Hari Ini", "7 Hari Terakhir", "Bulan Ini"].map((tab) => (
              <button
                key={tab}
                onClick={() => setTimeRange(tab)}
                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                  timeRange === tab
                    ? "bg-slate-900 text-white shadow-md"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ================= AREA 1: KARTU METRIK UTAMA ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-lg">📈</div>
              <p className="text-sm font-bold text-slate-500">Gross Merchandise Value (GMV)</p>
            </div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tight">Rp 1,42 M</h3>
            <p className="text-xs font-bold text-emerald-500 mt-2 bg-emerald-50 w-fit px-2 py-1 rounded-md">+12.5% vs periode lalu</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 text-lg">🧾</div>
              <p className="text-sm font-bold text-slate-500">Total Volume Transaksi</p>
            </div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tight">18.240 <span className="text-lg font-medium text-slate-400">struk</span></h3>
            <p className="text-xs font-bold text-emerald-500 mt-2 bg-emerald-50 w-fit px-2 py-1 rounded-md">+5.2% vs periode lalu</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 text-lg">💰</div>
              <p className="text-sm font-bold text-slate-500">Rata-rata Nilai Belanja</p>
            </div>
            <h3 className="text-4xl font-black text-slate-800 tracking-tight">Rp 78.000</h3>
            <p className="text-xs font-bold text-slate-400 mt-2 bg-slate-100 w-fit px-2 py-1 rounded-md">Stabil</p>
          </div>
        </div>

        {/* ================= AREA 2: GRAFIK & DISTRIBUSI ================= */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 flex-1">
          
          {/* Kiri: Top Outlet (Leaderboard Elegan) */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
            <h3 className="font-bold text-slate-900 text-lg mb-1">Top Outlet Berdasarkan Omset</h3>
            <p className="text-sm text-slate-400 mb-8">Pengguna paling aktif di ekosistem MatikOS</p>
            
            <div className="flex flex-col gap-6 flex-1 justify-center">
              {topOutlets.map((outlet, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                        {index === 0 && <span className="text-amber-500">👑</span>}
                        {outlet.nama}
                      </h4>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{outlet.kategori}</span>
                    </div>
                    <span className="font-black text-slate-700">{outlet.omset}</span>
                  </div>
                  {/* Progress Bar Visual */}
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${outlet.persentase}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kanan: Waktu Sibuk & Distribusi Kategori */}
          <div className="flex flex-col gap-6">
            
            {/* Visualisasi Kategori Bisnis */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 text-lg mb-6">Distribusi Kategori Bisnis</h3>
              <div className="flex flex-col gap-4">
                {categories.map((cat, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-24 text-right font-black text-slate-800 text-lg">{cat.nilai}</div>
                    <div className="flex-1 flex flex-col gap-1">
                      <div className="w-full bg-slate-100 rounded-full h-3">
                        <div className={`${cat.color} h-3 rounded-full`} style={{ width: cat.nilai }}></div>
                      </div>
                      <span className="text-xs font-semibold text-slate-500">{cat.nama}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insight Waktu Ramai (Mini Heatmap) */}
            <div className="bg-indigo-900 p-8 rounded-3xl border border-indigo-800 shadow-lg relative overflow-hidden flex-1 flex flex-col justify-center">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-500 rounded-full blur-[60px] opacity-50"></div>
              <h3 className="font-bold text-white text-lg mb-1 relative z-10">Peak Hours (Waktu Sibuk)</h3>
              <p className="text-indigo-200 text-sm mb-6 relative z-10">Beban server tertinggi terjadi pada jam makan siang.</p>
              
              <div className="flex items-end justify-between h-24 gap-2 relative z-10">
                {/* Mockup Grafik Batang Sederhana */}
                {[20, 30, 45, 100, 85, 40, 50, 90, 70].map((height, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1 group cursor-pointer">
                    <div className="w-full bg-indigo-950/50 rounded-t-md flex items-end justify-center group-hover:bg-indigo-800 transition-colors h-full">
                      <div 
                        className={`w-full rounded-t-md transition-all ${height > 80 ? 'bg-indigo-400' : 'bg-indigo-600'}`} 
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[10px] font-bold text-indigo-300 mt-3 uppercase relative z-10">
                <span>08:00</span>
                <span>12:00 (Puncak)</span>
                <span>20:00</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default TransaksiGlobal;