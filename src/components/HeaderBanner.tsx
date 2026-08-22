"use client";

interface HeaderBannerProps {
  userName?: string;
  title?: string;
  subtitle?: string;
  badgeText?: string;
  onAddTransaction?: () => void;
  onViewReport?: () => void;
}

export default function HeaderBanner({
  userName = "Hanif",
  title = "Selamat Datang Kembali",
  subtitle = "Kelola finansial Anda dengan analisis presisi dan performa transaksi real-time.",
  badgeText = "PRO ACCOUNT",
  onAddTransaction,
  onViewReport,
}: HeaderBannerProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-white via-slate-50/80 to-emerald-50/40 p-6 sm:p-7 rounded-[28px] border border-slate-200/80 shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-md">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 text-[10px] font-black tracking-widest uppercase border border-emerald-500/20 shadow-2xl">
              ✨ {badgeText}
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Minggu, 23 Agustus 2026
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0d2d2a] tracking-tight">
            {title}, {userName}! 👋
          </h1>
          <p className="text-xs text-slate-500 font-medium max-w-xl leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onAddTransaction && (
            <button
              onClick={onAddTransaction}
              className="bg-[#0d2d2a] hover:bg-[#13423d] text-white font-bold rounded-2xl px-5 py-3 text-xs transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <div className="w-5 h-5 rounded-lg bg-emerald-400/20 flex items-center justify-center group-hover:bg-emerald-400 group-hover:text-[#0d2d2a] transition-all">
                <svg className="w-3.5 h-3.5 text-emerald-400 group-hover:text-[#0d2d2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <span>Tambah Transaksi</span>
            </button>
          )}

          {onViewReport && (
            <button
              onClick={onViewReport}
              className="bg-white hover:bg-slate-100 text-[#0d2d2a] font-bold rounded-2xl px-4 py-3 text-xs transition-all duration-200 border border-slate-200/90 shadow-sm flex items-center gap-2 cursor-pointer active:scale-95 hover:border-slate-300"
            >
              <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>Laporan</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
