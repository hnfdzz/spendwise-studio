"use client";

import HeaderBanner from "@/components/HeaderBanner";

interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  date: string;
  paymentMethod: string;
}

interface DashboardTabProps {
  transactions: Transaction[];
  totalIncome: number;
  totalExpense: number;
  totalBalance: number;
  showBalance: boolean;
  setShowBalance: (val: boolean) => void;
  formatRupiah: (val: number) => string;
  onOpenAddModal: () => void;
  onNavigateTab: (tab: any) => void;
}

export default function DashboardTab({
  transactions,
  totalIncome,
  totalExpense,
  totalBalance,
  showBalance,
  setShowBalance,
  formatRupiah,
  onOpenAddModal,
  onNavigateTab,
}: DashboardTabProps) {
  // Hitungan matematika presisi
  const netRatio = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;
  const expenseRatio = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;
  const incomeCount = transactions.filter((t) => t.type === "INCOME").length;

  return (
    <div className="space-y-6 transition-all duration-500 ease-out">
      <HeaderBanner
        userName="Hanif"
        onAddTransaction={onOpenAddModal}
        onViewReport={() => onNavigateTab("Analitik")}
      />

      {/* Ringkasan Finansial Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card Total Saldo */}
        <div className="bg-gradient-to-br from-[#0d2d2a] via-[#103a36] to-[#0a2321] text-white rounded-[26px] p-5 shadow-xl relative overflow-hidden border border-emerald-500/20 flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl group-hover:bg-emerald-400/20 transition-all" />
          <div>
            <div className="flex justify-between items-center text-xs text-emerald-200/80 font-medium">
              <span className="uppercase tracking-wider text-[10px] font-black text-emerald-400">Total Saldo Bersih</span>
              <button onClick={() => setShowBalance(!showBalance)} className="hover:text-white transition-colors cursor-pointer text-sm p-1">
                {showBalance ? "👁️" : "🙈"}
              </button>
            </div>
            <p className="text-2xl font-black text-white mt-2 tracking-tight">
              {showBalance ? formatRupiah(totalBalance) : "••••••••••••"}
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-emerald-500/20 flex items-center justify-between text-[11px]">
            <span className="text-emerald-300 font-bold flex items-center gap-1">
              {netRatio >= 0 ? "📈" : "📉"} {netRatio}% Rasio Surplus
            </span>
            <span className="text-emerald-200/60 font-medium">Agustus 2026</span>
          </div>
        </div>

        {/* Card Pemasukan */}
        <div className="bg-white rounded-[26px] p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-extrabold uppercase tracking-wider text-[10px] text-slate-500">Pemasukan Bulan Ini</span>
              <span className="text-emerald-600 bg-emerald-100/80 px-2 py-1 rounded-xl text-xs font-bold">↓</span>
            </div>
            <p className="text-2xl font-black text-emerald-600 mt-2 tracking-tight">
              {formatRupiah(totalIncome)}
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 font-semibold">{incomeCount} Transaksi Masuk</span>
            <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">Terverifikasi</span>
          </div>
        </div>

        {/* Card Pengeluaran */}
        <div className="bg-white rounded-[26px] p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-extrabold uppercase tracking-wider text-[10px] text-slate-500">Pengeluaran Bulan Ini</span>
              <span className="text-rose-600 bg-rose-100/80 px-2 py-1 rounded-xl text-xs font-bold">↑</span>
            </div>
            <p className="text-2xl font-black text-rose-600 mt-2 tracking-tight">
              {formatRupiah(totalExpense)}
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 font-semibold">{expenseRatio}% dari Pemasukan</span>
            <span className="text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-md">
              {expenseRatio <= 70 ? "Aman" : "Tinggi"}
            </span>
          </div>
        </div>

        {/* Card Estimasi Tabungan */}
        <div className="bg-white rounded-[26px] p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-extrabold uppercase tracking-wider text-[10px] text-slate-500">Estimasi Tabungan</span>
              <span className="text-amber-500 text-sm">💎</span>
            </div>
            <p className="text-2xl font-black text-[#0d2d2a] mt-2 tracking-tight">
              {formatRupiah(Math.max(0, totalBalance))}
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-slate-500 font-semibold">Target Bulanan</span>
            <span className="text-cyan-700 font-extrabold bg-cyan-50 px-2 py-0.5 rounded-md">85% Achieved</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Chart & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Dynamic Interactive Chart */}
        <div className="lg:col-span-7 bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-black text-[#0d2d2a] uppercase tracking-wider">Ringkasan Arus Kas</h3>
              <p className="text-[11px] text-slate-400 font-medium">Perbandingan Masuk vs Keluar Real-time</p>
            </div>
            <button onClick={() => onNavigateTab("Analitik")} className="text-xs font-bold text-emerald-700 hover:text-emerald-900 transition-colors cursor-pointer flex items-center gap-1">
              <span>Analitik Lengkap</span>
              <span>→</span>
            </button>
          </div>

          <div className="h-52 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-100 pb-3">
            {[
              { month: "Mar", inc: 3200000, exp: 1800000 },
              { month: "Apr", inc: 3500000, exp: 2100000 },
              { month: "Mei", inc: 4000000, exp: 2200000 },
              { month: "Jun", inc: 3100000, exp: 2500000 },
              { month: "Jul", inc: 3800000, exp: 1500000 },
              { month: "Agu", inc: totalIncome || 3000000, exp: totalExpense || 1200000 },
            ].map((bar, i) => {
              const maxVal = 5000000;
              const incPercent = Math.min(100, Math.max(10, (bar.inc / maxVal) * 100));
              const expPercent = Math.min(100, Math.max(10, (bar.exp / maxVal) * 100));

              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1.5 h-full relative">
                    <div
                      style={{ height: `${incPercent}%` }}
                      className="w-3.5 bg-emerald-500 rounded-t-md group-hover:bg-emerald-400 transition-all duration-300 shadow-sm"
                      title={`Masuk: ${formatRupiah(bar.inc)}`}
                    />
                    <div
                      style={{ height: `${expPercent}%` }}
                      className="w-3.5 bg-rose-500 rounded-t-md group-hover:bg-rose-400 transition-all duration-300 shadow-sm"
                      title={`Keluar: ${formatRupiah(bar.exp)}`}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 mt-2">{bar.month}</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-6 pt-1 text-[11px] font-bold text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Pemasukan</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span>Pengeluaran</span>
            </div>
          </div>
        </div>

        {/* Transaksi Terakhir Panel */}
        <div className="lg:col-span-5 bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-black text-[#0d2d2a] uppercase tracking-wider">Transaksi Terakhir</h3>
              <p className="text-[11px] text-slate-400 font-medium">Aktivitas finansial terbaru Anda</p>
            </div>
            <button onClick={() => onNavigateTab("Transaksi")} className="text-xs font-bold text-emerald-700 hover:text-emerald-900 transition-colors cursor-pointer">
              Lihat Semua →
            </button>
          </div>

          <div className="space-y-2.5">
            {transactions.slice(0, 4).map((tx) => {
              const isIncome = tx.type === "INCOME";
              return (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 transition-all">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold ${
                      isIncome ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                    }`}>
                      {isIncome ? "↓" : "↑"}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0d2d2a]">{tx.title}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{tx.category} • {tx.paymentMethod}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-black ${isIncome ? "text-emerald-600" : "text-rose-600"}`}>
                    {isIncome ? "+" : "-"}{formatRupiah(tx.amount)}
                  </span>
                </div>
              );
            })}
          </div>

          <button onClick={onOpenAddModal} className="w-full py-3 bg-slate-100 hover:bg-slate-200/90 text-[#0d2d2a] font-bold text-xs rounded-2xl transition-all cursor-pointer active:scale-95">
            + Tambah Catatan Baru
          </button>
        </div>
      </div>
    </div>
  );
}
