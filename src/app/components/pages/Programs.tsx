import { CheckCircle2, Clock, TrendingUp } from "lucide-react";

export function Programs() {
  const programs = [
    {
      id: 1,
      title: "Subsidi Kendaraan Listrik Nasional",
      category: "Elektrifikasi Transportasi",
      budget: "Rp 850 Miliar",
      progress: 68,
      status: "Berjalan",
      description: "Program subsidi pembelian kendaraan listrik untuk masyarakat dengan fokus pada kendaraan roda dua dan roda empat produksi lokal",
      milestones: [
        { label: "Pendaftaran peserta", completed: true },
        { label: "Distribusi subsidi tahap 1", completed: true },
        { label: "Distribusi subsidi tahap 2", completed: false },
        { label: "Evaluasi dampak", completed: false }
      ],
      metrics: {
        target: "50,000 unit",
        achieved: "34,200 unit",
        beneficiaries: "32,450 keluarga"
      }
    },
    {
      id: 2,
      title: "Pembangunan Charging Station Nasional",
      category: "Infrastruktur",
      budget: "Rp 1.2 Triliun",
      progress: 32,
      status: "Berjalan",
      description: "Pembangunan 10,000 charging station di seluruh Indonesia dengan prioritas di wilayah urban dan jalur tol",
      milestones: [
        { label: "Survey lokasi", completed: true },
        { label: "Konstruksi fase 1", completed: true },
        { label: "Konstruksi fase 2", completed: false },
        { label: "Operasional penuh", completed: false }
      ],
      metrics: {
        target: "10,000 stasiun",
        achieved: "3,247 stasiun",
        beneficiaries: "127 kota"
      }
    },
    {
      id: 3,
      title: "Program Pengembangan Solar Rooftop",
      category: "Energi Terbarukan",
      budget: "Rp 2.1 Triliun",
      progress: 45,
      status: "Berjalan",
      description: "Mendorong adopsi panel surya atap untuk rumah tangga dan gedung komersial dengan subsidi instalasi",
      milestones: [
        { label: "Sosialisasi program", completed: true },
        { label: "Instalasi batch 1-5", completed: true },
        { label: "Instalasi batch 6-10", completed: false },
        { label: "Integrasi grid nasional", completed: false }
      ],
      metrics: {
        target: "100,000 instalasi",
        achieved: "45,234 instalasi",
        beneficiaries: "42,890 prosumer"
      }
    },
    {
      id: 4,
      title: "Konversi Bus Transjakarta Listrik",
      category: "Transportasi Publik",
      budget: "Rp 3.5 Triliun",
      progress: 28,
      status: "Tahap 1",
      description: "Penggantian armada bus konvensional dengan bus listrik untuk transportasi publik DKI Jakarta",
      milestones: [
        { label: "Procurement bus listrik", completed: true },
        { label: "Pelatihan pengemudi", completed: true },
        { label: "Operasional koridor prioritas", completed: false },
        { label: "Ekspansi ke semua koridor", completed: false }
      ],
      metrics: {
        target: "5,000 unit",
        achieved: "1,420 unit",
        beneficiaries: "2.5 juta penumpang/hari"
      }
    },
    {
      id: 5,
      title: "Pembangkit Listrik Tenaga Angin Offshore",
      category: "Energi Terbarukan",
      budget: "Rp 15 Triliun",
      progress: 12,
      status: "Tahap Awal",
      description: "Pengembangan pembangkit listrik tenaga angin lepas pantai dengan kapasitas total 2 GW",
      milestones: [
        { label: "Studi kelayakan", completed: true },
        { label: "Izin lingkungan", completed: false },
        { label: "Konstruksi tahap 1", completed: false },
        { label: "Operasional komersial", completed: false }
      ],
      metrics: {
        target: "2,000 MW",
        achieved: "240 MW",
        beneficiaries: "5 provinsi pesisir"
      }
    },
    {
      id: 6,
      title: "Program Retrofit Industri Hijau",
      category: "Efisiensi Energi",
      budget: "Rp 4.2 Triliun",
      progress: 55,
      status: "Berjalan",
      description: "Program insentif untuk upgrade teknologi industri menuju proses produksi rendah emisi",
      milestones: [
        { label: "Audit energi industri", completed: true },
        { label: "Implementasi retrofit batch 1", completed: true },
        { label: "Implementasi retrofit batch 2", completed: true },
        { label: "Sertifikasi green industry", completed: false }
      ],
      metrics: {
        target: "500 industri",
        achieved: "275 industri",
        beneficiaries: "18 sektor industri"
      }
    }
  ];

  return (
    <div className="py-12 lg:py-16 bg-transparent">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Program & Proyek CARBONECT
          </h1>
          <p className="text-lg text-slate-600">
            Implementasi konkret kebijakan transisi energi yang dapat diukur dan dievaluasi
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-50">
            <div className="text-3xl font-bold text-green-600 mb-2">347</div>
            <div className="text-slate-600">Total Proyek Aktif</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-50">
            <div className="text-3xl font-bold text-amber-600 mb-2">Rp 27.8T</div>
            <div className="text-slate-600">Total Anggaran</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-50">
            <div className="text-3xl font-bold text-green-700 mb-2">41%</div>
            <div className="text-slate-600">Rata-rata Progress</div>
          </div>
        </div>

        {/* Programs List */}
        <div className="space-y-6">
          {programs.map((program) => (
            <div
              key={program.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <div className="p-6 lg:p-8">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-xl lg:text-2xl font-bold text-slate-900">
                        {program.title}
                      </h2>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                        program.status === 'Berjalan'
                          ? 'bg-green-100 text-green-700'
                          : program.status === 'Tahap 1'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {program.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span className="px-3 py-1 bg-slate-100 rounded-full">
                        {program.category}
                      </span>
                      <span className="font-semibold text-green-700">
                        {program.budget}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-slate-900">
                        {program.progress}%
                      </div>
                      <div className="text-xs text-slate-600">Progress</div>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-500" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-700 mb-6">
                  {program.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${program.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Milestones */}
                <div className="mb-6">
                  <h3 className="font-semibold text-slate-900 mb-3">Milestone:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {program.milestones.map((milestone, index) => (
                      <div
                        key={index}
                        className={`flex items-start gap-2 p-3 rounded-lg ${
                          milestone.completed
                            ? 'bg-green-50'
                            : 'bg-slate-50'
                        }`}
                      >
                        {milestone.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Clock className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={`text-sm ${
                          milestone.completed
                            ? 'text-green-900'
                            : 'text-slate-600'
                        }`}>
                          {milestone.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 rounded-lg p-4">
                  <div>
                    <div className="text-xs text-slate-600 mb-1">Target</div>
                    <div className="font-semibold text-slate-900">
                      {program.metrics.target}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 mb-1">Tercapai</div>
                    <div className="font-semibold text-green-700">
                      {program.metrics.achieved}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 mb-1">Penerima Manfaat</div>
                    <div className="font-semibold text-amber-700">
                      {program.metrics.beneficiaries}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Implementation Note */}
        <div className="mt-12 bg-gradient-to-r from-green-900 to-green-700 text-white rounded-2xl p-8 lg:p-12 text-center shadow-xl border border-green-800/10">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Implementasi Berbasis Hasil
          </h2>
          <p className="text-lg text-green-50 max-w-3xl mx-auto leading-relaxed">
            CARBONECT tidak berhenti pada tataran konsep, tetapi memiliki implementasi konkret
            yang dapat diukur, dievaluasi, dan dipertanggungjawabkan kepada publik secara transparan.
          </p>
        </div>
      </div>
    </div>
  );
}
