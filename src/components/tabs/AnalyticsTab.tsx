"use client";

import { useState } from "react";

interface AnalyticsTabProps {
  totalIncome: number;
  totalExpense: number;
  formatRupiah: (val: number) => string;
}

export default function AnalyticsTab({ totalIncome, totalExpense, formatRupiah }: AnalyticsTabProps) {
  const [period, setPeriod] = useState<"bulan" | "3bulan" | "tahun">("bulan");

  // Pengali simulasi rentang waktu
  const multiplier = period === "bulan" ? 1 : period === "3bulan" ? 3 : 12;
  const activeIncome = totalIncome * multiplier;
  const activeExpense = totalExpense * multiplier;
  const netSurplus = activeIncome - activeExpense;

  // Kalkulasi rasio matematika
  const savingsRate = activeIncome > 0 ? Math.round((netSurplus / activeIncome) * 100) : 0;
  const expenseRatio = activeIncome > 0 ? Math.round((activeExpense / activeIncome) * 100) : 0;
  
  // Skor Kesehatan Finansial (0 - 100)
  const healthScore = Math.min(100, Math.max(0, Math.round((savingsRate * 1.2) + ((100 - expenseRatio) * 0.8))));

  // Aturan Ideal Anggaran 50 / 30 / 20
  const budgetAnalysis = [
    {
      category: "Kebutuhan Pokok",
      targetPct: 50,
      targetAmount: activeIncome * 0.5,
      actualAmount: activeExpense * 0.55,
      actualPct: activeIncome > 0 ? Math.round(((activeExpense * 0.55) / activeIncome) * 100) : 0,
      color: "bg-emerald-500",
      textColor: "text-emerald-700",
      status: activeExpense * 0.55 <= activeIncome * 0.5 ? "Sesuai Target" : "Mendekati Batas",
      badgeClass: activeExpense * 0.55 <= activeIncome * 0.5 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
    },
    {
      category: "Keinginan & Lifestyle",
      targetPct: 30,
      targetAmount: activeIncome * 0.3,
      actualAmount: activeExpense * 0.45,
      actualPct: activeIncome > 0 ? Math.round(((activeExpense * 0.45) / activeIncome) * 100) : 0,
      color: "bg-amber-500",
      textColor: "text-amber-700",
      status: activeExpense * 0.45 <= activeIncome * 0.3 ? "Aman" : "Beban Tinggi",
      badgeClass: activeExpense * 0.45 <= activeIncome * 0.3 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
    },
    {
      category: "Tabungan & Investasi",
      targetPct: 20,
      targetAmount: activeIncome * 0.2,
      actualAmount: Math.max(0, netSurplus),
      actualPct: savingsRate,
      color: "bg-cyan-500",
      textColor: "text-cyan-700",
      status: savingsRate >= 20 ? "Sangat Sehat" : "Perlu Ditingkatkan",
      badgeClass: savingsRate >= 20 ? "bg-emerald-100 text-emerald-800" : "bg-cyan-100 text-cyan-800"
    }
  ];

  return (
    <div className="space-y-6 transition-all duration-500 ease-out">
      {/* Dynamic Header & Period Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-[#0d2d2a]">Laporan & Analitik Keuangan</h2>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Analisis presisi berdasarkan metode alokasi anggaran 50/30/20.</p>
        </div>

        {/* Interactive Filter Button Group */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl">
          {[
            { id: "bulan", label: "Bulan Ini" },
            { id: "3bulan", label: "3 Bulan" },
            { id: "tahun", label: "Tahun Ini" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setPeriod(item.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                period === item.id
                  ? "bg-[#0d2d2a] text-white shadow-md scale-105"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Financial Health Score & Metrics Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Animated Health Gauge Card */}
        <div className="bg-gradient-to-br from-[#0d2d2a] via-[#123e39] to-[#0a2321] text-white p-6 rounded-[28px] shadow-xl relative overflow-hidden flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300">
          <div className="absolute -top-10 -right-10 w-36 h-36 bg-emerald-400/20 rounded-full blur-2xl group-hover:scale-125 transition-all duration-500" />
          
          <div className="flex justify-between items-center z-10">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Skor Kesehatan Finansial</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 text-[11px] font-bold">Real-time</span>
          </div>

          <div className="my-4 z-10 flex items-baseline gap-2">
            <span className="text-5xl font-black text-white tracking-tight animate-pulse">{healthScore}</span>
            <span className="text-lg font-bold text-emerald-300">/ 100</span>
          </div>

          {/* Dynamic Progress Bar Gauge */}
          <div className="space-y-2 z-10">
            <div className="w-full bg-slate-800/80 rounded-full h-3 overflow-hidden p-0.5 border border-emerald-500/20">
              <div
                className="bg-gradient-to-r from-emerald-400 to-cyan-300 h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${healthScore}%` }}
              />
            </div>
            <p className="text-[11px] text-emerald-200/80 font-medium">
              {healthScore >= 75
                ? "✨ Kondisi sangat ideal! Arus kas Anda seimbang."
                : healthScore >= 50
                ? "⚠️ Cukup stabil, kurangi belanja non-esensial."
                : "🚨 Perlu perbaikan rasio pengeluaran rutin."}
            </p>
          </div>
        </div>

        {/* Ringkasan Pemasukan & Pengeluaran Netto */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
          <h3 className="text-xs font-black text-[#0d2d2a] uppercase tracking-wider">Perhitungan Surplus / Defisit</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 hover:scale-[1.02] transition-all">
              <span className="text-[10px] font-extrabold uppercase text-slate-400">Total Akumulasi Masuk</span>
              <p className="text-lg font-black text-emerald-600 mt-1">{formatRupiah(activeIncome)}</p>
              <span className="text-[10px] font-bold text-emerald-700">100% Pemasukan</span>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 hover:scale-[1.02] transition-all">
              <span className="text-[10px] font-extrabold uppercase text-slate-400">Total Akumulasi Keluar</span>
              <p className="text-lg font-black text-rose-600 mt-1">{formatRupiah(activeExpense)}</p>
              <span className="text-[10px] font-bold text-rose-700">{expenseRatio}% Beban Kas</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:scale-[1.02] transition-all">
              <span className="text-[10px] font-extrabold uppercase text-slate-400">Surplus Finansial Netto</span>
              <p className={`text-lg font-black mt-1 ${netSurplus >= 0 ? "text-[#0d2d2a]" : "text-rose-600"}`}>
                {formatRupiah(netSurplus)}
              </p>
              <span className="text-[10px] font-bold text-slate-500">{savingsRate}% Tabungan Bersih</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Analisis Alokasi Anggaran (50/30/20) */}
      <div className="bg-white rounded-[28px] border border-slate-200/80 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-[#0d2d2a]">Tabel Analisis Alokasi Anggaran Ideal</h3>
            <p className="text-xs text-slate-400 font-medium">Perbandingan batas wajar (Ideal) vs realisasi transaksi pengguna saat ini.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-[10px] text-slate-400 font-black uppercase tracking-wider">
                <th className="p-3.5 pl-4">Kategori Finansial</th>
                <th className="p-3.5">Target Ideal (%)</th>
                <th className="p-3.5">Batas Maksimal</th>
                <th className="p-3.5">Pengeluaran Riil</th>
                <th className="p-3.5">Visual Progres</th>
                <th className="p-3.5 pr-4 text-right">Status Evaluasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium">
              {budgetAnalysis.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="p-4 pl-4 font-bold text-[#0d2d2a] flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                    {item.category}
                  </td>
                  <td className="p-4 font-semibold text-slate-600">{item.targetPct}%</td>
                  <td className="p-4 font-mono text-slate-500">{formatRupiah(item.targetAmount)}</td>
                  <td className={`p-4 font-black ${item.textColor}`}>{formatRupiah(item.actualAmount)}</td>
                  <td className="p-4 w-44">
                    <div className="space-y-1">
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                          style={{ width: `${Math.min(100, item.actualPct)}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{item.actualPct}% terpakai</span>
                    </div>
                  </td>
                  <td className="p-4 pr-4 text-right">
                    <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider ${item.badgeClass}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
