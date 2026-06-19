import React, { useState, useMemo } from "react";
import Header from "../components/Header";

const Outlets = () => {
  // 1. Data Dummy Outlet (SaaS Database - Versi Aplikasi Gratis)
  const [outlets, setOutlets] = useState([
    { id: "OUT-1001", nama: "Matik Cafe N Resto", pemilik: "Budi Santoso", kontak: "0812-3456-7890", kategori: "F&B (Cafe)", status: "Aktif", daftar: "12 Jan 2026", terakhirAktif: "Hari ini, 14:30 WIB" },
    { id: "OUT-1002", nama: "Basecamp Creative", pemilik: "Airlangga", kontak: "0857-1122-3344", kategori: "Retail / Toko", status: "Aktif", daftar: "14 Feb 2026", terakhirAktif: "Hari ini, 09:15 WIB" },
    { id: "OUT-1003", nama: "Warung Nasi Teh Ovy", pemilik: "Ovy", kontak: "0819-9988-7766", kategori: "F&B (Warung)", status: "Pasif", daftar: "15 Mar 2026", terakhirAktif: "10 Jun 2026" },
    { id: "OUT-1004", nama: "Toko Kelontong Berkah", pemilik: "Siti", kontak: "0813-5566-7788", kategori: "Retail / Toko", status: "Aktif", daftar: "10 Mei 2026", terakhirAktif: "Kemarin, 19:00 WIB" },
    { id: "OUT-1005", nama: "Barbershop 93", pemilik: "Andi", kontak: "0821-4433-2211", kategori: "Jasa / Salon", status: "Ditangguhkan", daftar: "01 Jan 2026", terakhirAktif: "01 Jun 2026" },
  ]);

  // 2. State Filter & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua Status");
  const [selectedOutlet, setSelectedOutlet] = useState(null);

  // 3. Logika Filter
  const filteredOutlets = useMemo(() => {
    return outlets.filter((o) => {
      const matchSearch = o.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          o.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === "Semua Status" || o.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [outlets, searchTerm, filterStatus]);

  // 4. Kalkulasi Metrik Pengguna
  const totalOutlets = outlets.length;
  const activeOutlets = outlets.filter(o => o.status === "Aktif").length;
  const passiveOutlets = outlets.filter(o => o.status === "Pasif").length;
  const suspendedOutlets = outlets.filter(o => o.status === "Ditangguhkan").length;

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-slate-50/50">
      <Header
        title="Manajemen Outlet"
        subtitle="Kelola pengguna, pantau keaktifan UKM, dan kendalikan jaringan MatikOS."
      />

      <div className="p-8 flex-1 flex flex-col gap-8">
        
        {/* ================= STATS CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Terdaftar</p>
            <h3 className="text-3xl font-black text-slate-800">{totalOutlets} <span className="text-sm font-medium text-slate-400">Outlet</span></h3>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 w-2 h-full bg-emerald-500"></div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status Aktif</p>
            <h3 className="text-3xl font-black text-emerald-600">{activeOutlets}</h3>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 w-2 h-full bg-amber-500"></div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Pengguna Pasif</p>
            <h3 className="text-3xl font-black text-amber-600">{passiveOutlets}</h3>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 w-2 h-full bg-rose-500"></div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Ditangguhkan</p>
            <h3 className="text-3xl font-black text-rose-600">{suspendedOutlets}</h3>
          </div>
        </div>

        {/* ================= AREA TABEL ================= */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col flex-1 overflow-hidden">
          
          {/* Toolbar */}
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                <input 
                  type="text" 
                  placeholder="Cari ID atau Nama Outlet..." 
                  className="w-full border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-sm outline-none focus:border-blue-500 transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select 
                className="border border-slate-200 rounded-xl px-4 py-2.5 outline-none text-sm font-medium text-slate-600 bg-slate-50 cursor-pointer"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option>Semua Status</option>
                <option>Aktif</option>
                <option>Pasif</option>
                <option>Ditangguhkan</option>
              </select>
            </div>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-blue-700 transition-colors whitespace-nowrap">
              + Tambah Outlet Manual
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/80">
                <tr className="text-slate-400 text-[11px] uppercase tracking-[0.15em] font-bold border-b border-slate-100">
                  <th className="px-6 py-4">Outlet & ID</th>
                  <th className="px-6 py-4">Pemilik & Kontak</th>
                  <th className="px-6 py-4">Kategori Bisnis</th>
                  <th className="px-6 py-4">Status Pengguna</th>
                  <th className="px-6 py-4">Terakhir Aktif</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium">
                {filteredOutlets.length > 0 ? (
                  filteredOutlets.map((outlet) => (
                    <tr key={outlet.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800">{outlet.nama}</p>
                        <p className="text-[11px] text-slate-400 font-mono mt-0.5">{outlet.id}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-slate-700">{outlet.pemilik}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{outlet.kontak}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold">
                          {outlet.kategori}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border flex items-center gap-1.5 w-fit ${
                          outlet.status === 'Aktif' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                          outlet.status === 'Ditangguhkan' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                          'bg-amber-50 text-amber-600 border-amber-100'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            outlet.status === 'Aktif' ? 'bg-emerald-500' : outlet.status === 'Ditangguhkan' ? 'bg-rose-500' : 'bg-amber-500'
                          }`}></span>
                          {outlet.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-slate-700 text-xs">{outlet.terakhirAktif}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => setSelectedOutlet(outlet)}
                          className="bg-white border border-slate-200 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-100 hover:text-blue-600 transition-colors shadow-sm"
                        >
                          Kelola
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-400">Tidak ada outlet yang sesuai dengan filter.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ================= MODAL KELOLA OUTLET ================= */}
      {selectedOutlet && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-100">
            
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-1">{selectedOutlet.nama}</h2>
                  <p className="text-sm font-mono text-slate-500">{selectedOutlet.id}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase border ${
                  selectedOutlet.status === 'Aktif' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                  selectedOutlet.status === 'Ditangguhkan' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                  'bg-amber-50 text-amber-600 border-amber-100'
                }`}>
                  {selectedOutlet.status}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">Pemilik</span>
                <span className="font-bold text-slate-800">{selectedOutlet.pemilik}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">Nomor WhatsApp</span>
                <span className="font-bold text-blue-600">{selectedOutlet.kontak}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500">Kategori Bisnis</span>
                <span className="font-bold text-slate-800">{selectedOutlet.kategori}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-slate-500">Terakhir Login/Aktif</span>
                <span className="font-bold text-slate-800">{selectedOutlet.terakhirAktif}</span>
              </div>
            </div>

            {/* Aksi Super Admin */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-col gap-3">
              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedOutlet(null)}
                  className="flex-1 bg-white border border-slate-200 text-slate-600 py-2.5 rounded-xl font-bold hover:bg-slate-100 transition-colors"
                >
                  Tutup
                </button>
                <button 
                  onClick={() => alert(`Membuka WhatsApp untuk mengirim pesan ke ${selectedOutlet.pemilik}...`)}
                  className="flex-1 bg-emerald-500 text-white py-2.5 rounded-xl font-bold hover:bg-emerald-600 shadow-md transition-colors"
                >
                  Hubungi (WA)
                </button>
              </div>
              
              {/* Fitur Destructive (Suspend) */}
              {selectedOutlet.status !== 'Ditangguhkan' ? (
                <button 
                  onClick={() => alert(`Akses aplikasi untuk ${selectedOutlet.nama} telah ditangguhkan.`)}
                  className="w-full text-rose-500 bg-rose-50 hover:bg-rose-100 py-2.5 rounded-xl font-bold text-sm transition-colors mt-2"
                >
                  ⚠️ Tangguhkan Akses Outlet (Suspend)
                </button>
              ) : (
                <button 
                  onClick={() => alert(`Akses aplikasi untuk ${selectedOutlet.nama} telah dipulihkan.`)}
                  className="w-full text-emerald-600 bg-emerald-50 hover:bg-emerald-100 py-2.5 rounded-xl font-bold text-sm transition-colors mt-2"
                >
                  ✅ Pulihkan Akses Outlet (Unsuspend)
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Outlets;