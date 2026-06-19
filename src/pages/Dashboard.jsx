import React, { useState } from "react";
import Header from "../components/Header";

const Dashboard = () => {
  // Data Dummy Outlet yang menggunakan Matik Of Sale
  const [outlets] = useState([
    { id: "OUT-001", nama: "Matik Cafe N Resto", pemilik: "Budi Santoso", kategori: "F&B", status: "Aktif", daftar: "12 Jun 2026", apkVersion: "v1.2.4" },
    { id: "OUT-002", nama: "Basecamp Creative", pemilik: "Airlangga", kategori: "Retail", status: "Aktif", daftar: "14 Jun 2026", apkVersion: "v1.2.4" },
    { id: "OUT-003", nama: "Warung Nasi Teh Ovy", pemilik: "Ovy", kategori: "F&B", status: "Pasif (3 Hari)", daftar: "15 Jun 2026", apkVersion: "v1.2.3" },
    { id: "OUT-004", nama: "Toko Kelontong Berkah", pemilik: "Siti", kategori: "Retail", status: "Aktif", daftar: "17 Jun 2026", apkVersion: "v1.2.4" },
    { id: "OUT-005", nama: "Barbershop 93", pemilik: "Andi", kategori: "Jasa", status: "Baru Mendaftar", daftar: "18 Jun 2026", apkVersion: "v1.2.4" },
  ]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-slate-50/50">
      <Header
        title="Super Admin - MatikOS"
        subtitle="Pantau akuisisi pengguna, unduhan APK, dan keaktifan outlet secara real-time."
      />

      <div className="p-8 flex-1 flex flex-col gap-8">
        
        {/* ================= AREA 1: METRIK AKUISISI APLIKASI ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          
          {/* Card 1: Total Unduhan APK */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl z-10 relative shadow-sm">
                ⬇️
              </div>
              <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg text-xs font-bold z-10 relative">+124 Hari ini</span>
            </div>
            <div className="z-10 relative">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Unduhan APK</p>
              <h3 className="text-3xl font-black text-slate-800">4.852</h3>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-60 group-hover:bg-blue-100 transition-all"></div>
          </div>

          {/* Card 2: Total Pendaftar (Registrasi) */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl z-10 relative shadow-sm">
                📝
              </div>
              <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg text-xs font-bold z-10 relative">+45 Hari ini</span>
            </div>
            <div className="z-10 relative">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Outlet Mendaftar</p>
              <h3 className="text-3xl font-black text-slate-800">3.210</h3>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-60 group-hover:bg-indigo-100 transition-all"></div>
          </div>

          {/* Card 3: Outlet Aktif */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl z-10 relative shadow-sm">
                🟢
              </div>
              <span className="text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg text-xs font-bold z-10 relative">Retensi 85%</span>
            </div>
            <div className="z-10 relative">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Outlet Aktif (DAU)</p>
              <h3 className="text-3xl font-black text-slate-800">2.745</h3>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-60 group-hover:bg-emerald-100 transition-all"></div>
          </div>

          {/* Card 4: Transaksi Ekosistem */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-2xl z-10 relative shadow-sm">
                ⚡
              </div>
            </div>
            <div className="z-10 relative">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Transaksi (Global)</p>
              <h3 className="text-3xl font-black text-slate-800">18.4K <span className="text-sm text-slate-400 font-medium">/minggu</span></h3>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-50 rounded-full blur-3xl opacity-60 group-hover:bg-amber-100 transition-all"></div>
          </div>
        </div>

        {/* ================= AREA 2: TABEL PEMANTAUAN OUTLET ================= */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1">
          
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-white relative z-10">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Pemantauan Jaringan Outlet</h3>
              <p className="text-sm text-slate-400">Daftar UKM yang menggunakan Matik Of Sale</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
                <input 
                  type="text" 
                  placeholder="Cari nama outlet..." 
                  className="border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-sm outline-none focus:border-blue-500 w-64"
                />
              </div>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-slate-800 transition-colors">
                Export Data
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/80">
                <tr className="text-slate-400 text-[11px] uppercase tracking-[0.15em] font-bold border-b border-slate-100">
                  <th className="px-8 py-5">Nama Outlet & ID</th>
                  <th className="px-8 py-5">Pemilik</th>
                  <th className="px-8 py-5">Kategori</th>
                  <th className="px-8 py-5">Status Keaktifan</th>
                  <th className="px-8 py-5">Tanggal Daftar</th>
                  <th className="px-8 py-5">Versi APK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium">
                {outlets.map((outlet, index) => (
                  <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <p className="font-bold text-slate-800">{outlet.nama}</p>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">{outlet.id}</p>
                    </td>
                    <td className="px-8 py-5 text-slate-600">{outlet.pemilik}</td>
                    <td className="px-8 py-5">
                      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-bold">
                        {outlet.kategori}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border ${
                        outlet.status === 'Aktif' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        outlet.status.includes('Pasif') ? 'bg-rose-50 text-rose-600 border-rose-100' :
                        'bg-blue-50 text-blue-600 border-blue-100'
                      }`}>
                        {outlet.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-slate-500">{outlet.daftar}</td>
                    <td className="px-8 py-5">
                      <span className="text-xs font-mono text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                        {outlet.apkVersion}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Dummy */}
          <div className="p-5 border-t border-slate-100 flex justify-between items-center bg-white">
            <span className="text-sm text-slate-500 font-medium">Menampilkan 5 dari 3.210 outlet</span>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-400 cursor-not-allowed">Prev</button>
              <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50">Next</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;