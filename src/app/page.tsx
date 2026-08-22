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
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between overflow-x-hidden selection:bg-blue-600 selection:text-white relative font-sans">
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-16px);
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
          width: 200%;
          animation: marquee 22s linear infinite;
        }
      `}</style>

      {/* Ambient Glow */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-blue-600/15 rounded-full blur-[130px] pointer-events-none animate-float-slow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-[150px] pointer-events-none animate-float" />

      {/* Header Navbar */}
      <header className="relative z-20 max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-xs shadow-lg shadow-blue-500/30">
            SW
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1">
            SpendWise <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Masuk
          </Link>
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-600/25 active:scale-95"
          >
            Buka Dashboard
          </Link>
        </div>
      </header>

      {/* Hero Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-10 sm:py-14 text-center space-y-8 flex-1 flex flex-col items-center justify-center">
        <div className="animate-float">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-400 text-xs font-semibold shadow-inner">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            SpendWise Studio v1.0 • Protected Route
          </span>
        </div>

        <div className="space-y-4 max-w-3xl animate-float-slow">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
            Kelola Keuangan Pribadi dengan{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Cerdas & Real-Time
            </span>
            .
          </h1>
          <p className="text-sm sm:text-base text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Platform manajemen arus kas modern dengan analisis mendalam, sinkronisasi cloud terenkripsi, dan antarmuka yang bersih.
          </p>
        </div>

        {/* Action Buttons Redirecting to /login */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full sm:w-auto">
          <Link
            href="/login"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 rounded-2xl text-xs transition-all shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 active:scale-95 hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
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
            className="w-full sm:w-auto bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white font-bold px-7 py-3.5 rounded-2xl text-xs border border-slate-800 transition-all active:scale-95 text-center"
          >
            Masuk ke Akun
          </Link>
        </div>

        {/* Running Ticker */}
        <div className="w-full overflow-hidden py-3.5 my-4 bg-slate-900/40 border-y border-slate-800/80 rounded-2xl backdrop-blur-sm">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <div key={index} className="flex items-center gap-8 shrink-0">
                <span className="text-xs font-bold text-slate-300 tracking-wider">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60" />
              </div>
            ))}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full pt-2">
          <div className="bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 p-6 rounded-3xl text-left space-y-3 backdrop-blur-md transition-all duration-300 hover:border-slate-700 hover:-translate-y-2 group animate-float">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-white">Real-time Analytics</h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Pantau arus kas pemasukan dan pengeluaran secara langsung.
            </p>
          </div>

          <div className="bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 p-6 rounded-3xl text-left space-y-3 backdrop-blur-md transition-all duration-300 hover:border-slate-700 hover:-translate-y-2 group animate-float-slow">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-white">Neon Cloud Database</h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Tersimpan aman di infrastruktur PostgreSQL Serverless.
            </p>
          </div>

          <div className="bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 p-6 rounded-3xl text-left space-y-3 backdrop-blur-md transition-all duration-300 hover:border-slate-700 hover:-translate-y-2 group animate-float">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-white">NextAuth Secured</h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">
              Sistem autentikasi aman berbasis enkripsi kredensial.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 border-t border-slate-800/80 text-center text-xs text-slate-500 font-medium">
        © SpendWise Studio. All rights reserved.
      </footer>
    </div>
  );
}
