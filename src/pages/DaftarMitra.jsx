const DaftarMitra = () => {
  // Simulasi data mitra (nanti akan diambil dari database)
  const mitraList = [
    { id: 1, namaToko: "Matik Cafe N Resto", pemilik: "Budi", status: "Aktif", omset: 1500000 },
    { id: 2, namaToko: "Basecamp Creative", pemilik: "Siti", status: "Aktif", omset: 2300000 },
    { id: 3, namaToko: "Matik Fotocopy", pemilik: "Andi", status: "Pending", omset: 0 },
  ];

  return (
    <div className="p-8">
      <h2 className="text-2xl font-black text-slate-800 mb-6">Daftar Mitra / Toko</h2>
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-4 font-bold text-slate-600">Nama Toko</th>
              <th className="p-4 font-bold text-slate-600">Pemilik</th>
              <th className="p-4 font-bold text-slate-600">Status</th>
              <th className="p-4 font-bold text-slate-600">Omset</th>
              <th className="p-4 font-bold text-slate-600">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mitraList.map((mitra) => (
              <tr key={mitra.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-800">{mitra.namaToko}</td>
                <td className="p-4 text-slate-600">{mitra.pemilik}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-lg text-xs font-bold ${mitra.status === 'Aktif' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                    {mitra.status}
                  </span>
                </td>
                <td className="p-4 text-slate-600">Rp {mitra.omset.toLocaleString()}</td>
                <td className="p-4">
                  <button className="text-blue-600 font-bold hover:underline">Detail</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DaftarMitra;