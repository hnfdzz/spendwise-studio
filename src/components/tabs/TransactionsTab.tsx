"use client";

import { useState } from "react";

interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  date: string;
  paymentMethod: string;
  notes?: string;
}

interface TransactionsTabProps {
  transactions: Transaction[];
  formatRupiah: (val: number) => string;
  onDeleteTransaction: (id: string) => void;
  onOpenEditModal: (tx: Transaction) => void;
  onExportCSV: () => void;
}

export default function TransactionsTab({
  transactions,
  formatRupiah,
  onDeleteTransaction,
  onOpenEditModal,
  onExportCSV,
}: TransactionsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"ALL" | "INCOME" | "EXPENSE">("ALL");

  // Filtering interaktif
  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch = tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "ALL" ? true : tx.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-5 transition-all duration-500 ease-out">
      {/* Header Tab */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-[#0d2d2a]">Daftar Riwayat Transaksi</h2>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Kelola dan pantau seluruh catatan transaksi keuangan Anda.</p>
        </div>
        <button
          onClick={onExportCSV}
          className="bg-[#0d2d2a] hover:bg-[#13423d] text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>📊</span>
          <span>Ekspor CSV</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-[24px] border border-slate-200/80 shadow-sm">
        <div className="w-full sm:w-80 relative">
          <input
            type="text"
            placeholder="Cari transaksi atau kategori..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-emerald-500 transition-all"
          />
          <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          {[
            { label: "Semua", key: "ALL" },
            { label: "Pemasukan", key: "INCOME" },
            { label: "Pengeluaran", key: "EXPENSE" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setTypeFilter(item.key as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                typeFilter === item.key
                  ? "bg-[#0d2d2a] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Transaksi */}
      <div className="bg-white rounded-[28px] border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-[10px] text-slate-400 font-black uppercase tracking-wider">
                <th className="p-4 pl-6">Deskripsi</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Metode</th>
                <th className="p-4">Tanggal</th>
                <th className="p-4">Nominal</th>
                <th className="p-4 pr-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 pl-6 font-bold text-[#0d2d2a]">
                      {tx.title}
                    </td>
                    <td className="p-4 text-slate-500">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-semibold">
                        {tx.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500">{tx.paymentMethod}</td>
                    <td className="p-4 text-slate-400 font-mono text-[11px]">{tx.date}</td>
                    <td className={`p-4 font-black ${tx.type === "INCOME" ? "text-emerald-600" : "text-rose-600"}`}>
                      {tx.type === "INCOME" ? "+" : "-"}{formatRupiah(tx.amount)}
                    </td>
                    <td className="p-4 pr-6 text-right space-x-3">
                      <button
                        onClick={() => onOpenEditModal(tx)}
                        className="text-blue-600 hover:text-blue-800 font-bold hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDeleteTransaction(tx.id)}
                        className="text-rose-600 hover:text-rose-800 font-bold hover:underline cursor-pointer"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 text-xs">
                    Tidak ada transaksi yang cocok dengan pencarian Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
