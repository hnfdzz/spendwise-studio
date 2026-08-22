"use client";

import { useState, useEffect } from "react";
import AnalyticsTab from "@/components/tabs/AnalyticsTab";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: "pemasukan" | "pengeluaran";
  category: string;
  date: string;
  paymentMethod?: string;
}

export interface Bill {
  id: string;
  name: string;
  category: string;
  amount: number;
  dueDate: string;
  status: "Belum Bayar" | "Lunas";
  icon: string;
}

const DEFAULT_TRANSACTIONS: Transaction[] = [
  { id: "1", title: "Gaji Bulanan", amount: 8500000, type: "pemasukan", category: "Gaji", date: "2026-08-01", paymentMethod: "Transfer Bank" },
  { id: "2", title: "Belanja Bulanan Supermarket", amount: 1200000, type: "pengeluaran", category: "Kebutuhan Pokok", date: "2026-08-05", paymentMethod: "BCA VA" },
  { id: "3", title: "Project Freelance Web Design", amount: 3500000, type: "pemasukan", category: "Side Income", date: "2026-08-10", paymentMethod: "GoPay" },
  { id: "4", title: "Starbucks Coffee", amount: 50000, type: "pengeluaran", category: "Keinginan", date: "2026-08-22", paymentMethod: "Manual Input" },
];

const DEFAULT_BILLS: Bill[] = [
  { id: "b1", name: "Listrik PLN & Token", category: "Utilitas", amount: 450000, dueDate: "25 Aug 2026", status: "Belum Bayar", icon: "⚡" },
  { id: "b2", name: "Internet Biznet Home 100Mbps", category: "Internet", amount: 375000, dueDate: "28 Aug 2026", status: "Belum Bayar", icon: "🌐" },
  { id: "b3", name: "Air PDAM Langganan", category: "Utilitas", amount: 120000, dueDate: "30 Aug 2026", status: "Belum Bayar", icon: "💧" },
  { id: "b4", name: "Subscription Netflix Premium", category: "Hiburan", amount: 186000, dueDate: "01 Sep 2026", status: "Lunas", icon: "🎬" },
];

const PAYMENT_METHODS = [
  {
    category: "Instant & QR Code",
    methods: [
      { id: "qris", name: "QRIS All Payment", logo: "📱", desc: "Scan via GoPay, OVO, ShopeePay, BCA Mobile" },
    ]
  },
  {
    category: "E-Wallet Instant",
    methods: [
      { id: "gopay", name: "GoPay", logo: "🟢", desc: "Potong saldo GoPay langsung" },
      { id: "ovo", name: "OVO", logo: "🟣", desc: "Notifikasi pembayaran ke aplikasi OVO" },
      { id: "dana", name: "DANA", logo: "🔵", desc: "Dompet digital DANA Indonesia" },
      { id: "shopeepay", name: "ShopeePay", logo: "🟠", desc: "Saldo ShopeePay & SPayLater" },
    ]
  },
  {
    category: "Virtual Account (Cek Otomatis)",
    methods: [
      { id: "bca_va", name: "BCA Virtual Account", logo: "🏦", desc: "BCA Mobile / myBCA / ATM BCA" },
      { id: "mandiri_va", name: "Mandiri Virtual Account", logo: "🏛️", desc: "Livin' by Mandiri" },
      { id: "bri_va", name: "BRI Virtual Account (BRIVA)", logo: "🟦", desc: "BRImo / ATM BRI" },
      { id: "bni_va", name: "BNI Virtual Account", logo: "🟧", desc: "BNI Mobile Banking" },
    ]
  },
  {
    category: "Kartu Kredit / Debit",
    methods: [
      { id: "cc", name: "Kartu Kredit / Debit (Visa/Mastercard)", logo: "💳", desc: "Pembayaran aman dengan 3D Secure" },
    ]
  }
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "analitik" | "transaksi" | "tagihan">("dashboard");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<"semua" | "pemasukan" | "pengeluaran">("semua");

  // Form State
  const [titleInput, setTitleInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [typeInput, setTypeInput] = useState<"pemasukan" | "pengeluaran">("pengeluaran");
  const [categoryInput, setCategoryInput] = useState("Kebutuhan Pokok");

  // Modal Bayar Tagihan State
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<string>("qris");

  // Load Data dari localStorage
  useEffect(() => {
    const savedTx = localStorage.getItem("spendwise_transactions_v3");
    const savedBills = localStorage.getItem("spendwise_bills_v3");

    if (savedTx) {
      setTransactions(JSON.parse(savedTx));
    } else {
      setTransactions(DEFAULT_TRANSACTIONS);
      localStorage.setItem("spendwise_transactions_v3", JSON.stringify(DEFAULT_TRANSACTIONS));
    }

    if (savedBills) {
      setBills(JSON.parse(savedBills));
    } else {
      setBills(DEFAULT_BILLS);
      localStorage.setItem("spendwise_bills_v3", JSON.stringify(DEFAULT_BILLS));
    }

    setIsInitialized(true);
  }, []);

  // Auto-Save ke localStorage
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("spendwise_transactions_v3", JSON.stringify(transactions));
    }
  }, [transactions, isInitialized]);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("spendwise_bills_v3", JSON.stringify(bills));
    }
  }, [bills, isInitialized]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Kalkulasi Finansial
  const totalIncome = transactions.filter(t => t.type === "pemasukan").reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "pengeluaran").reduce((acc, curr) => acc + curr.amount, 0);
  const netBalance = totalIncome - totalExpense;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  // Tambah Transaksi Manual
  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput || !amountInput) return;

    const newTx: Transaction = {
      id: Date.now().toString(),
      title: titleInput,
      amount: parseFloat(amountInput),
      type: typeInput,
      category: categoryInput,
      date: new Date().toISOString().split("T")[0],
      paymentMethod: "Manual Input",
    };

    setTransactions([newTx, ...transactions]);
    setTitleInput("");
    setAmountInput("");
    showToast("✨ Transaksi berhasil dicatat & auto-saved!");
  };

  // Hapus Transaksi
  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
    showToast("🗑️ Transaksi telah dihapus");
  };

  // Proses Bayar Tagihan
  const handleConfirmBillPayment = () => {
    if (!selectedBill) return;

    const chosenMethodObj = PAYMENT_METHODS.flatMap(p => p.methods).find(m => m.id === selectedPayment);
    const methodLabel = chosenMethodObj ? chosenMethodObj.name : "Pembayaran Digital";

    // 1. Update status tagihan jadi Lunas
    const updatedBills = bills.map(b => b.id === selectedBill.id ? { ...b, status: "Lunas" as const } : b);
    setBills(updatedBills);

    // 2. Rekap otomatis ke daftar pengeluaran
    const newTx: Transaction = {
      id: Date.now().toString(),
      title: `Tagihan: ${selectedBill.name}`,
      amount: selectedBill.amount,
      type: "pengeluaran",
      category: selectedBill.category,
      date: new Date().toISOString().split("T")[0],
      paymentMethod: methodLabel,
    };

    setTransactions([newTx, ...transactions]);
    showToast(`🎉 Pembayaran ${selectedBill.name} via ${methodLabel} Berhasil!`);
    setSelectedBill(null);
  };

  // Filtered transactions for feed
  const filteredTransactions = transactions.filter(t => {
    if (filterType === "pemasukan") return t.type === "pemasukan";
    if (filterType === "pengeluaran") return t.type === "pengeluaran";
    return true;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Gaji": case "Side Income": return "💰";
      case "Kebutuhan Pokok": return "🛒";
      case "Keinginan": return "☕";
      case "Utilitas": return "⚡";
      case "Internet": return "🌐";
      case "Hiburan": return "🎬";
      default: return "💸";
    }
  };

  return (
    <div className="min-h-screen bg-[#edf1eb] text-slate-800 flex flex-col lg:flex-row font-sans relative overflow-x-hidden selection:bg-emerald-200">
      
      {/* Toast Notification Modern */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#0b2523] text-emerald-300 border border-emerald-500/40 px-5 py-3.5 rounded-2xl shadow-2xl text-xs font-extrabold flex items-center gap-3 animate-in fade-in slide-in-from-top-5 duration-300 backdrop-blur-md">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigasi Premium */}
      <aside className="w-full lg:w-64 bg-[#0b2523] text-white p-6 flex flex-col justify-between shrink-0 shadow-2xl z-20">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center font-black text-white text-sm shadow-lg shadow-emerald-950/60 group-hover:scale-105 transition-transform duration-300">
                SW
              </div>
              <div>
                <h1 className="font-extrabold text-base tracking-tight text-white group-hover:text-emerald-300 transition-colors">SpendWise</h1>
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Studio v1.0</p>
              </div>
            </div>
          </div>

          <a
            href="/"
            className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all duration-300 shadow-sm hover:shadow-emerald-500/10 group hover:-translate-y-0.5 active:scale-95"
          >
            <span className="text-base group-hover:-translate-x-1 transition-transform duration-300">🏠</span>
            <span>Kembali ke Menu Utama</span>
          </a>

          <nav className="space-y-2">
            {[
              { id: "dashboard", label: "Dashboard", icon: "📊" },
              { id: "analitik", label: "Analitik", icon: "📈" },
              { id: "transaksi", label: "Transaksi", icon: "💸" },
              { id: "tagihan", label: "Tagihan & Utilities", icon: "📄" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer group hover:translate-x-1 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-500/25 to-teal-500/10 text-emerald-300 border border-emerald-500/40 shadow-lg shadow-emerald-950/40"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="group-hover:scale-125 transition-transform duration-300">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-black text-xs text-emerald-300 shadow-sm">
                HA
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Hanif Abdurrahman</p>
                <p className="text-[10px] text-emerald-400/80 font-medium">#pro-2026</p>
              </div>
            </div>
            <a href="/login" className="text-xs text-slate-400 hover:text-rose-400 transition-colors font-bold">Keluar</a>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-6">

          {/* Greeting Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-slate-200/60">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#0b2523] tracking-tight">Selamat Datang, Hanif 👋</h1>
              <p className="text-xs text-slate-500 font-medium">Berikut adalah ringkasan keuangan dan rekap transaksi Anda.</p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="px-3 py-1.5 rounded-2xl bg-white border border-slate-200/80 text-[11px] font-extrabold text-slate-600 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                23 Agustus 2026
              </span>
            </div>
          </div>

          {/* TAB DASHBOARD UTAMA */}
          {activeTab === "dashboard" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* 3 Headline Cards Warna Modern */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* Card 1: Total Saldo Netto */}
                <div className="bg-gradient-to-br from-[#0b2523] via-[#123e3a] to-[#18524d] text-white p-6 rounded-[28px] border border-emerald-500/30 shadow-xl shadow-emerald-950/20 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 space-y-3 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300/90 group-hover:text-emerald-200 transition-colors">Total Saldo Netto</span>
                    <span className="p-2 rounded-xl bg-white/10 text-emerald-300 backdrop-blur-md text-xs">💳</span>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-black text-white tracking-tight group-hover:scale-[1.02] transition-transform origin-left">{formatRupiah(netBalance)}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-emerald-300 font-extrabold pt-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                    </span>
                    <span>Ter-sync Realtime</span>
                  </div>
                </div>

                {/* Card 2: Total Pemasukan */}
                <div className="bg-gradient-to-br from-emerald-100/90 via-emerald-50 to-teal-100/80 p-6 rounded-[28px] border border-emerald-300/80 shadow-md hover:shadow-xl hover:border-emerald-400 hover:-translate-y-1.5 transition-all duration-300 space-y-3 group relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800/90 group-hover:text-emerald-900 transition-colors">Total Pemasukan</span>
                    <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-700 text-xs font-black">📈 +12.4%</span>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight group-hover:scale-[1.02] transition-transform origin-left">{formatRupiah(totalIncome)}</p>
                  </div>
                  <p className="text-[11px] text-emerald-800/80 font-bold flex items-center gap-1">
                    <span>{transactions.filter(t => t.type === "pemasukan").length} Transaksi Ter-rekap</span>
                  </p>
                </div>

                {/* Card 3: Total Pengeluaran */}
                <div className="bg-gradient-to-br from-rose-100/90 via-rose-50 to-amber-100/80 p-6 rounded-[28px] border border-rose-300/80 shadow-md hover:shadow-xl hover:border-rose-400 hover:-translate-y-1.5 transition-all duration-300 space-y-3 group relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-rose-800/90 group-hover:text-rose-900 transition-colors">Total Pengeluaran</span>
                    <span className="p-2 rounded-xl bg-rose-500/10 text-rose-700 text-xs font-black">📉 Cash Out</span>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-black text-rose-700 tracking-tight group-hover:scale-[1.02] transition-transform origin-left">{formatRupiah(totalExpense)}</p>
                  </div>
                  <p className="text-[11px] text-rose-800/80 font-bold flex items-center gap-1">
                    <span>{transactions.filter(t => t.type === "pengeluaran").length} Transaksi Ter-rekap</span>
                  </p>
                </div>

              </div>

              {/* Form Input & Live Transaction Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Form Input Transaksi Modern */}
                <div className="bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-md hover:shadow-lg transition-all space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📝</span>
                      <h3 className="text-sm font-extrabold text-[#0b2523]">Catat Transaksi Baru</h3>
                    </div>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 font-extrabold px-2.5 py-1 rounded-full border border-emerald-200">
                      Auto-Save
                    </span>
                  </div>

                  <form onSubmit={handleAddTransaction} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Judul Transaksi</label>
                      <input
                        type="text"
                        required
                        value={titleInput}
                        onChange={(e) => setTitleInput(e.target.value)}
                        placeholder="Contoh: Starbucks Coffee / Gaji"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Nominal (Rp)</label>
                      <input
                        type="number"
                        required
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        placeholder="50000"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Tipe</label>
                        <select
                          value={typeInput}
                          onChange={(e) => setTypeInput(e.target.value as any)}
                          className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all cursor-pointer"
                        >
                          <option value="pengeluaran">Pengeluaran</option>
                          <option value="pemasukan">Pemasukan</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Kategori</label>
                        <select
                          value={categoryInput}
                          onChange={(e) => setCategoryInput(e.target.value)}
                          className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all cursor-pointer"
                        >
                          <option value="Kebutuhan Pokok">Kebutuhan Pokok</option>
                          <option value="Keinginan">Keinginan</option>
                          <option value="Investasi">Investasi</option>
                          <option value="Gaji">Gaji / Income</option>
                          <option value="Lainnya">Lainnya</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-[#0b2523] to-[#164e48] hover:from-[#103734] hover:to-[#1b5d56] text-white text-xs font-bold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer mt-2 flex items-center justify-center gap-2"
                    >
                      <span>Simpan Transaksi</span>
                      <span>✨</span>
                    </button>
                  </form>
                </div>

                {/* List Transaksi Terakhir dengan Filter Interaktif */}
                <div className="lg:col-span-2 bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-md space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
                    <div>
                      <h3 className="text-sm font-extrabold text-[#0b2523]">Rekap Riwayat Transaksi</h3>
                      <p className="text-[10px] text-slate-400 font-medium">Tersimpan otomatis di browser lokal</p>
                    </div>

                    {/* Filter Quick-Buttons */}
                    <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl">
                      {[
                        { id: "semua", label: "Semua" },
                        { id: "pemasukan", label: "Masuk" },
                        { id: "pengeluaran", label: "Keluar" },
                      ].map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setFilterType(f.id as any)}
                          className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                            filterType === f.id
                              ? "bg-white text-[#0b2523] shadow-sm"
                              : "text-slate-500 hover:text-slate-800"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* List Feed */}
                  <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
                    {filteredTransactions.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400 font-medium">
                        Tidak ada transaksi dalam kategori ini.
                      </div>
                    ) : (
                      filteredTransactions.map((tx) => (
                        <div
                          key={tx.id}
                          className="p-3.5 rounded-2xl bg-slate-50/80 hover:bg-emerald-50/60 border border-slate-100 hover:border-emerald-200 transition-all duration-200 flex items-center justify-between group hover:translate-x-1"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-base shadow-sm group-hover:scale-110 transition-transform">
                              {getCategoryIcon(tx.category)}
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-xs font-extrabold text-[#0b2523] group-hover:text-emerald-950">{tx.title}</p>
                              <p className="text-[10px] text-slate-400 font-medium">
                                {tx.category} • {tx.date} {tx.paymentMethod ? `via ${tx.paymentMethod}` : ""}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className={`text-xs font-black transition-transform group-hover:scale-105 ${tx.type === "pemasukan" ? "text-emerald-600" : "text-rose-600"}`}>
                              {tx.type === "pemasukan" ? "+" : "-"}{formatRupiah(tx.amount)}
                            </span>
                            <button
                              onClick={() => handleDeleteTransaction(tx.id)}
                              title="Hapus"
                              className="text-slate-300 hover:text-rose-500 text-xs opacity-0 group-hover:opacity-100 transition-opacity p-1"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB ANALITIK */}
          {activeTab === "analitik" && (
            <div className="animate-in fade-in duration-300">
              <AnalyticsTab
                totalIncome={totalIncome}
                totalExpense={totalExpense}
                formatRupiah={formatRupiah}
              />
            </div>
          )}

          {/* TAB TRANSAKSI */}
          {activeTab === "transaksi" && (
            <div className="bg-white rounded-[28px] border border-slate-200/80 shadow-md p-6 space-y-4 animate-in fade-in duration-300">
              <h2 className="text-lg font-black text-[#0b2523]">Daftar Lengkap Transaksi Ter-rekap</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-400 font-black uppercase">
                      <th className="p-3">Tanggal</th>
                      <th className="p-3">Keterangan</th>
                      <th className="p-3">Kategori</th>
                      <th className="p-3">Metode Bayar</th>
                      <th className="p-3 text-right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-emerald-50/40 transition-colors">
                        <td className="p-3 font-medium text-slate-500">{t.date}</td>
                        <td className="p-3 font-bold text-[#0b2523]">{t.title}</td>
                        <td className="p-3"><span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold">{t.category}</span></td>
                        <td className="p-3 text-slate-500 font-medium">{t.paymentMethod || "Direct"}</td>
                        <td className={`p-3 text-right font-black ${t.type === "pemasukan" ? "text-emerald-600" : "text-rose-600"}`}>
                          {t.type === "pemasukan" ? "+" : "-"}{formatRupiah(t.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB TAGIHAN & UTILITIES */}
          {(activeTab === "tagihan" || activeTab === "dashboard") && (
            <div className="bg-white rounded-[28px] border border-slate-200/80 shadow-md p-6 space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between pb-1">
                <div>
                  <h3 className="text-sm font-extrabold text-[#0b2523]">Daftar Tagihan Bulanan</h3>
                  <p className="text-xs text-slate-400">Pembayaran tagihan akan otomatis memotong kas & ter-rekap di pengeluaran.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {bills.map((bill) => (
                  <div
                    key={bill.id}
                    className="p-5 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-emerald-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4 group cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-3xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">{bill.icon}</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase transition-colors ${bill.status === "Lunas" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800 animate-pulse"}`}>
                        {bill.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-extrabold text-[#0b2523] group-hover:text-emerald-950">{bill.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Jatuh Tempo: {bill.dueDate}</p>
                      <p className="text-base font-black text-[#0b2523] mt-1">{formatRupiah(bill.amount)}</p>
                    </div>

                    {bill.status === "Belum Bayar" ? (
                      <button
                        onClick={() => setSelectedBill(bill)}
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all shadow-md hover:shadow-emerald-600/30 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Bayar Sekarang</span>
                        <span className="text-xs">→</span>
                      </button>
                    ) : (
                      <div className="w-full py-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold rounded-xl text-center">
                        ✓ Lunas Terbayar
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* MODAL PEMBAYARAN TAGIHAN */}
      {selectedBill && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[32px] max-w-md w-full p-6 space-y-5 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-[#0b2523]">Konfirmasi Pembayaran</h3>
                <p className="text-xs text-slate-400 font-medium">{selectedBill.name}</p>
              </div>
              <button
                onClick={() => setSelectedBill(null)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold text-xs flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200/60 flex justify-between items-center shadow-inner">
              <span className="text-xs font-bold text-slate-600">Total Tagihan:</span>
              <span className="text-lg font-black text-emerald-700">{formatRupiah(selectedBill.amount)}</span>
            </div>

            <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1 custom-scrollbar">
              <p className="text-[10px] font-black uppercase text-slate-400">Pilih Metode Pembayaran Real:</p>
              {PAYMENT_METHODS.map((group, idx) => (
                <div key={idx} className="space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-500 tracking-wider">{group.category}</span>
                  <div className="space-y-1">
                    {group.methods.map((method) => (
                      <label
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all duration-200 active:scale-[0.98] ${
                          selectedPayment === method.id
                            ? "border-emerald-500 bg-emerald-50/60 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500"
                            : "border-slate-100 bg-slate-50/50 hover:bg-slate-100/80"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{method.logo}</span>
                          <div>
                            <p className="text-xs font-bold text-[#0b2523]">{method.name}</p>
                            <p className="text-[9px] text-slate-400 font-medium">{method.desc}</p>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="payment_method"
                          checked={selectedPayment === method.id}
                          onChange={() => setSelectedPayment(method.id)}
                          className="accent-emerald-600"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => setSelectedBill(null)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all active:scale-95 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmBillPayment}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all shadow-md hover:shadow-emerald-600/30 active:scale-95 cursor-pointer"
              >
                Bayar & Rekap Auto
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
