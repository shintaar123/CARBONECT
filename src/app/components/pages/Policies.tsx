import { FileText, ArrowRight, CheckCircle2, Coins, Zap, Car } from "lucide-react";

export function Policies() {
  const policies = [
    {
      category: "Instrumen Fiskal",
      icon: "fiskal",
      color: "bg-green-100 text-green-700",
      items: [
        {
          title: "Pajak Karbon",
          description: "Pengenaan pajak berbasis emisi CO₂ untuk industri dengan tarif Rp 30/kg CO₂e",
          status: "Berlaku",
          details: [
            "Tarif progresif berdasarkan volume emisi",
            "Mekanisme pelaporan emisi wajib",
            "Sanksi administratif untuk keterlambatan"
          ]
        },
        {
          title: "Dana Transisi Energi Nasional (DTEN)",
          description: "Alokasi khusus dari pajak karbon untuk program transisi energi",
          status: "Aktif",
          details: [
            "100% pajak karbon dialokasikan ke DTEN",
            "Dikelola oleh BITEN",
            "Audit triwulanan oleh BPK"
          ]
        },
        {
          title: "Insentif Fiskal Energi Terbarukan",
          description: "Tax holiday dan super deduction untuk investasi energi bersih",
          status: "Berlaku",
          details: [
            "Tax holiday 5-10 tahun",
            "Super deduction 200% untuk R&D",
            "Pembebasan PPN untuk komponen EBT"
          ]
        }
      ]
    },
    {
      category: "Kebijakan Energi",
      icon: "energi",
      color: "bg-amber-100 text-amber-700",
      items: [
        {
          title: "Target Bauran Energi Terbarukan",
          description: "Target 35% energi terbarukan dalam bauran energi nasional pada 2030",
          status: "Berlaku",
          details: [
            "23% dari energi terbarukan per 2026",
            "Fokus pada solar, wind, dan hydro",
            "Moratorium PLTU batubara baru"
          ]
        },
        {
          title: "Program Prosumer Energi",
          description: "Mendorong masyarakat memproduksi energi mandiri melalui rooftop solar",
          status: "Aktif",
          details: [
            "Subsidi instalasi hingga 50%",
            "Net metering untuk excess power",
            "Sertifikasi prosumer gratis"
          ]
        },
        {
          title: "Standar Efisiensi Energi",
          description: "Regulasi efisiensi minimum untuk bangunan dan peralatan",
          status: "Berlaku",
          details: [
            "Green Building Code mandatory",
            "Label efisiensi energi untuk peralatan",
            "Audit energi wajib untuk industri"
          ]
        }
      ]
    },
    {
      category: "Elektrifikasi Transportasi",
      icon: "transportasi",
      color: "bg-purple-100 text-purple-700",
      items: [
        {
          title: "Subsidi Kendaraan Listrik",
          description: "Program subsidi pembelian kendaraan listrik untuk masyarakat",
          status: "Aktif",
          details: [
            "Subsidi hingga Rp 40 juta per unit",
            "Pembebasan pajak kendaraan 3 tahun",
            "Prioritas untuk kendaraan produksi lokal"
          ]
        },
        {
          title: "Infrastruktur Charging Station",
          description: "Pembangunan 10,000 charging station di seluruh Indonesia",
          status: "Berjalan",
          details: [
            "Target 3,247 unit telah terbangun",
            "Fokus di area urban dan toll road",
            "Kemitraan dengan swasta"
          ]
        },
        {
          title: "Konversi Transportasi Publik",
          description: "Transisi armada transportasi publik ke kendaraan listrik",
          status: "Tahap 1",
          details: [
            "1,500 bus listrik telah beroperasi",
            "Pilot project LRT berbasis listrik",
            "Konversi angkutan kota bertahap"
          ]
        }
      ]
    }
  ];

  return (
    <div className="py-12 lg:py-16 bg-transparent">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Kebijakan Terintegrasi CARBONECT
          </h1>
          <p className="text-lg text-slate-600">
            Instrumen kebijakan fiskal, energi, dan transportasi dalam satu kerangka terpadu
          </p>
        </div>

        {/* Flow Diagram */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-md p-6 lg:p-8 border border-slate-100">
            <div className="flex items-center gap-3 mb-8 border-b pb-4">
              <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="18" r="3" />
                <circle cx="6" cy="6" r="3" />
                <path d="M6 9v7a3 3 0 0 0 3 3h6" />
              </svg>
              <h2 className="text-lg font-bold text-slate-700">
                Alur Integrasi Kebijakan CARBONECT
              </h2>
            </div>
            
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              {/* Pajak Karbon */}
              <div className="flex-1 w-full bg-[#f1f7f1] border border-[#e2ece2] rounded-xl py-6 px-4 text-center transition-all hover:scale-105 shadow-sm">
                <h3 className="text-lg font-bold text-[#446644] mb-1">Pajak Karbon</h3>
                <p className="text-sm text-[#668866]">UU 7/2021</p>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block text-[#668866] text-xl font-bold">➜</div>
              <div className="lg:hidden text-[#668866] text-xl font-bold">▼</div>

              {/* BITEN/DTEN */}
              <div className="flex-1 w-full bg-[#465c46] border border-[#3b4e3b] rounded-xl py-6 px-4 text-center transition-all hover:scale-105 shadow-md">
                <h3 className="text-lg font-bold text-[#e1c58c] mb-1">BITEN/DTEN</h3>
                <p className="text-sm text-[#b2cbb2]">Earmarked Tax</p>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block text-[#668866] text-xl font-bold">➜</div>
              <div className="lg:hidden text-[#668866] text-xl font-bold">▼</div>

              {/* EBT & EV */}
              <div className="flex-1 w-full bg-[#f1f7f1] border border-[#e2ece2] rounded-xl py-6 px-4 text-center transition-all hover:scale-105 shadow-sm">
                <h3 className="text-lg font-bold text-[#446644] mb-1">EBT & EV</h3>
                <p className="text-sm text-[#668866]">Alokasi program</p>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block text-[#668866] text-xl font-bold">➜</div>
              <div className="lg:hidden text-[#668866] text-xl font-bold">▼</div>

              {/* Prosumer */}
              <div className="flex-1 w-full bg-[#ecf7f5] border border-[#d8ebe7] rounded-xl py-6 px-4 text-center transition-all hover:scale-105 shadow-sm">
                <h3 className="text-lg font-bold text-[#3d7068] mb-1">Prosumer</h3>
                <p className="text-sm text-[#5d8d85]">Partisipasi aktif</p>
              </div>

              {/* Arrow */}
              <div className="hidden lg:block text-[#668866] text-xl font-bold">➜</div>
              <div className="lg:hidden text-[#668866] text-xl font-bold">▼</div>

              {/* Kedaulatan Energi */}
              <div className="flex-1 w-full bg-[#f1f7f1] border border-[#e2ece2] rounded-xl py-6 px-4 text-center transition-all hover:scale-105 shadow-sm">
                <h3 className="text-lg font-bold text-[#446644] mb-1">Kedaulatan Energi</h3>
                <p className="text-sm text-[#668866]">Tujuan akhir</p>
              </div>
            </div>
          </div>
        </div>

        {/* Policies List */}
        <div className="space-y-12">
          {policies.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`${category.color} p-3 rounded-xl`}>
                  {category.icon === "fiskal" && <Coins className="w-6 h-6" />}
                  {category.icon === "energi" && <Zap className="w-6 h-6" />}
                  {category.icon === "transportasi" && <Car className="w-6 h-6" />}
                </div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {category.category}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {category.items.map((policy, policyIndex) => (
                  <div
                    key={policyIndex}
                    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <FileText className="w-6 h-6 text-green-600" />
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        policy.status === 'Berlaku' || policy.status === 'Aktif'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {policy.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 mb-3">
                      {policy.title}
                    </h3>

                    <p className="text-slate-600 text-sm mb-4">
                      {policy.description}
                    </p>

                    <div className="space-y-2">
                      {policy.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-slate-600">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Integration Note */}
        <div className="mt-16 bg-gradient-to-r from-green-900 to-green-700 text-white rounded-2xl p-8 lg:p-12 text-center shadow-xl border border-green-800/10">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Integrasi Hukum dan Kebijakan
          </h2>
          <p className="text-lg text-green-50 max-w-3xl mx-auto leading-relaxed">
            Semua instrumen fiskal, energi, dan transportasi tidak lagi berjalan sendiri-sendiri,
            tetapi saling terhubung dalam satu sistem yang kohesif dan saling memperkuat untuk
            mencapai target transisi energi nasional.
          </p>
        </div>
      </div>
    </div>
  );
}
