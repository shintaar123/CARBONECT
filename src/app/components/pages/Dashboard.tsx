import { useState } from "react";
import { TrendingDown, DollarSign, Briefcase, Users, MapPin, Info } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { IndonesiaMapSVG } from "../IndonesiaMapSVG";

export function Dashboard() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const emissionData = [
    { month: "Jan", emisi: 850, target: 900 },
    { month: "Feb", emisi: 820, target: 880 },
    { month: "Mar", emisi: 780, target: 860 },
    { month: "Apr", emisi: 750, target: 840 },
    { month: "May", emisi: 720, target: 820 },
    { month: "Jun", emisi: 690, target: 800 },
  ];

  const fundAllocation = [
    { name: "Energi Terbarukan", value: 45, color: "#10b981" },
    { name: "Elektrifikasi Transport", value: 30, color: "#3b82f6" },
    { name: "Subsidi Prosumer", value: 15, color: "#8b5cf6" },
    { name: "R&D", value: 10, color: "#f59e0b" },
  ];

  const projectsByProvince = [
    { province: "Jawa Barat", projects: 52 },
    { province: "Jawa Tengah", projects: 48 },
    { province: "Jawa Timur", projects: 45 },
    { province: "Sumatra Utara", projects: 38 },
    { province: "Kalimantan Timur", projects: 32 },
    { province: "Sulawesi Selatan", projects: 28 },
  ];

  const stats = [
    {
      label: "Total Dana Transisi",
      value: "Rp 2.5 Triliun",
      change: "+12%",
      icon: <DollarSign className="w-6 h-6" />,
      color: "bg-green-500"
    },
    {
      label: "Proyek Aktif",
      value: "347",
      change: "+23",
      icon: <Briefcase className="w-6 h-6" />,
      color: "bg-blue-500"
    },
    {
      label: "Penurunan Emisi",
      value: "-18.5%",
      change: "Target: -20%",
      icon: <TrendingDown className="w-6 h-6" />,
      color: "bg-purple-500"
    },
    {
      label: "Prosumer Terdaftar",
      value: "45,234",
      change: "+1,234",
      icon: <Users className="w-6 h-6" />,
      color: "bg-orange-500"
    },
  ];

  return (
    <div className="py-12 lg:py-16 bg-transparent">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
            Data Hub CARBONECT
          </h1>
          <p className="text-lg text-slate-600">
            Monitoring real-time transisi energi dan pengelolaan dana karbon
          </p>
          <div className="text-sm text-slate-500 mt-2">
            Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} text-white p-3 rounded-lg`}>
                  {stat.icon}
                </div>
                <span className="text-sm text-green-600 font-medium">
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Emission Trend */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Tren Emisi Karbon (Mt CO₂e)
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={emissionData}>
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
                  dataKey="emisi"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Emisi Aktual"
                  dot={{ fill: '#10b981', r: 5 }}
                  key="line-emisi"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Target"
                  dot={{ fill: '#3b82f6', r: 4 }}
                  key="line-target"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Fund Allocation */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Alokasi Dana DTEN (%)
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={fundAllocation}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  key="pie-fund-allocation"
                >
                  {fundAllocation.map((entry, index) => (
                    <Cell key={`cell-${entry.name}-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Projects by Province */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            Sebaran Proyek per Provinsi
          </h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={projectsByProvince}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="province" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="projects" fill="#10b981" name="Jumlah Proyek" radius={[8, 8, 0, 0]} key="bar-projects" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Map Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-green-600" />
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Peta Sebaran Proyek Indonesia
                </h2>
                <p className="text-sm text-slate-500">
                  Arahkan kursor atau klik wilayah pulau untuk melihat visualisasi proyek aktif
                </p>
              </div>
            </div>
            
            {activeRegion && (
              <button 
                onClick={() => setActiveRegion(null)}
                className="self-start md:self-auto text-xs font-semibold px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md transition-colors"
              >
                Reset Peta
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* SVG Map Container */}
            <div className="lg:col-span-2 bg-gradient-to-br from-slate-50 to-blue-50/30 rounded-2xl p-4 md:p-6 border border-slate-100 flex items-center justify-center min-h-[300px] relative overflow-hidden group">
              <IndonesiaMapSVG activeRegion={activeRegion} setActiveRegion={setActiveRegion} />
            </div>

            {/* Region Details Side Panel */}
            <div className="flex flex-col justify-between gap-6">
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                {/* Jawa Card */}
                <div 
                  className={`border rounded-xl p-3 transition-all cursor-pointer ${
                    activeRegion === "Jawa" 
                      ? "bg-emerald-50 border-emerald-300 ring-2 ring-emerald-100 shadow-sm font-semibold" 
                      : "bg-white border-slate-150 hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveRegion("Jawa")}
                  onMouseEnter={() => setActiveRegion("Jawa")}
                  onMouseLeave={() => setActiveRegion(null)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Wilayah Jawa</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">127 Proyek</div>
                  <p className="text-[11px] text-slate-500">Fokus: Panel Surya Rooftop & Biomassa</p>
                </div>

                {/* Sumatra Card */}
                <div 
                  className={`border rounded-xl p-3 transition-all cursor-pointer ${
                    activeRegion === "Sumatra" 
                      ? "bg-blue-50 border-blue-300 ring-2 ring-blue-100 shadow-sm font-semibold" 
                      : "bg-white border-slate-150 hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveRegion("Sumatra")}
                  onMouseEnter={() => setActiveRegion("Sumatra")}
                  onMouseLeave={() => setActiveRegion(null)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800">Wilayah Sumatra</span>
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">85 Proyek</div>
                  <p className="text-[11px] text-slate-500">Fokus: Panas Bumi & Mikrohidro</p>
                </div>

                {/* Kalimantan Card */}
                <div 
                  className={`border rounded-xl p-3 transition-all cursor-pointer ${
                    activeRegion === "Kalimantan" 
                      ? "bg-purple-50 border-purple-300 ring-2 ring-purple-100 shadow-sm font-semibold" 
                      : "bg-white border-slate-150 hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveRegion("Kalimantan")}
                  onMouseEnter={() => setActiveRegion("Kalimantan")}
                  onMouseLeave={() => setActiveRegion(null)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-800">Wilayah Kalimantan</span>
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">72 Proyek</div>
                  <p className="text-[11px] text-slate-500">Fokus: Solar Farm & Restorasi Hutan</p>
                </div>

                {/* Sulawesi Card */}
                <div 
                  className={`border rounded-xl p-3 transition-all cursor-pointer ${
                    activeRegion === "Sulawesi" 
                      ? "bg-pink-50 border-pink-300 ring-2 ring-pink-100 shadow-sm font-semibold" 
                      : "bg-white border-slate-150 hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveRegion("Sulawesi")}
                  onMouseEnter={() => setActiveRegion("Sulawesi")}
                  onMouseLeave={() => setActiveRegion(null)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-pink-800">Wilayah Sulawesi</span>
                    <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">54 Proyek</div>
                  <p className="text-[11px] text-slate-500">Fokus: PLTA & Pembangkit Bayu (Angin)</p>
                </div>

                {/* Indonesia Timur Card */}
                <div 
                  className={`border rounded-xl p-3 transition-all cursor-pointer ${
                    activeRegion === "Indonesia Timur" 
                      ? "bg-amber-50 border-amber-300 ring-2 ring-amber-100 shadow-sm font-semibold" 
                      : "bg-white border-slate-150 hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveRegion("Indonesia Timur")}
                  onMouseEnter={() => setActiveRegion("Indonesia Timur")}
                  onMouseLeave={() => setActiveRegion(null)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Indonesia Timur</span>
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">63 Proyek</div>
                  <p className="text-[11px] text-slate-500">Fokus: Surya Mini-Grid & Kelautan</p>
                </div>
              </div>

              {/* Dynamic Info Panel */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-150 min-h-[110px]">
                {activeRegion ? (
                  <div>
                    <div className="flex items-center gap-2 text-slate-700 font-bold mb-1 text-sm">
                      <Info className="w-4 h-4 text-green-600" />
                      <span>Transisi di {activeRegion}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeRegion === "Jawa" && "Wilayah Jawa mendominasi jumlah proyek karena konsumsi energi tinggi dan dukungan jaringan interkoneksi cerdas (smart grid) untuk perumahan dan industri."}
                      {activeRegion === "Sumatra" && "Memiliki potensi hidrotermal terbesar di Indonesia. Proyek difokuskan pada pemanfaatan energi geotermal dan sungai-sungai besar untuk PLTA."}
                      {activeRegion === "Kalimantan" && "Transisi energi hijau berfokus pada dekarbonisasi industri pertambangan, penanaman hutan kembali (carbon sink), serta panel surya skala kawasan."}
                      {activeRegion === "Sulawesi" && "Dilengkapi dengan potensi PLTA melimpah dan PLTB (Pembangkit Listrik Tenaga Bayu/Angin) Sidrap/Jeneponto yang menjadi pionir di Asia Tenggara."}
                      {activeRegion === "Indonesia Timur" && "Kepulauan Nusa Tenggara, Maluku, dan Papua memiliki intensitas radiasi matahari sangat tinggi, sangat cocok untuk pembangkit listrik surya off-grid desa mandiri."}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <span className="text-xs text-slate-500 block">Arahkan kursor ke pulau pada peta atau pilih kartu wilayah di atas untuk melihat ringkasan strategis wilayah.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
