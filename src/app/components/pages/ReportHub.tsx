import { FileText, MessageSquare, HelpCircle, Download, Search } from "lucide-react";

export function ReportHub() {
  const reportCategories = [
    {
      title: "Laporan Penyimpangan",
      icon: <FileText className="w-8 h-8 text-orange-600" />,
      description: "Laporkan dugaan korupsi, markup, atau penyalahgunaan dana program CARBONECT",
      color: "bg-orange-50 border-orange-200"
    },
    {
      title: "Feedback Program",
      icon: <MessageSquare className="w-8 h-8 text-green-600" />,
      description: "Berikan masukan, saran, atau kritik untuk peningkatan program transisi energi",
      color: "bg-green-50 border-green-200"
    },
    {
      title: "Bantuan Teknis",
      icon: <HelpCircle className="w-8 h-8 text-blue-600" />,
      description: "Konsultasi teknis untuk instalasi energi terbarukan atau pendaftaran prosumer",
      color: "bg-blue-50 border-blue-200"
    }
  ];

  const faqItems = [
    {
      question: "Bagaimana cara mendaftar sebagai prosumer?",
      answer: "Anda dapat mendaftar melalui halaman Prosumer Energi, isi formulir pendaftaran, dan tim kami akan menghubungi Anda dalam 3 hari kerja untuk proses verifikasi."
    },
    {
      question: "Berapa lama proses pencairan subsidi kendaraan listrik?",
      answer: "Proses pencairan subsidi memakan waktu 14-21 hari kerja setelah dokumen lengkap diverifikasi oleh tim CARBONECT."
    },
    {
      question: "Bagaimana cara melacak laporan yang sudah saya kirim?",
      answer: "Setiap laporan akan mendapatkan nomor tiket unik. Anda dapat melacak status laporan menggunakan nomor tiket tersebut di bagian 'Lacak Laporan'."
    },
    {
      question: "Apakah laporan saya dijamin kerahasiaannya?",
      answer: "Ya, sistem kami menjamin kerahasiaan identitas pelapor. Anda juga dapat memilih untuk melaporkan secara anonim."
    }
  ];

  const documents = [
    { title: "Panduan Lengkap Program Prosumer", type: "PDF", size: "2.4 MB" },
    { title: "Peraturan Menteri ESDM No. 26/2026", type: "PDF", size: "1.8 MB" },
    { title: "Laporan Audit BPK Q1 2026", type: "PDF", size: "5.2 MB" },
    { title: "Formulir Pendaftaran Subsidi", type: "DOCX", size: "156 KB" },
    { title: "Template Pelaporan Penyimpangan", type: "DOCX", size: "89 KB" }
  ];

  return (
    <div className="py-12 lg:py-16 bg-transparent">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Pusat Pelaporan & Bantuan
          </h1>
          <p className="text-lg text-slate-600">
            Platform terpadu untuk pelaporan, feedback, dan kolaborasi dalam transisi energi
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari bantuan, dokumen, atau FAQ..."
              className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
            />
          </div>
        </div>

        {/* Report Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {reportCategories.map((category, index) => (
            <div
              key={index}
              className={`${category.color} border-2 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer`}
            >
              <div className="mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {category.title}
              </h3>
              <p className="text-slate-700 mb-4">{category.description}</p>
              <button className="text-sm font-medium text-green-700 hover:text-green-800 flex items-center gap-2">
                Buka Formulir →
              </button>
            </div>
          ))}
        </div>

        {/* Track Report Section */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Lacak Status Laporan
            </h2>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Masukkan nomor tiket (contoh: RPT-2026-05-1234)"
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                Lacak
              </button>
            </div>
            <p className="text-sm text-slate-600 mt-3">
              Masukkan nomor tiket yang Anda terima via email setelah mengirim laporan
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <details className="group">
                  <summary className="px-6 py-5 cursor-pointer list-none flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <span className="font-semibold text-slate-900">{item.question}</span>
                    <span className="text-green-600 group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <div className="px-6 pb-5 text-slate-700">
                    {item.answer}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>

        {/* Documents & Resources */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Dokumen & Sumber Daya
          </h2>
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-6">
            <div className="space-y-3">
              {documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{doc.title}</div>
                      <div className="text-sm text-slate-500">{doc.type} • {doc.size}</div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-green-50 rounded-lg transition-colors">
                    <Download className="w-5 h-5 text-green-600" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4">Kontak Langsung</h3>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-green-100 mb-1">Email</div>
                <a href="mailto:support@carbonect.go.id" className="text-lg font-medium hover:underline">
                  support@carbonect.go.id
                </a>
              </div>
              <div>
                <div className="text-sm text-green-100 mb-1">Hotline 24/7</div>
                <a href="tel:1500789" className="text-lg font-medium hover:underline">
                  1500-789
                </a>
              </div>
              <div>
                <div className="text-sm text-green-100 mb-1">WhatsApp</div>
                <a href="https://wa.me/6281234567890" className="text-lg font-medium hover:underline">
                  +62 812-3456-7890
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-900 to-green-800 text-white rounded-xl p-8 border border-green-700/30 shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Jam Operasional</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-green-200">Senin - Jumat</span>
                <span className="font-medium">08:00 - 17:00 WIB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-200">Sabtu</span>
                <span className="font-medium">09:00 - 14:00 WIB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-200">Minggu & Libur</span>
                <span className="font-medium">Hotline Only</span>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-green-700">
              <p className="text-sm text-green-200">
                Untuk urusan mendesak, layanan hotline tersedia 24/7
              </p>
            </div>
          </div>
        </div>

        {/* Collaboration Note */}
        <div className="mt-12 bg-gradient-to-r from-green-900 via-green-800 to-green-700 text-white rounded-2xl p-8 lg:p-12 text-center shadow-xl border border-green-800/10">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Kolaborasi Multi-Aktor
          </h2>
          <p className="text-lg text-green-50 max-w-3xl mx-auto leading-relaxed">
            Transisi energi adalah proses kolaboratif yang melibatkan pemerintah, swasta, akademisi,
            dan masyarakat. Suara Anda penting untuk mewujudkan Indonesia yang lebih berkelanjutan.
          </p>
        </div>
      </div>
    </div>
  );
}
