import { Outlet, Link, useLocation } from "react-router";
import { Search, Menu, X, HelpCircle } from "lucide-react";
import { useState } from "react";
import logoImage from "../../imports/image.png";

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/dashboard", label: "Data Hub" },
    { path: "/policies", label: "Kebijakan" },
    { path: "/programs", label: "Program & Proyek" },
    { path: "/transparency", label: "Transparansi" },
    { path: "/prosumer", label: "Prosumer" },
    { path: "/report-hub", label: "Report Hub" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-100/70 to-zinc-200/50 relative overflow-hidden flex flex-col justify-between">
      {/* Subtle Premium Background Mesh & Dot Patterns */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Ambient Glows - Increased Opacity for Premium Visibility */}
        <div className="absolute top-[5%] left-[-15%] w-[600px] h-[600px] bg-emerald-400/15 rounded-full blur-[110px] mix-blend-multiply"></div>
        {/* Soft Ambient Glows - Increased Opacity for Premium Visibility */}
        <div className="absolute top-[5%] left-[-15%] w-[600px] h-[600px] bg-emerald-400/15 rounded-full blur-[110px] mix-blend-multiply"></div>
        <div className="absolute top-[35%] right-[-15%] w-[700px] h-[700px] bg-amber-400/10 rounded-full blur-[130px] mix-blend-multiply"></div>
        <div className="absolute bottom-[15%] left-[5%] w-[650px] h-[650px] bg-teal-400/15 rounded-full blur-[110px] mix-blend-multiply"></div>
        
        {/* Modern Visible Mesh Grid Lines */}
        <div 
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #000 1px, transparent 1px),
              linear-gradient(to bottom, #000 1px, transparent 1px)
            `,
            backgroundSize: "44px 44px"
          }}
        ></div>

        {/* Elegant Dot Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.6]"
          style={{
            backgroundImage: "radial-gradient(rgba(15, 118, 110, 0.18) 1.5px, transparent 1.5px)",
            backgroundSize: "22px 22px"
          }}
        ></div>
      </div>
      
      {/* Relative container wrapper to overlay on background elements */}
      <div className="relative z-10 flex flex-col min-h-screen justify-between w-full">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-20">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-3">
                <img src={logoImage} alt="CARBONECT" className="h-10 lg:h-12" />
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      location.pathname === item.path
                        ? "bg-green-600 text-white font-medium"
                        : "text-slate-700 hover:bg-green-50 hover:text-green-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5 text-slate-600" />
                </button>
                <Link
                  to="/report-hub"
                  className="hidden sm:flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Pusat Bantuan</span>
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-2 hover:bg-green-50 rounded-lg transition-colors"
                  aria-label="Menu"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6 text-slate-700" />
                  ) : (
                    <Menu className="w-6 h-6 text-slate-700" />
                  )}
                </button>
              </div>
            </div>

            {/* Search Bar */}
            {searchOpen && (
              <div className="py-4 border-t">
                <input
                  type="text"
                  placeholder="Cari program, kebijakan, atau data..."
                  className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  autoFocus
                />
              </div>
            )}
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t bg-white">
              <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg transition-all ${
                      location.pathname === item.path
                        ? "bg-green-600 text-white"
                        : "text-slate-700 hover:bg-green-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="flex-grow">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-b from-green-950 to-black text-white mt-20 border-t border-green-900/30">
          <div className="container mx-auto px-4 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="inline-block bg-white/10 backdrop-blur-sm p-2 rounded-xl mb-4">
                  <img src={logoImage} alt="CARBONECT" className="h-8 md:h-10" />
                </div>
                <p className="text-green-200/70 text-sm leading-relaxed">
                  Sistem terpadu untuk transisi energi dan pengelolaan pajak karbon di Indonesia
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-green-400">Navigasi</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link to="/about" className="text-green-200/60 hover:text-amber-400">Tentang Kami</Link></li>
                  <li><Link to="/dashboard" className="text-green-200/60 hover:text-amber-400">Dashboard</Link></li>
                  <li><Link to="/policies" className="text-green-200/60 hover:text-amber-400">Kebijakan</Link></li>
                  <li><Link to="/programs" className="text-green-200/60 hover:text-amber-400">Program</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-green-400">Transparansi</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link to="/transparency" className="text-green-200/60 hover:text-amber-400">Pengawasan</Link></li>
                  <li><Link to="/prosumer" className="text-green-200/60 hover:text-amber-400">Prosumer Energi</Link></li>
                  <li><Link to="/report-hub" className="text-green-200/60 hover:text-amber-400">Pelaporan</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-green-400">Kontak</h3>
                <p className="text-green-200/70 text-sm mb-2 font-medium">BITEN - Badan Integrasi Transisi Energi Nasional</p>
                <p className="text-green-200/60 text-sm">Email: info@carbonect.go.id</p>
              </div>
            </div>
            <div className="border-t border-green-900/40 mt-8 pt-8 text-center text-green-300/40 text-sm">
              <p>&copy; 2026 CARBONECT. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

