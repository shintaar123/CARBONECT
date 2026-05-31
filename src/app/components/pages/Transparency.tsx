import { Shield, Eye, AlertCircle, FileCheck, Users, Star } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export function Transparency() {
  const fundFlow = [
    { source: "Pajak Karbon Industri", amount: 1450, percentage: 58 },
    { source: "Pajak Karbon Transportasi", amount: 725, percentage: 29 },
    { source: "Carbon Trading", amount: 325, percentage: 13 }
  ];

  const budgetAllocation = [
    { name: "Energi Terbarukan", value: 1125, color: "#10b981" },
    { name: "Elektrifikasi Transport", value: 750, color: "#3b82f6" },
    { name: "Subsidi Prosumer", value: 375, color: "#8b5cf6" },
    { name: "R&D & Inovasi", value: 250, color: "#f59e0b" }
  ];

  const oversight = [
    {
      entity: "BITEN",
      role: "Koordinator Utama",
      responsibilities: [
        "Pengelolaan Dana DTEN",
        "Koordinasi antar kementerian",
        "Monitoring implementasi program",
        "Pelaporan publik berkala"
      ],
      icon: <Shield className="w-8 h-8 text-green-600" />
    },
    {
      entity: "BPK",
      role: "Auditor Independen",
      responsibilities: [
        "Audit keuangan triwulanan",
        "Verifikasi alokasi dana",
        "Pemeriksaan kepatuhan",
        "Publikasi hasil audit"
      ],
      icon: <FileCheck className="w-8 h-8 text-blue-600" />
    },
    {
      entity: "KPK",
      role: "Pengawas Anti-Korupsi",
      responsibilities: [
        "Supervisi pengadaan",
        "Investigasi dugaan penyimpangan",
        "Koordinasi dengan penegak hukum",
        "Sistem whistleblowing"
      ],
      icon: <Eye className="w-8 h-8 text-purple-600" />
    },
    {
      entity: "Partisipasi Publik",
      role: "Pengawas Masyarakat",
      responsibilities: [
        "Pelaporan penyimpangan",
        "Feedback program",
        "Usulan perbaikan",
        "Akses data terbuka"
      ],
      icon: <Users className="w-8 h-8 text-orange-600" />
    }
  ];

  const recentReports = [
    { id: 1, date: "2026-05-28", type: "Audit BPK", title: "Audit Triwulan I 2026", status: "Wajar Tanpa Pengecualian", severity: "success" },
    { id: 2, date: "2026-05-15", type: "Laporan Publik", title: "Dugaan Markup Proyek Solar Farm", status: "Dalam Investigasi", severity: "warning" },
    { id: 3, date: "2026-05-10", type: "KPK", title: "Supervisi Pengadaan Charging Station", status: "Tidak Ada Temuan", severity: "success" },
    { id: 4, date: "2026-04-28", type: "BITEN", title: "Laporan Progress Q1 2026", status: "Dipublikasikan", severity: "info" }
  ];

  return (
    <div className="py-12 lg:py-16 bg-transparent">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Transparansi & Pengawasan
          </h1>
          <p className="text-lg text-slate-600">
            Sistem terbuka, akuntabel, dan melibatkan publik sebagai pengawas
          </p>
        </div>

        {/* Fund Flow Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Aliran Dana DTEN
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Revenue Sources */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">
                Sumber Pendapatan (2026)
              </h3>
              <div className="space-y-4">
                {fundFlow.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-700">{item.source}</span>
                      <span className="font-semibold text-slate-900">
                        Rp {item.amount}M
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900">Total Dana DTEN:</span>
                  <span className="text-2xl font-bold text-green-600">
                    Rp 2.5 Triliun
                  </span>
                </div>
              </div>
            </div>

            {/* Budget Allocation */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">
                Alokasi Anggaran
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={budgetAllocation}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: Rp ${value}M`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                    key="pie-budget-allocation"
                  >
                    {budgetAllocation.map((entry, index) => (
                      <Cell key={`cell-budget-${entry.name}-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Oversight Entities */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Mekanisme Pengawasan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {oversight.map((entity, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
              >
                <div className="mb-4">{entity.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {entity.entity}
                </h3>
                <div className="text-sm text-green-600 font-medium mb-4">
                  {entity.role}
                </div>
                <ul className="space-y-2">
                  {entity.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex} className="text-sm text-slate-600 flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Laporan & Temuan Terkini
          </h2>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Tanggal</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Jenis</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Laporan</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {recentReports.map((report) => (
                    <tr key={report.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(report.date).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {report.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900">
                        {report.title}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          report.severity === 'success'
                            ? 'bg-green-100 text-green-700'
                            : report.severity === 'warning'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {report.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Public Participation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Report Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <AlertCircle className="w-8 h-8 text-orange-600" />
              <h2 className="text-2xl font-bold text-slate-900">
                Laporkan Penyimpangan
              </h2>
            </div>
            <p className="text-slate-600 mb-6">
              Masyarakat dapat melaporkan dugaan penyimpangan atau korupsi dalam pelaksanaan program CARBONECT
            </p>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Nama Pelapor (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Anonim"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Jenis Laporan
                </label>
                <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option>Dugaan Korupsi</option>
                  <option>Markup Proyek</option>
                  <option>Penyalahgunaan Dana</option>
                  <option>Lainnya</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Deskripsi Laporan
                </label>
                <textarea
                  rows={4}
                  placeholder="Jelaskan detail penyimpangan yang Anda ketahui..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors"
              >
                Kirim Laporan
              </button>
            </form>
          </div>

          {/* Feedback Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-green-600" />
              <h2 className="text-2xl font-bold text-slate-900">
                Feedback Program
              </h2>
            </div>
            <p className="text-slate-600 mb-6">
              Berikan masukan dan saran untuk peningkatan efektivitas program transisi energi
            </p>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Program yang Diulas
                </label>
                <select className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option>Subsidi Kendaraan Listrik</option>
                  <option>Charging Station</option>
                  <option>Solar Rooftop</option>
                  <option>Program Prosumer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className="w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform text-amber-400 hover:text-amber-500"
                    >
                      <Star className="w-6 h-6 fill-current" />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Feedback Anda
                </label>
                <textarea
                  rows={4}
                  placeholder="Bagikan pengalaman dan saran Anda..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                Kirim Feedback
              </button>
            </form>
          </div>
        </div>

        {/* Good Governance Note */}
        <div className="mt-12 bg-gradient-to-r from-green-900 to-green-700 text-white rounded-2xl p-8 lg:p-12 text-center shadow-xl border border-green-800/10">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Komitmen Good Governance
          </h2>
          <p className="text-lg text-green-50 max-w-3xl mx-auto leading-relaxed">
            Sistem CARBONECT tidak hanya terintegrasi, tetapi juga terbuka, akuntabel, dan melibatkan
            publik sebagai pengawas aktif untuk memastikan integritas pelaksanaan program transisi energi.
          </p>
        </div>
      </div>
    </div>
  );
}
