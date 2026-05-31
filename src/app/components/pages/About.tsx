import { Network, Shield, Users, Zap, Factory, Coins, Building2, Target, BarChart3, RefreshCw } from "lucide-react";

export function About() {
  return (
    <div className="py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Tentang CARBONECT
          </h1>
          <p className="text-xl text-slate-600">
            Sistem Terintegrasi untuk Transisi Energi Berkelanjutan
          </p>
        </div>

        {/* Main Description */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Pendekatan Sistemik dan Integratif
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              CARBONECT merupakan kerangka kebijakan terpadu yang menghubungkan tiga pilar utama:
              <span className="font-semibold text-green-700"> fiskal, regulasi, dan sosial</span> dalam
              satu ekosistem yang kohesif. Sistem ini dirancang untuk mengatasi fragmentasi kebijakan
              energi yang selama ini menghambat akselerasi transisi energi di Indonesia.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Melalui integrasi antara pajak karbon, energi terbarukan, dan elektrifikasi transportasi,
              CARBONECT menciptakan siklus kebijakan yang berkelanjutan dimana pendapatan dari pajak
              karbon dialokasikan kembali untuk mendanai program transisi energi, menciptakan sistem
              yang dapat membiayai dirinya sendiri (self-financing mechanism).
            </p>
          </div>
        </div>

        {/* Integration Diagram */}
        <div className="max-w-5xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Diagram Integrasi CARBONECT
          </h2>
          <div className="bg-gradient-to-br from-green-50/60 via-slate-50/40 to-amber-50/20 border border-green-100 rounded-2xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Pilar Fiskal */}
              <div className="bg-white rounded-xl p-6 shadow-md border border-slate-50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Pilar Fiskal</h3>
                </div>
                <ul className="space-y-2 text-slate-700">
                  <li>• Pajak Karbon</li>
                  <li>• Dana Transisi Energi (DTEN)</li>
                  <li>• Insentif Fiskal</li>
                  <li>• Subsidi Terbarukan</li>
                </ul>
              </div>

              {/* Pilar Regulasi */}
              <div className="bg-white rounded-xl p-6 shadow-md border border-slate-50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Pilar Regulasi</h3>
                </div>
                <ul className="space-y-2 text-slate-700">
                  <li>• Kebijakan Energi</li>
                  <li>• Standar Emisi</li>
                  <li>• Regulasi Transportasi</li>
                  <li>• Perizinan Terbarukan</li>
                </ul>
              </div>

              {/* Pilar Sosial */}
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Pilar Sosial</h3>
                </div>
                <ul className="space-y-2 text-slate-700">
                  <li>• Program Prosumer</li>
                  <li>• Edukasi Publik</li>
                  <li>• Partisipasi Masyarakat</li>
                  <li>• Just Transition</li>
                </ul>
              </div>
            </div>

            {/* BITEN Integration */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Network className="w-10 h-10" />
                <h3 className="text-2xl font-bold">BITEN</h3>
              </div>
              <p className="text-green-100 text-lg">
                Badan Integrasi Transisi Energi Nasional sebagai integrator utama kebijakan
              </p>
            </div>
          </div>
        </div>

        {/* Flow Mechanism */}
        <div className="max-w-5xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Mekanisme Aliran Dana
          </h2>
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12 border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-red-100">
                  <Factory className="w-7 h-7 text-red-500" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">1. Emisi</h4>
                <p className="text-sm text-slate-600">Industri menghasilkan emisi karbon</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-orange-100">
                  <Coins className="w-7 h-7 text-orange-500" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">2. Pajak Karbon</h4>
                <p className="text-sm text-slate-600">Pajak dikenakan berdasarkan emisi</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-green-100">
                  <Building2 className="w-7 h-7 text-green-500" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">3. Dana Transisi</h4>
                <p className="text-sm text-slate-600">Dialokasikan ke DTEN</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-3 border border-amber-100">
                  <Zap className="w-7 h-7 text-amber-500" />
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">4. Program Energi</h4>
                <p className="text-sm text-slate-600">Investasi energi terbarukan</p>
              </div>
            </div>

            <div className="mt-8 p-6 bg-green-50/50 border border-green-100 rounded-xl">
              <p className="text-center text-slate-700">
                Siklus ini menciptakan <span className="font-semibold text-green-700">self-financing mechanism</span> yang berkelanjutan
              </p>
            </div>
          </div>
        </div>

        {/* Novelty Section */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-green-900 to-green-700 text-white rounded-2xl p-8 lg:p-12 shadow-xl">
            <h2 className="text-3xl font-bold mb-8 text-center">Keunggulan CARBONECT</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Pendekatan Sistemik</h3>
                </div>
                <p className="text-green-50 text-sm leading-relaxed">
                  Mengintegrasikan seluruh aspek kebijakan energi dalam satu kerangka terpadu,
                  menghilangkan silo antar sektor
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Transparansi Data</h3>
                </div>
                <p className="text-green-50 text-sm leading-relaxed">
                  Platform digital real-time untuk monitoring dana, emisi, dan progres program
                  dengan akuntabilitas penuh
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                    <RefreshCw className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Self-Financing</h3>
                </div>
                <p className="text-green-50 text-sm leading-relaxed">
                  Mekanisme pembiayaan mandiri melalui alokasi pajak karbon langsung ke program
                  transisi energi
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold">Partisipasi Publik</h3>
                </div>
                <p className="text-green-50 text-sm leading-relaxed">
                  Mengubah masyarakat dari konsumen pasif menjadi prosumer aktif dalam ekosistem
                  energi nasional
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
