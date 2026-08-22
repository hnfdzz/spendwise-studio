"use client";

interface UpcomingBill {
  id: string;
  title: string;
  dueDate: string;
  amount: number;
  category: string;
  isPaid: boolean;
}

interface BudgetTabProps {
  upcomingBills: UpcomingBill[];
  formatRupiah: (val: number) => string;
  onPayBill: (id: string, title: string, amount: number, category: string) => void;
}

export default function BudgetTab({ upcomingBills, formatRupiah, onPayBill }: BudgetTabProps) {
  return (
    <div className="space-y-6 transition-all duration-500 ease-out">
      <div className="bg-white p-6 rounded-[28px] border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-extrabold text-[#0d2d2a]">Perencanaan Anggaran & Tagihan</h2>
        <p className="text-xs text-slate-500 mt-1 font-medium">Jadwal pengeluaran rutin dan status kelancaran pembayaran tagihan Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {upcomingBills.map((bill) => (
          <div key={bill.id} className="bg-white p-5 rounded-[26px] border border-slate-200/80 shadow-sm space-y-4 hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-sm font-extrabold text-[#0d2d2a]">{bill.title}</h4>
                <p className="text-[11px] text-slate-400 font-medium">Jatuh Tempo: {bill.dueDate}</p>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                bill.isPaid ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
              }`}>
                {bill.isPaid ? "✓ LUNAS" : "⏳ PENDING"}
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Nominal Tagihan</span>
              <p className="text-xl font-black text-[#0d2d2a] tracking-tight">{formatRupiah(bill.amount)}</p>
            </div>

            {!bill.isPaid ? (
              <button
                onClick={() => onPayBill(bill.id, bill.title, bill.amount, bill.category)}
                className="w-full py-2.5 bg-[#0d2d2a] hover:bg-[#13423d] text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer active:scale-95"
              >
                Bayar Sekarang
              </button>
            ) : (
              <div className="w-full py-2 bg-slate-100 text-slate-500 rounded-xl text-xs font-bold text-center">
                Sudah Terbayar
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
