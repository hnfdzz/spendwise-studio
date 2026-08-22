"use client";

export default function SupportTab() {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-[24px] border border-slate-200/60 shadow-sm space-y-3">
        <h2 className="text-lg font-bold text-[#0d2d2a]">Pusat Bantuan & Dukungan</h2>
        <p className="text-xs text-slate-500">Ada kendala atau pertanyaan? Tim bantuan SpendWise siap membantu Anda 24/7.</p>
        <div className="pt-3 border-t border-slate-100 text-xs space-y-2">
          <p>📧 Email: <strong>support@spendwise.app</strong></p>
          <p>💬 Live Chat: Aktif (08:00 - 22:00 WIB)</p>
        </div>
      </div>
    </div>
  );
}
