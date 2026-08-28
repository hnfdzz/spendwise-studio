"use client";

import Link from "next/link";

export default function Home() {
  const tickerItems = [
    "Pencatatan Keuangan Presisi",
    "Analisis Real-Time 100%",
    "Infrastruktur Cloud Terenkripsi",
    "Kelola Anggaran 50/30/20",
    "Laporan Visual Interaktif",
    "Keamanan Data Terjamin",
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between overflow-x-hidden max-w-full selection:bg-blue-600 selection:text-white relative font-sans">
      <style jsx global>{`
        html, body {
          max-width: 100vw;
          overflow-x: hidden;
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 22s linear infinite;
        }
      `}</style>

      {/* Ambient Glow Effects */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 sm:w-80 h-48 sm:h-80 bg-blue-600/15 rounded-full blur-[80px] sm:blur-[130px] pointer-events-none" />
      <div className="absolute bottom-20 right-5 w-48 sm:w-96 h-48 sm:h-96 bg-indigo-600/15 rounded-full blur-[90px] sm:blur-[150px] pointer-events-none" />

      {/* Header Navbar (Disesuaikan Khusus HP) */}
      <header className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-xs shadow-lg shadow-blue-500/30 shrink-0">
            SW
          </div>
          <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1">
            SpendWise <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Tautan 'Masuk' disembunyikan di navbar HP karena sudah ada tombol 'Masuk ke Akun' di tengah */}
          <Link
            href="/login"
            className="hidden sm:inline-block text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Masuk
          </Link>
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-500 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all shadow-lg shadow-blue-600/25 active:scale-95 whitespace-nowrap"
          >
            Buka Dashboard
          </Link>
        </div>
      </header>

      {/* Hero Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-14 text-center space-y-5 sm:space-y-8 flex-1 flex flex-col items-center justify-center w-full">
        
        {/* Pill Badge */}
        <div className="max-w-full px-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-400 text-[10px] sm:text-xs font-semibold shadow-inner max-w-full">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping shrink-0" />
            <span className="truncate">SpendWise Studio v1.0 • Protected Route</span>
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-3 max-w-3xl w-full px-1">
          <h1 className="text-2xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-snug sm:leading-[1.15] break-words">
            Kelola Keuangan Pribadi dengan{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent inline-block">
              Cerdas & Real-Time
            </span>
            .
          </h1>
          <p className="text-xs sm:text-base text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed px-1">
            Platform manajemen arus kas modern dengan analisis mendalam, sinkronisasi cloud terenkripsi, dan antarmuka yang bersih.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1 w-full max-w-[280px] sm:max-w-none mx-auto">
          <Link
            href="/login"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl text-xs transition-all shadow-xl shadow-blue-600/30 active:scale-95 flex items-center justify-center gap-2 group"
          >
            <span>Buka Dashboard</span>
            <svg
              className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white font-bold px-6 py-3 rounded-xl text-xs border border-slate-800 transition-all active:scale-95 text-center"
          >
            Masuk ke Akun
          </Link>
        </div>

        {/* Running Ticker (Marquee Aman untuk HP) */}
        <div className="w-full max-w-full overflow-hidden py-3 my-2 sm:my-4 bg-slate-900/40 border-y border-slate-800/80 rounded-2xl backdrop-blur-sm">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-6 sm:gap-8">
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <div key={index} className="flex items-center gap-6 sm:gap-8 shrink-0">
                <span className="text-[11px] sm:text-xs font-bold text-slate-300 tracking-wider">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60" />
              </div>
            ))}
          </div>
        </div>

        {/* Feature Cards Grid (1 Kolom Rapi di HP) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 w-full pt-1">
          {/* Card 1 */}
          <div className="bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 p-4 sm:p-6 rounded-2xl text-left space-y-2 backdrop-blur-md transition-all group">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Real-time Analytics</h3>
            <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-relaxed">
              Pantau arus kas pemasukan dan pengeluaran secara langsung.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 p-4 sm:p-6 rounded-2xl text-left space-y-2 backdrop-blur-md transition-all group">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-white">Neon Cloud Database</h3>
            <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-relaxed">
              Tersimpan aman di infrastruktur PostgreSQL Serverless.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 p-4 sm:p-6 rounded-2xl text-left space-y-2 backdrop-blur-md transition-all group">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-white">NextAuth Secured</h3>
            <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-relaxed">
              Sistem autentikasi aman berbasis enkripsi kredensial.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 sm:py-6 border-t border-slate-800/80 text-center text-[10px] sm:text-xs text-slate-500 font-medium px-4">
        © SpendWise Studio. All rights reserved.
      </footer>
    </div>
  );
}