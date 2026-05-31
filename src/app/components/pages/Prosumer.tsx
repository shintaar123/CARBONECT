import { useState } from "react";
import { Zap, TrendingUp, Award, Users, CheckCircle2 } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export function Prosumer() {
  const [registered, setRegistered] = useState(false);
  const productionData = [
    { month: "Jan", produksi: 1250, konsumsi: 980, surplus: 270 },
    { month: "Feb", produksi: 1320, konsumsi: 1020, surplus: 300 },
    { month: "Mar", produksi: 1480, konsumsi: 1050, surplus: 430 },
    { month: "Apr", produksi: 1650, konsumsi: 1100, surplus: 550 },
    { month: "May", produksi: 1820, konsumsi: 1150, surplus: 670 },
    { month: "Jun", produksi: 1950, konsumsi: 1200, surplus: 750 }
  ];

  const prosumerByType = [
    { type: "Rumah Tangga", count: 38250 },
    { type: "Gedung Komersial", count: 4120 },
    { type: "Industri Kecil", count: 2340 },
    { type: "Institusi Publik", count: 524 }
  ];

  const topProsumers = [
    { rank: 1, name: "PT Solar Sejahtera", location: "Jakarta", production: "2,450 MWh" },
    { rank: 2, name: "Kompleks Green Valley", location: "Bandung", production: "1,820 MWh" },
    { rank: 3, name: "Universitas Energi Indonesia", location: "Surabaya", production: "1,540 MWh" },
    { rank: 4, name: "Mall Eco Center", location: "Semarang", production: "1,320 MWh" },
    { rank: 5, name: "Perumahan Solar Hills", location: "Yogyakarta", production: "1,180 MWh" }
  ];

  const benefits = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: "Hemat Biaya Listrik",
      description: "Penghematan hingga 70% biaya listrik bulanan dengan produksi mandiri"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-600" />,
      title: "Pendapatan Tambahan",
      description: "Jual kelebihan produksi ke grid nasional dengan sistem net metering"
    },
    {
      icon: <Award className="w-8 h-8 text-amber-600" />,
      title: "Insentif & Subsidi",
      description: "Subsidi instalasi hingga 50% dan pembebasan pajak 3 tahun"
    },
    {
      icon: <Users className="w-8 h-8 text-green-700" />,
      title: "Kontribusi Lingkungan",
      description: "Menjadi bagian dari solusi transisi energi berkelanjutan"
    }
  ];

  return (
    <div className="py-12 lg:py-16 bg-transparent">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Prosumer Energi
          </h1>
          <p className="text-lg text-slate-600">
            Dari konsumen pasif menjadi produsen aktif dalam ekosistem energi nasional
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center border border-slate-50">
            <div className="text-3xl font-bold text-green-600 mb-2">45,234</div>
            <div className="text-slate-600">Prosumer Terdaftar</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center border border-slate-50">
            <div className="text-3xl font-bold text-amber-600 mb-2">1,950</div>
            <div className="text-slate-600">MWh Diproduksi (Juni)</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center border border-slate-50">
            <div className="text-3xl font-bold text-green-700 mb-2">750</div>
            <div className="text-slate-600">MWh Surplus ke Grid</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">38%</div>
            <div className="text-slate-600">Pertumbuhan YoY</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Production Trend */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Tren Produksi Energi (MWh)
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="produksi"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Produksi"
                  key="line-produksi"
                />
                <Line
                  type="monotone"
                  dataKey="konsumsi"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Konsumsi"
                  key="line-konsumsi"
                />
                <Line
                  type="monotone"
                  dataKey="surplus"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Surplus ke Grid"
                  key="line-surplus"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Prosumer by Type */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Prosumer Berdasarkan Jenis
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={prosumerByType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="type" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="count" fill="#10b981" name="Jumlah" radius={[8, 8, 0, 0]} key="bar-count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Keuntungan Menjadi Prosumer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Prosumers Leaderboard */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Leaderboard Prosumer
          </h2>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-green-900 to-green-700 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Peringkat</th>
                    <th className="px-6 py-4 text-left">Nama</th>
                    <th className="px-6 py-4 text-left">Lokasi</th>
                    <th className="px-6 py-4 text-left">Produksi (2026)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {topProsumers.map((prosumer) => (
                    <tr key={prosumer.rank} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            prosumer.rank === 1 ? "bg-amber-100 text-amber-700 border border-amber-200 shadow-sm animate-pulse" :
                            prosumer.rank === 2 ? "bg-slate-200 text-slate-700 border border-slate-300" :
                            prosumer.rank === 3 ? "bg-orange-100 text-orange-700 border border-orange-200" :
                            "bg-slate-100 text-slate-500 border border-slate-200"
                          }`}>
                            {prosumer.rank}
                          </span>
                          <span className="font-semibold text-slate-900">
                            {prosumer.rank === 1 ? "Juara Utama" : prosumer.rank === 2 ? "Runner Up" : prosumer.rank === 3 ? "Peringkat Tiga" : `Peringkat ${prosumer.rank}`}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {prosumer.name}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {prosumer.location}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          {prosumer.production}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Registration CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Registration Form */}
          <div className="bg-white rounded-xl shadow-sm p-8 flex flex-col justify-center min-h-[480px]">
            {registered ? (
              <div className="text-center py-8 px-4 flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">
                  Pendaftaran Berhasil!
                </h2>
                <p className="text-slate-600 mb-8 leading-relaxed max-w-md">
                  Pendaftaran Anda sebagai Prosumer CARBONECT telah kami terima. Tim teknis kami akan segera menghubungi Anda dalam waktu 3x24 jam untuk survei kelayakan dan instalasi subsidi DTEN.
                </p>
                <button
                  onClick={() => setRegistered(false)}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                >
                  Daftar Ulang / Pengguna Lain
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">
                  Daftar Sebagai Prosumer
                </h2>
                <p className="text-slate-600 mb-6">
                  Bergabunglah dengan ribuan prosumer yang telah berkontribusi dalam transisi energi nasional
                </p>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setRegistered(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nama Lengkap / Institusi
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Jenis Prosumer
                    </label>
                    <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                      <option>Rumah Tangga</option>
                      <option>Gedung Komersial</option>
                      <option>Industri Kecil</option>
                      <option>Institusi Publik</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Kapasitas Instalasi (kW)
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="contoh: 5"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Lokasi
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Kota/Provinsi"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                  >
                    Daftar Sekarang
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Info Panel */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-green-900 to-green-800 text-white rounded-xl p-8 border border-green-700/30 shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Subsidi Instalasi</h3>
              <div className="text-4xl font-bold mb-2">Hingga 50%</div>
              <p className="text-green-100 mb-4 leading-relaxed">
                Dapatkan subsidi instalasi panel surya untuk rumah atau gedung Anda
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span>
                  <span>Subsidi langsung dari DTEN</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span>
                  <span>Proses approval cepat 7 hari</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span>
                  <span>Gratis konsultasi teknis</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Syarat & Ketentuan
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Memiliki atap atau lahan untuk instalasi panel surya</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Kapasitas minimum 3 kW untuk rumah tangga</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Bersedia mengikuti audit teknis berkala</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Menggunakan komponen bersertifikat SNI</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Paradigm Shift Note */}
        <div className="mt-12 bg-gradient-to-r from-green-900 via-green-800 to-green-700 text-white rounded-2xl p-8 lg:p-12 text-center shadow-xl border border-green-800/10">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Pergeseran Paradigma Energi
          </h2>
          <p className="text-lg text-green-50 max-w-3xl mx-auto leading-relaxed">
            CARBONECT menegaskan transformasi masyarakat dari konsumen pasif menjadi prosumer aktif,
            dimana setiap individu dan institusi dapat berkontribusi langsung dalam sistem energi nasional
            yang berkelanjutan.
          </p>
        </div>
      </div>
    </div>
  );
}
