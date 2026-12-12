"use client";

import { useState, useEffect, useRef } from "react";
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

// Inline Vector Icon Components (Premium Fintech Style)
const HomeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const DashboardIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10-4a1 1 0 011-1h4a1 1 0 011 1v8a1 1 0 01-1 1h-4a1 1 0 01-1-1v-8z" />
  </svg>
);

const AnalyticsIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const TrendingDownIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
  </svg>
);

const CreditCardIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const ReceiptIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const SparklesIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const DiamondIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 9l10 13 10-13-10-7zM2 9h20" />
  </svg>
);

const EditIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const BriefcaseIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const ShoppingBagIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

const ZapIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const WifiIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
  </svg>
);

const DropletIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
  </svg>
);

const FilmIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
  </svg>
);

const QrCodeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-6v3m0 0h1.5m1.5 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
  </svg>
);

const WalletIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 4h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const BankIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
  </svg>
);

const CheckCircleIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ArrowRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const TrashIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const XIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const DEFAULT_BILLS: Bill[] = [
  { id: "b1", name: "Listrik PLN & Token", category: "Utilitas", amount: 450000, dueDate: "25 Aug 2026", status: "Belum Bayar", icon: "utility" },
  { id: "b2", name: "Internet Biznet Home 100Mbps", category: "Internet", amount: 375000, dueDate: "28 Aug 2026", status: "Belum Bayar", icon: "internet" },
  { id: "b3", name: "Air PDAM Langganan", category: "Utilitas", amount: 120000, dueDate: "30 Aug 2026", status: "Belum Bayar", icon: "water" },
  { id: "b4", name: "Subscription Netflix Premium", category: "Hiburan", amount: 186000, dueDate: "01 Sep 2026", status: "Lunas", icon: "entertainment" },
];

const PAYMENT_METHODS = [
  {
    category: "Instant & QR Code",
    methods: [
      { id: "qris", name: "QRIS All Payment", logo: "qris", desc: "Scan via GoPay, OVO, ShopeePay, BCA Mobile" },
    ]
  },
  {
    category: "E-Wallet Instant",
    methods: [
      { id: "gopay", name: "GoPay", logo: "gopay", desc: "Potong saldo GoPay langsung" },
      { id: "ovo", name: "OVO", logo: "ovo", desc: "Notifikasi pembayaran ke aplikasi OVO" },
      { id: "dana", name: "DANA", logo: "dana", desc: "Dompet digital DANA Indonesia" },
      { id: "shopeepay", name: "ShopeePay", logo: "shopeepay", desc: "Saldo ShopeePay & SPayLater" },
    ]
  },
  {
    category: "Virtual Account (Cek Otomatis)",
    methods: [
      { id: "bca_va", name: "BCA Virtual Account", logo: "bca_va", desc: "BCA Mobile / myBCA / ATM BCA" },
      { id: "mandiri_va", name: "Mandiri Virtual Account", logo: "mandiri_va", desc: "Livin' by Mandiri" },
      { id: "bri_va", name: "BRI Virtual Account (BRIVA)", logo: "bri_va", desc: "BRImo / ATM BRI" },
      { id: "bni_va", name: "BNI Virtual Account", logo: "bni_va", desc: "BNI Mobile Banking" },
    ]
  },
  {
    category: "Kartu Kredit / Debit",
    methods: [
      { id: "cc", name: "Kartu Kredit / Debit (Visa/Mastercard)", logo: "cc", desc: "Pembayaran aman dengan 3D Secure" },
    ]
  }
];

export default function DashboardPage() {
  const hasSeededRef = useRef(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "analitik" | "transaksi" | "tagihan">("dashboard");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Load Data dari PostgreSQL via API Routes
  useEffect(() => {
    let isMounted = true;

    async function fetchDashboardData() {
      try {
        setIsLoading(true);
        const [txRes, billsRes] = await Promise.all([
          fetch("/api/transactions"),
          fetch("/api/bills"),
        ]);

        if (txRes.status === 401 || billsRes.status === 401) {
          window.location.href = "/login";
          return;
        }

        if (txRes.ok) {
          const txData: Transaction[] = await txRes.json();
          if (isMounted) setTransactions(txData);
        }

        if (billsRes.ok) {
          const billsData: Bill[] = await billsRes.json();
         if (billsData.length === 0 && !hasSeededRef.current) {
          hasSeededRef.current = true;
          
            const seededBills = await Promise.all(
              DEFAULT_BILLS.map((b) =>
                fetch("/api/bills", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    name: b.name,
                    category: b.category,
                    amount: b.amount,
                    dueDate: b.dueDate,
                    icon: b.icon,
                  }),
                }).then((r) => (r.ok ? r.json() : null))
              )
            );
            if (isMounted) setBills(seededBills.filter(Boolean));
          } else if (isMounted) {
            setBills(billsData);
          }
        }
      } catch (error) {
        console.error("Gagal memuat data dashboard:", error);
        if (isMounted) showToast("Gagal terhubung ke server database");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchDashboardData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Kalkulasi Finansial
  const totalIncome = transactions.filter(t => t.type === "pemasukan").reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "pengeluaran").reduce((acc, curr) => acc + curr.amount, 0);
  const netBalance = totalIncome - totalExpense;

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  // Tambah Transaksi Manual ke Neon DB
  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput || !amountInput || isSubmitting) return;

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: titleInput,
          amount: parseFloat(amountInput),
          type: typeInput,
          category: categoryInput,
          date: new Date().toISOString().split("T")[0],
          paymentMethod: "Manual Input",
        }),
      });

      if (!res.ok) throw new Error("Gagal menyimpan transaksi");

      const createdTx: Transaction = await res.json();
      setTransactions((prev) => [createdTx, ...prev]);
      setTitleInput("");
      setAmountInput("");
      showToast("Transaksi berhasil tersimpan ke Cloud!");
    } catch (error) {
      console.error(error);
      showToast("Gagal menyimpan transaksi ke database");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Hapus Transaksi dari Neon DB
  const handleDeleteTransaction = async (id: string) => {
    const previousTransactions = transactions;
    setTransactions((prev) => prev.filter((t) => t.id !== id));

    try {
      const res = await fetch(`/api/transactions/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Gagal menghapus transaksi");
      showToast("Transaksi telah dihapus dari database");
    } catch (error) {
      console.error(error);
      setTransactions(previousTransactions);
      showToast("Gagal menghapus transaksi");
    }
  };

  // Proses Bayar Tagihan (Update Bill + Catat Pengeluaran di Neon DB)
  const handleConfirmBillPayment = async () => {
    if (!selectedBill || isSubmitting) return;

    const chosenMethodObj = PAYMENT_METHODS.flatMap(p => p.methods).find(m => m.id === selectedPayment);
    const methodLabel = chosenMethodObj ? chosenMethodObj.name : "Pembayaran Digital";

    try {
      setIsSubmitting(true);
      const res = await fetch(`/api/bills/${selectedBill.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentMethod: methodLabel }),
      });

      if (!res.ok) throw new Error("Gagal memproses pembayaran");

      const data: { bill: Bill; transaction: Transaction } = await res.json();
      setBills((prev) => prev.map((b) => (b.id === data.bill.id ? data.bill : b)));
      setTransactions((prev) => [data.transaction, ...prev]);
      showToast(`Pembayaran ${selectedBill.name} Berhasil!`);
      setSelectedBill(null);
    } catch (error) {
      console.error(error);
      showToast("Gagal memproses pembayaran tagihan");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredTransactions = transactions.filter(t => {
    if (filterType === "pemasukan") return t.type === "pemasukan";
    if (filterType === "pengeluaran") return t.type === "pengeluaran";
    return true;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Gaji":
      case "Side Income":
        return <BriefcaseIcon className="w-4 h-4 text-emerald-600" />;
      case "Kebutuhan Pokok":
        return <ShoppingBagIcon className="w-4 h-4 text-blue-600" />;
      case "Keinginan":
        return <SparklesIcon className="w-4 h-4 text-amber-500" />;
      case "Utilitas":
        return <ZapIcon className="w-4 h-4 text-amber-500" />;
      case "Internet":
        return <WifiIcon className="w-4 h-4 text-sky-500" />;
      case "Hiburan":
        return <FilmIcon className="w-4 h-4 text-purple-500" />;
      default:
        return <DiamondIcon className="w-4 h-4 text-teal-500" />;
    }
  };

  const renderBillIcon = (iconStr: string) => {
    switch (iconStr) {
      case "⚡":
      case "utility":
        return <ZapIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />;
      case "📡":
      case "internet":
        return <WifiIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-500" />;
      case "💧":
      case "water":
        return <DropletIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />;
      case "🎬":
      case "entertainment":
        return <FilmIcon className="w-5 h-5 sm:w-6 sm:h-6 text-purple-500" />;
      default:
        return <ReceiptIcon className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500" />;
    }
  };

  const renderPaymentLogo = (logoKey: string) => {
    switch (logoKey) {
      case "qris":
        return <QrCodeIcon className="w-5 h-5 text-emerald-600" />;
      case "gopay":
        return <WalletIcon className="w-5 h-5 text-emerald-500" />;
      case "ovo":
        return <WalletIcon className="w-5 h-5 text-purple-500" />;
      case "dana":
        return <WalletIcon className="w-5 h-5 text-sky-500" />;
      case "shopeepay":
        return <WalletIcon className="w-5 h-5 text-orange-500" />;
      case "bca_va":
        return <BankIcon className="w-5 h-5 text-blue-600" />;
      case "mandiri_va":
        return <BankIcon className="w-5 h-5 text-amber-600" />;
      case "bri_va":
        return <BankIcon className="w-5 h-5 text-blue-500" />;
      case "bni_va":
        return <BankIcon className="w-5 h-5 text-orange-600" />;
      case "cc":
      default:
        return <CreditCardIcon className="w-5 h-5 text-indigo-500" />;
    }
  };

  const NAV_TABS = [
    { id: "dashboard", label: "Dashboard", icon: <DashboardIcon className="w-5 h-5" /> },
    { id: "analitik", label: "Analitik", icon: <AnalyticsIcon className="w-5 h-5" /> },
    { id: "transaksi", label: "Transaksi", icon: <CreditCardIcon className="w-5 h-5" /> },
    { id: "tagihan", label: "Tagihan", icon: <ReceiptIcon className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-[#edf1eb] text-slate-800 flex flex-col lg:flex-row font-sans relative overflow-x-hidden selection:bg-emerald-200">
      
      {/* Toast Notification Modern */}
      {toastMessage && (
        <div className="fixed top-4 left-4 right-4 sm:left-auto sm:right-5 z-50 bg-[#0b2523] text-emerald-300 border border-emerald-500/40 px-4 py-3 rounded-2xl shadow-2xl text-xs font-extrabold flex items-center gap-3 animate-in fade-in slide-in-from-top-5 duration-300 backdrop-blur-md">
          <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* TOP HEADER UNTUK MOBILE (< lg) */}
      <header className="lg:hidden bg-[#0b2523] text-white p-4 sticky top-0 z-30 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center font-black text-white text-xs shadow-md">
            SW
          </div>
          <div>
            <h1 className="font-extrabold text-sm tracking-tight text-white leading-tight">SpendWise</h1>
            <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Mobile Studio</p>
          </div>
        </div>

        <a
          href="/"
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-emerald-300 transition-colors"
          title="Kembali ke Menu Utama"
        >
          <HomeIcon className="w-4 h-4" />
        </a>
      </header>

      {/* SIDEBAR NAVIGATION UNTUK DESKTOP (>= lg) */}
      <aside className="hidden lg:flex w-64 bg-[#0b2523] text-white p-6 flex-col justify-between shrink-0 shadow-2xl z-20">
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
            <HomeIcon className="w-4 h-4 text-emerald-400 group-hover:-translate-x-0.5 transition-transform duration-300" />
            <span>Kembali ke Menu Utama</span>
          </a>

          <nav className="space-y-2">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer group hover:translate-x-1 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-500/25 to-teal-500/10 text-emerald-300 border border-emerald-500/40 shadow-lg shadow-emerald-950/40"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="group-hover:scale-110 transition-transform duration-300">{tab.icon}</span>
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

      {/* FIXED BOTTOM NAVIGATION UNTUK MOBILE (< lg) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0b2523]/95 backdrop-blur-lg border-t border-emerald-500/20 px-3 py-2 flex items-center justify-around shadow-2xl">
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all ${
                isActive ? "text-emerald-300 font-extrabold" : "text-slate-400 font-medium"
              }`}
            >
              <div className={`p-1 rounded-xl ${isActive ? "bg-emerald-500/20" : ""}`}>
                {tab.icon}
              </div>
              <span className="text-[10px]">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-3.5 sm:p-6 lg:p-8 overflow-y-auto pb-24 lg:pb-8">
        <div className="max-w-6xl mx-auto space-y-5 sm:space-y-6">

          {/* Greeting Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-1 border-b border-slate-200/60">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-2xl font-black text-[#0b2523] tracking-tight">Selamat Datang, Hanif</h1>
                <SparklesIcon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0" />
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Ringkasan keuangan dan rekap transaksi Anda.</p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="px-2.5 py-1 rounded-xl sm:rounded-2xl bg-white border border-slate-200/80 text-[10px] sm:text-[11px] font-extrabold text-slate-600 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                {isLoading ? "Menyinkronkan..." : "Neon Cloud Terhubung"}
              </span>
            </div>
          </div>

          {/* TAB DASHBOARD UTAMA */}
          {activeTab === "dashboard" && (
            <div className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
              
              {/* 3 Headline Cards (Horizontal Snap Scroll di Mobile) */}
              <div className="flex lg:grid lg:grid-cols-3 gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 custom-scrollbar">
                
                {/* Card 1: Total Saldo Netto */}
                <div className="w-[85vw] sm:w-auto shrink-0 snap-center lg:w-full bg-gradient-to-br from-[#0b2523] via-[#123e3a] to-[#18524d] text-white p-5 sm:p-6 rounded-[24px] sm:rounded-[28px] border border-emerald-500/30 shadow-xl shadow-emerald-950/20 space-y-3 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300/90">Total Saldo Netto</span>
                    <div className="p-2 rounded-xl bg-white/10 text-emerald-300 backdrop-blur-md">
                      <DiamondIcon className="w-4 h-4 text-emerald-300" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xl sm:text-3xl font-black text-white tracking-tight">{formatRupiah(netBalance)}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] sm:text-[11px] text-emerald-300 font-extrabold pt-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                    </span>
                    <span>Ter-sync Neon DB</span>
                  </div>
                </div>

                {/* Card 2: Total Pemasukan */}
                <div className="w-[85vw] sm:w-auto shrink-0 snap-center lg:w-full bg-gradient-to-br from-emerald-100/90 via-emerald-50 to-teal-100/80 p-5 sm:p-6 rounded-[24px] sm:rounded-[28px] border border-emerald-300/80 shadow-md space-y-3 group relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800/90">Total Pemasukan</span>
                    <div className="p-1.5 sm:p-2 rounded-xl bg-emerald-500/10 text-emerald-700 text-[10px] sm:text-xs font-black flex items-center gap-1">
                      <AnalyticsIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span>+12.4%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xl sm:text-3xl font-black text-emerald-700 tracking-tight">{formatRupiah(totalIncome)}</p>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-emerald-800/80 font-bold">
                    {transactions.filter(t => t.type === "pemasukan").length} Transaksi Ter-rekap
                  </p>
                </div>

                {/* Card 3: Total Pengeluaran */}
                <div className="w-[85vw] sm:w-auto shrink-0 snap-center lg:w-full bg-gradient-to-br from-rose-100/90 via-rose-50 to-amber-100/80 p-5 sm:p-6 rounded-[24px] sm:rounded-[28px] border border-rose-300/80 shadow-md space-y-3 group relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-rose-800/90">Total Pengeluaran</span>
                    <div className="p-1.5 sm:p-2 rounded-xl bg-rose-500/10 text-rose-700 text-[10px] sm:text-xs font-black flex items-center gap-1">
                      <TrendingDownIcon className="w-3.5 h-3.5 text-rose-600" />
                      <span>Cash Out</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xl sm:text-3xl font-black text-rose-700 tracking-tight">{formatRupiah(totalExpense)}</p>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-rose-800/80 font-bold">
                    {transactions.filter(t => t.type === "pengeluaran").length} Transaksi Ter-rekap
                  </p>
                </div>

              </div>

              {/* Form Input & Live Transaction Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                
                {/* Form Input Transaksi Modern */}
                <div className="bg-white p-4 sm:p-6 rounded-[24px] sm:rounded-[28px] border border-slate-200/80 shadow-md space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
                        <EditIcon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#0b2523]">Catat Transaksi Baru</h3>
                    </div>
                    <span className="text-[9px] sm:text-[10px] bg-emerald-50 text-emerald-700 font-extrabold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-emerald-200">
                      Cloud Sync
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
                        placeholder="Contoh: Starbucks / Gaji"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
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
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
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
                      disabled={isSubmitting}
                      className="w-full py-3 bg-gradient-to-r from-[#0b2523] to-[#164e48] hover:from-[#103734] hover:to-[#1b5d56] disabled:opacity-60 text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95 cursor-pointer mt-2 flex items-center justify-center gap-2"
                    >
                      <span>{isSubmitting ? "Menyimpan..." : "Simpan Transaksi"}</span>
                      <SparklesIcon className="w-3.5 h-3.5 text-emerald-300" />
                    </button>
                  </form>
                </div>

                {/* List Transaksi Terakhir */}
                <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-[24px] sm:rounded-[28px] border border-slate-200/80 shadow-md space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-slate-100">
                    <div>
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#0b2523]">Riwayat Transaksi</h3>
                      <p className="text-[10px] text-slate-400 font-medium">Tersinkronisasi dengan Neon PostgreSQL</p>
                    </div>

                    {/* Filter Quick-Buttons */}
                    <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl self-start sm:self-auto">
                      {[
                        { id: "semua", label: "Semua" },
                        { id: "pemasukan", label: "Masuk" },
                        { id: "pengeluaran", label: "Keluar" },
                      ].map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setFilterType(f.id as any)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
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
                  <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
                    {isLoading ? (
                      <div className="py-8 text-center text-xs text-slate-400 font-medium">
                        Memuat data transaksi dari database...
                      </div>
                    ) : filteredTransactions.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400 font-medium">
                        Tidak ada transaksi.
                      </div>
                    ) : (
                      filteredTransactions.map((tx) => (
                        <div
                          key={tx.id}
                          className="p-3 rounded-xl sm:rounded-2xl bg-slate-50/80 hover:bg-emerald-50/60 border border-slate-100 hover:border-emerald-200 transition-all duration-200 flex items-center justify-between group"
                        >
                          <div className="flex items-center gap-2.5 sm:gap-3 overflow-hidden">
                            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-sm shadow-sm shrink-0">
                              {getCategoryIcon(tx.category)}
                            </div>
                            <div className="space-y-0.5 truncate">
                              <p className="text-xs font-extrabold text-[#0b2523] truncate">{tx.title}</p>
                              <p className="text-[9px] sm:text-[10px] text-slate-400 font-medium truncate">
                                {tx.category} • {tx.date}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                            <span className={`text-xs font-black ${tx.type === "pemasukan" ? "text-emerald-600" : "text-rose-600"}`}>
                              {tx.type === "pemasukan" ? "+" : "-"}{formatRupiah(tx.amount)}
                            </span>
                            <button
                              onClick={() => handleDeleteTransaction(tx.id)}
                              title="Hapus"
                              className="text-slate-400 hover:text-rose-500 text-xs p-1"
                            >
                              <TrashIcon className="w-3.5 h-3.5" />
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
            <div className="bg-white rounded-[24px] sm:rounded-[28px] border border-slate-200/80 shadow-md p-4 sm:p-6 space-y-4 animate-in fade-in duration-300">
              <h2 className="text-base sm:text-lg font-black text-[#0b2523]">Daftar Lengkap Transaksi</h2>
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <table className="w-full text-left border-collapse min-w-[500px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-400 font-black uppercase">
                      <th className="p-3">Tanggal</th>
                      <th className="p-3">Keterangan</th>
                      <th className="p-3">Kategori</th>
                      <th className="p-3 text-right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-emerald-50/40 transition-colors">
                        <td className="p-3 font-medium text-slate-500 whitespace-nowrap">{t.date}</td>
                        <td className="p-3 font-bold text-[#0b2523]">{t.title}</td>
                        <td className="p-3"><span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold">{t.category}</span></td>
                        <td className={`p-3 text-right font-black whitespace-nowrap ${t.type === "pemasukan" ? "text-emerald-600" : "text-rose-600"}`}>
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
            <div className="bg-white rounded-[24px] sm:rounded-[28px] border border-slate-200/80 shadow-md p-4 sm:p-6 space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between pb-1">
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#0b2523]">Tagihan Bulanan</h3>
                  <p className="text-[11px] text-slate-400">Pembayaran tagihan otomatis ter-rekap di pengeluaran.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {bills.map((bill) => (
                  <div
                    key={bill.id}
                    className="p-4 sm:p-5 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-emerald-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-3 sm:space-y-4 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="p-2 sm:p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                        {renderBillIcon(bill.icon)}
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${bill.status === "Lunas" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800 animate-pulse"}`}>
                        {bill.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-extrabold text-[#0b2523]">{bill.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">Jatuh Tempo: {bill.dueDate}</p>
                      <p className="text-sm sm:text-base font-black text-[#0b2523] mt-1">{formatRupiah(bill.amount)}</p>
                    </div>

                    {bill.status === "Belum Bayar" ? (
                      <button
                        onClick={() => setSelectedBill(bill)}
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Bayar Sekarang</span>
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <div className="w-full py-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] sm:text-[11px] font-extrabold rounded-xl text-center flex items-center justify-center gap-1.5">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Lunas Terbayar</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* MODAL PEMBAYARAN TAGIHAN (MOBILE BOTTOM SHEET & DESKTOP CENTER) */}
      {selectedBill && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-t-[32px] sm:rounded-[28px] max-w-md w-full p-5 sm:p-6 space-y-4 sm:space-y-5 shadow-2xl border border-slate-100 animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-200 max-h-[85vh] flex flex-col justify-between">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-100">
                  {renderBillIcon(selectedBill.icon)}
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#0b2523]">{selectedBill.name}</h3>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium">Jatuh Tempo: {selectedBill.dueDate}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedBill(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Nominal */}
            <div className="bg-emerald-50/60 border border-emerald-100 p-3.5 sm:p-4 rounded-2xl flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">Total Tagihan</span>
              <span className="text-base sm:text-lg font-black text-emerald-700">{formatRupiah(selectedBill.amount)}</span>
            </div>

            {/* Payment Options */}
            <div className="space-y-3 overflow-y-auto max-h-[220px] sm:max-h-[260px] pr-1 custom-scrollbar">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Pilih Metode Pembayaran</p>
              
              {PAYMENT_METHODS.map((cat, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-[10px] font-extrabold text-emerald-900/70">{cat.category}</p>
                  <div className="space-y-1.5">
                    {cat.methods.map((method) => (
                      <label
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`p-2.5 sm:p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          selectedPayment === method.id
                            ? "bg-emerald-50/80 border-emerald-500 shadow-sm"
                            : "bg-slate-50/50 border-slate-200/80 hover:bg-slate-100/60"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shrink-0">
                            {renderPaymentLogo(method.logo)}
                          </div>
                          <div>
                            <p className="text-xs font-extrabold text-[#0b2523]">{method.name}</p>
                            <p className="text-[9px] sm:text-[10px] text-slate-400">{method.desc}</p>
                          </div>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          selectedPayment === method.id ? "border-emerald-600 bg-emerald-600" : "border-slate-300"
                        }`}>
                          {selectedPayment === method.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center gap-2.5 pt-2">
              <button
                onClick={() => setSelectedBill(null)}
                disabled={isSubmitting}
                className="flex-1 py-3 text-xs font-bold text-slate-500 hover:text-slate-800 rounded-xl hover:bg-slate-100 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmBillPayment}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>{isSubmitting ? "Memproses..." : "Konfirmasi"}</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}