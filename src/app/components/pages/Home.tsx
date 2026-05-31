import { Link } from "react-router";
import { ArrowRight, Leaf, Target, Users, TrendingDown } from "lucide-react";
import heroBg from "../../../imports/hero-bg.jpg";

export function Home() {
  const features = [
    {
      icon: <Target className="w-8 h-8 text-green-600" />,
      title: "Sistem Terintegrasi",
      description: "Menghubungkan pilar fiskal, regulasi, dan sosial dalam satu kerangka kebijakan"
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-green-600" />,
      title: "Transparansi Data",
      description: "Monitoring real-time emisi karbon dan alokasi dana transisi energi"
    },
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      title: "Energi Terbarukan",
      description: "Mendorong adopsi energi bersih dan mengurangi ketergantungan fosil"
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Partisipasi Publik",
      description: "Melibatkan masyarakat sebagai prosumer aktif dalam transisi energi"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-900/90 to-slate-950/80" />

        <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-28 relative z-10 w-full">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-green-500/20 backdrop-blur-sm rounded-full mb-6">
              <span className="text-green-200">Sistem Terpadu Transisi Energi Indonesia</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              CARBONECT: Integrasi Kebijakan untuk{" "}
              <span className="text-green-400">Masa Depan Berkelanjutan</span>
            </h1>
            <p className="text-xl lg:text-2xl text-green-100 mb-8 leading-relaxed">
              Platform digital yang menghubungkan pajak karbon, energi terbarukan, dan elektrifikasi transportasi dalam satu ekosistem terintegrasi
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-400 text-white rounded-lg transition-colors"
              >
                Lihat Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-lg transition-colors"
              >
                Pelajari Lebih Lanjut
              </Link>
            </div>
          </div>
        </div>

        {/* Visual Elements */}
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-green-500/20 to-transparent rounded-full blur-3xl"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">2.5T</div>
              <div className="text-slate-600">Dana Transisi (IDR)</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">347</div>
              <div className="text-slate-600">Proyek Aktif</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">-18%</div>
              <div className="text-slate-600">Penurunan Emisi</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">45K</div>
              <div className="text-slate-600">Prosumer Terdaftar</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Mengapa CARBONECT?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Pendekatan sistemik dan integratif yang mengatasi fragmentasi kebijakan energi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Bergabung dalam Transisi Energi
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Daftarkan diri sebagai prosumer energi atau laporkan penyimpangan untuk meningkatkan transparansi sistem
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/prosumer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-colors"
            >
              Daftar Prosumer
            </Link>
            <Link
              to="/report-hub"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-800 hover:bg-green-900 text-white rounded-lg transition-colors"
            >
              Pusat Pelaporan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
