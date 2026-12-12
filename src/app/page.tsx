"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";

// Daftarkan plugin ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Helper komponen untuk memecah judul menjadi kata-kata agar bisa dianimasikan per-kata oleh GSAP
function SplitWords({
  text,
  className = "",
  wordClassName = "",
}: {
  text: string;
  className?: string;
  wordClassName?: string;
}) {
  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.08em]"
        >
          <span className={`gsap-word inline-block will-change-transform ${wordClassName}`}>
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [metricsVisible, setMetricsVisible] = useState<boolean>(false);
  const [counts, setCounts] = useState({ sync: 0, speed: 0, budget: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const previewCardRef = useRef<HTMLDivElement | null>(null);

  // 1. Inisialisasi Lenis Smooth Scroll + Sinkronisasi dengan GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  // 2. GSAP + ScrollTrigger Animations (Judul muncul per-kata, parallax, & 3D Scrubbing)
  useEffect(() => {
    const ctx = gsap.context(() => {
      // A. Animasi Hero Judul Utama muncul per-kata saat pertama dibuka
      gsap.from(".hero-heading .gsap-word", {
        yPercent: 115,
        opacity: 0,
        rotateX: -35,
        duration: 0.95,
        stagger: 0.065,
        ease: "power4.out",
        clearProps: "transform",
      });

      // B. Animasi Semua Sub-Judul Section muncul per-kata saat di-scroll (ScrollTrigger)
      gsap.utils.toArray<HTMLElement>(".scroll-heading").forEach((heading) => {
        const words = heading.querySelectorAll(".gsap-word");
        gsap.from(words, {
          yPercent: 110,
          opacity: 0,
          duration: 0.85,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // C. Parallax simbol finansial melayang saat di-scroll
      gsap.utils.toArray<HTMLElement>(".gsap-parallax-symbol").forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -90 : -130,
          rotation: idx % 2 === 0 ? 12 : -12,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        });
      });

      // D. 3D Perspective Scrubbing pada Mockup Dashboard Preview
      if (previewCardRef.current) {
        gsap.fromTo(
          previewCardRef.current,
          { rotateX: 16, scale: 0.94, opacity: 0.7 },
          {
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: previewCardRef.current,
              start: "top 88%",
              end: "top 35%",
              scrub: 1,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 3. Auto-cycle step di bagian "Cara Kerja" setiap 4.5 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // 4. Count-up metrics saat section masuk ke layar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setMetricsVisible(true);
      },
      { threshold: 0.25 }
    );
    if (metricsRef.current) observer.observe(metricsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!metricsVisible) return;
    let frame = 0;
    const totalFrames = 45;
    const timer = setInterval(() => {
      frame++;
      const progress = Math.min(frame / totalFrames, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCounts({
        sync: Math.round(100 * easeOut),
        speed: Math.round(280 * easeOut),
        budget: Math.round(50 * easeOut),
      });
      if (frame >= totalFrames) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [metricsVisible]);

  // Handler posisi kursor untuk Hero & Kartu Spotlight
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const tickerRow1 = [
    "Pencatatan Keuangan Presisi",
    "Sinkronisasi Neon Cloud 100%",
    "Kelola Anggaran 50/30/20",
    "Enkripsi NextAuth Berlapis",
  ];

  const tickerRow2 = [
    "Analisis Arus Kas Real-Time",
    "Otomatisasi Tagihan Bulanan",
    "Laporan Visual Interaktif",
    "Akses Multi-Perangkat Cepat",
  ];

  const steps = [
    {
      badge: "STEP 1",
      title: "Buat Akun & Hubungkan Cloud",
      desc: "Daftar dalam hitungan detik. Ruang kerja pribadi kamu langsung terenkripsi dengan NextAuth dan terhubung otomatis ke database PostgreSQL Neon.",
      highlight: "Keamanan End-to-End",
      metricLabel: "Status Koneksi",
      metricValue: "Neon Cloud Active",
    },
    {
      badge: "STEP 2",
      title: "Catat Pemasukan & Tagihan",
      desc: "Input transaksi harian maupun tagihan rutin bulanan dengan kategori cerdas. Pembayaran tagihan otomatis merekap pengeluaran secara real-time.",
      highlight: "Anti Duplikasi Data",
      metricLabel: "Sinkronisasi Otomatis",
      metricValue: "< 280ms Latency",
    },
    {
      badge: "STEP 3",
      title: "Pantau Analitik & Saldo Netto",
      desc: "Lihat kesehatan arus kas lewat grafik visual yang bersih. Ambil keputusan finansial lebih akurat kapan saja dari HP maupun desktop.",
      highlight: "Insight Real-Time",
      metricLabel: "Kontrol Anggaran",
      metricValue: "100% Transparan",
    },
  ];

  const advantages = [
    {
      tag: "KECEPATAN TINGGI",
      title: "Sinkronisasi Cloud Instan",
      desc: "Setiap transaksi yang kamu catat langsung tersimpan permanen di server PostgreSQL tanpa jeda atau risiko hilang saat ganti perangkat.",
    },
    {
      tag: "KEAMANAN DATA",
      title: "Proteksi Sesi Terenkripsi",
      desc: "Dilengkapi autentikasi modern berbasis NextAuth untuk memastikan hanya kamu yang memiliki akses penuh ke seluruh catatan finansialmu.",
    },
    {
      tag: "OTOMATISASI CERDAS",
      title: "Manajemen Tagihan Rutin",
      desc: "Kelola daftar tagihan bulanan dalam satu tempat. Sekali klik bayar, status lunas tercatat dan saldo netto langsung terbarui.",
    },
    {
      tag: "ANTARMUKA MODERN",
      title: "Fokus pada Kejelasan Data",
      desc: "Dirancang tanpa distraksi dengan hierarki visual tajam agar kamu bisa membaca kondisi keuangan pribadi hanya dalam sekali pandang.",
    },
  ];

  const faqs = [
    {
      q: "Apakah data keuangan saya tersimpan aman di cloud?",
      a: "Ya. Seluruh catatan transaksi dan tagihan disimpan di database cloud PostgreSQL (Neon DB) dengan koneksi terenkripsi SSL serta dilindungi autentikasi akun pribadi.",
    },
    {
      q: "Bisakah saya mengakses SpendWise dari HP dan Laptop bersamaan?",
      a: "Tentu. Cukup login dengan akun yang sama di perangkat mana pun, dan seluruh saldo, riwayat transaksi, serta status tagihan akan langsung tersinkron secara real-time.",
    },
    {
      q: "Apakah penggunaan SpendWise Studio ini gratis?",
      a: "Ya, kamu bisa langsung membuat akun dan menggunakan seluruh fitur pencatatan arus kas, analitik, serta pengelola tagihan bulanan secara gratis.",
    },
    {
      q: "Bagaimana cara kerja rekap tagihan bulanan otomatis?",
      a: "Saat kamu menandai tagihan bulanan sebagai lunas di dashboard, sistem otomatis mencatatnya ke riwayat pengeluaran dan menyesuaikan total saldo netto kamu.",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#070B09] text-slate-100 flex flex-col justify-between overflow-x-hidden max-w-full selection:bg-emerald-500 selection:text-black relative font-sans"
    >
      <style jsx global>{`
        html,
        body {
          max-width: 100vw;
          overflow-x: hidden;
          background-color: #070b09;
        }
        html.lenis,
        html.lenis body {
          height: auto;
        }
        .lenis.lenis-smooth {
          scroll-behavior: auto !important;
        }
        @keyframes pulseGlow {
          0%,
          100% {
            opacity: 0.45;
            transform: translate(-50%, 0) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -10px) scale(1.08);
          }
        }
        @keyframes marqueeLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        @keyframes shimmerSweep {
          0% {
            transform: translateX(-120%) skewX(-20deg);
          }
          100% {
            transform: translateX(250%) skewX(-20deg);
          }
        }
        @keyframes riseSpark {
          0% {
            transform: translateY(20px) scale(0.6);
            opacity: 0;
          }
          50% {
            opacity: 0.85;
          }
          100% {
            transform: translateY(-90px) scale(1.1);
            opacity: 0;
          }
        }
        .animate-spotlight {
          animation: pulseGlow 7s ease-in-out infinite;
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeLeft 28s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRight 32s linear infinite;
        }
        .animate-marquee-left:hover,
        .animate-marquee-right:hover {
          animation-play-state: paused;
        }
        .btn-shimmer::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.45),
            transparent
          );
          animation: shimmerSweep 3.2s infinite;
        }
        .spotlight-card {
          position: relative;
        }
        .spotlight-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(
            380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(16, 185, 129, 0.18),
            transparent 70%
          );
          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }
        .spotlight-card:hover::before {
          opacity: 1;
        }
        .emerald-grid-bg {
          background-image: linear-gradient(
              to right,
              rgba(16, 185, 129, 0.06) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(16, 185, 129, 0.06) 1px,
              transparent 1px
            );
          background-size: 48px 48px;
        }
      `}</style>

      {/* Top Radial Emerald Spotlight */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[360px] sm:w-[760px] h-[340px] sm:h-[460px] bg-emerald-500/20 rounded-full blur-[110px] sm:blur-[150px] pointer-events-none animate-spotlight" />
      <div className="absolute top-[180px] left-1/2 -translate-x-1/2 w-[260px] sm:w-[520px] h-[220px] bg-teal-400/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Architectural Grid Overlay */}
      <div className="absolute inset-0 emerald-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] pointer-events-none" />

      {/* Floating Financial Symbols (GSAP ScrollTrigger Parallax) */}
      <div className="hidden md:block pointer-events-none">
        <span className="gsap-parallax-symbol absolute top-36 left-[12%] text-emerald-400/30 font-mono text-xl select-none">
          +Rp
        </span>
        <span className="gsap-parallax-symbol absolute top-52 right-[14%] text-emerald-400/25 font-mono text-lg select-none">
          50/30/20
        </span>
        <span className="gsap-parallax-symbol absolute top-[440px] left-[18%] text-teal-300/25 font-mono text-base select-none">
          ↗ +12.4%
        </span>
        <span className="gsap-parallax-symbol absolute top-[420px] right-[18%] text-emerald-300/25 font-mono text-xl select-none">
          ∑
        </span>
      </div>

      {/* ================= NAVBAR ================= */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-40 backdrop-blur-md bg-[#070B09]/75 border-b border-emerald-500/10"
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 4 }}
              whileTap={{ scale: 0.94 }}
              className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center font-black text-black text-xs shadow-lg shadow-emerald-500/30 shrink-0"
            >
              SW
            </motion.div>
            <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1.5">
              SpendWise
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-400">
            <a href="#cara-kerja" className="hover:text-emerald-400 transition-colors">
              Cara Kerja
            </a>
            <a href="#preview" className="hover:text-emerald-400 transition-colors">
              Preview Dashboard
            </a>
            <a href="#keunggulan" className="hover:text-emerald-400 transition-colors">
              Keunggulan
            </a>
            <a href="#faq" className="hover:text-emerald-400 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <Link
              href="/login"
              className="hidden sm:inline-block text-xs font-semibold text-slate-300 hover:text-emerald-400 transition-colors"
            >
              Masuk
            </Link>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/login"
                className="relative overflow-hidden btn-shimmer bg-emerald-500 hover:bg-emerald-400 text-black px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-extrabold transition-colors shadow-lg shadow-emerald-500/25 whitespace-nowrap flex items-center gap-1.5"
              >
                <span>Buka Dashboard</span>
                <span className="text-black/80">→</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* ================= HERO SECTION ================= */}
      <main className="relative z-10 w-full">
        <section
          onMouseMove={handleHeroMouseMove}
          className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-14 sm:pb-24 text-center flex flex-col items-center"
        >
          {/* Cursor Spotlight di Area Hero */}
          <div
            className="hidden sm:block pointer-events-none absolute -inset-x-20 -top-10 bottom-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(440px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.1), transparent 70%)`,
            }}
          />

          {/* Eyebrow Pill Badge (Motion) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-[10px] sm:text-xs font-semibold shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <span>SpendWise Studio v1.0 • Neon Cloud Sync</span>
            </span>
          </motion.div>

          {/* Main Headline — GSAP Word-by-Word Stagger Reveal */}
          <h1
            style={{ perspective: "900px" }}
            className="hero-heading text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl"
          >
            <SplitWords text="Kendalikan Arus Kas Pribadi dengan" />
            <SplitWords
              text="Presisi & Real-Time."
              wordClassName="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent"
            />
          </h1>

          {/* Subtitle (Motion) */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-6 text-xs sm:text-base text-slate-400 font-normal max-w-2xl leading-relaxed"
          >
            Platform manajemen keuangan modern yang menyatukan pencatatan transaksi harian, otomatisasi tagihan bulanan, dan analitik cloud terenkripsi dalam satu ruang kerja elegan.
          </motion.p>

          {/* CTA Buttons (Motion Spring Hover & Tap) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-[290px] sm:max-w-none"
          >
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/login"
                className="relative overflow-hidden btn-shimmer w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold px-7 py-3.5 rounded-full text-xs sm:text-sm transition-colors shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:shadow-[0_0_45px_rgba(16,185,129,0.6)] flex items-center justify-center gap-2 group"
              >
                <span>Mulai Sekarang Gratis</span>
                <svg
                  className="w-4 h-4 text-black group-hover:translate-x-1.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/login"
                className="block w-full sm:w-auto bg-[#0E1512] hover:bg-[#141F1A] text-slate-200 hover:text-white font-semibold px-7 py-3.5 rounded-full text-xs sm:text-sm border border-emerald-500/25 hover:border-emerald-400/50 transition-colors text-center"
              >
                Masuk ke Akun
              </Link>
            </motion.div>
          </motion.div>

          {/* Micro Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] text-slate-400"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Sinkronisasi PostgreSQL Cloud
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Enkripsi Sesi NextAuth
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Akses Instan HP & Desktop
            </span>
          </motion.div>
        </section>

        {/* ================= BENTO METRICS BAR (MOTION STAGGER + COUNT-UP) ================= */}
        <section ref={metricsRef} className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 lg:grid-cols-4 border border-emerald-500/15 rounded-2xl bg-[#0B110E]/90 backdrop-blur-md divide-y sm:divide-y-0 sm:divide-x divide-emerald-500/15 overflow-hidden shadow-2xl"
          >
            {[
              {
                val: `${counts.sync}`,
                accent: "%",
                label: "Cloud Sync Akurat",
                sub: "Terhubung langsung ke Neon DB",
              },
              {
                val: `<${counts.speed}`,
                accent: "ms",
                label: "Respon Kueri Cepat",
                sub: "Arsitektur Serverless Edge",
              },
              {
                val: `${counts.budget}`,
                accent: "/30/20",
                label: "Rasio Anggaran Ideal",
                sub: "Kontrol pengeluaran terstruktur",
              },
              {
                val: "24/7",
                accent: "",
                label: "Proteksi Real-Time",
                sub: "Autentikasi terenkripsi penuh",
                isEmerald: true,
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={{ backgroundColor: "rgba(6, 78, 59, 0.18)" }}
                className="p-5 sm:p-7 text-left relative transition-colors"
              >
                <div
                  className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${
                    item.isEmerald ? "text-emerald-400" : "text-white"
                  }`}
                >
                  {item.val}
                  {item.accent && (
                    <span className="text-emerald-400 text-xl sm:text-3xl">
                      {item.accent}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-300">{item.label}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= DUAL-ROW GIANT EMERALD MARQUEE ================= */}
        <section className="py-8 sm:py-12 border-y border-emerald-500/15 bg-[#090E0C] overflow-hidden space-y-3 select-none">
          <div className="animate-marquee-left flex items-center gap-8">
            {[...tickerRow1, ...tickerRow1, ...tickerRow1].map((text, idx) => (
              <div key={idx} className="flex items-center gap-8 shrink-0">
                <span className="text-2xl sm:text-4xl font-extrabold tracking-tight text-emerald-400/90 hover:text-emerald-300 transition-colors">
                  {text}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
              </div>
            ))}
          </div>
          <div className="animate-marquee-right flex items-center gap-8">
            {[...tickerRow2, ...tickerRow2, ...tickerRow2].map((text, idx) => (
              <div key={idx} className="flex items-center gap-8 shrink-0">
                <span className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-700 hover:text-slate-500 transition-colors">
                  {text}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/30" />
              </div>
            ))}
          </div>
        </section>

        {/* ================= INTERACTIVE 3-STEP SWITCHER ("CARA KERJA") ================= */}
        <section id="cara-kerja" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-400">
              Alur Kerja Praktis
            </span>
            <h2 className="scroll-heading mt-2 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              <SplitWords text="Mulai Kelola Keuangan dalam 3 Langkah" />
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-400">
              Dirancang agar kamu bisa langsung mencatat arus kas tanpa konfigurasi rumit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Left Step Selector Cards (Motion Entrance + Hover) */}
            <div className="lg:col-span-5 space-y-3">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <motion.button
                    key={index}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: index * 0.12 }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setActiveStep(index)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-colors duration-300 ${
                      isActive
                        ? "bg-emerald-950/40 border-emerald-400/60 shadow-[0_0_25px_rgba(16,185,129,0.18)]"
                        : "bg-[#0B110E]/70 border-slate-800/80 hover:border-emerald-500/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-emerald-400 text-black"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        [ {step.badge} ]
                      </span>
                      <span className="text-[11px] text-emerald-400 font-semibold">
                        {step.highlight}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm sm:text-base font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Animated Live Card Preview (Motion AnimatePresence) */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <div className="relative rounded-3xl border border-emerald-500/25 bg-gradient-to-b from-[#0F1914] to-[#080D0B] p-6 sm:p-8 overflow-hidden shadow-2xl min-h-[290px] flex flex-col justify-between">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/20 rounded-full blur-[70px] pointer-events-none animate-pulse" />

                <div className="flex items-center justify-between border-b border-emerald-500/15 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono text-emerald-300">
                      {steps[activeStep].badge} • LIVE WORKSPACE
                    </span>
                  </div>
                  <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-semibold">
                    {steps[activeStep].metricValue}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="my-6 space-y-4"
                  >
                    <div className="p-4 rounded-2xl bg-[#070B09]/90 border border-emerald-500/20 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] text-slate-400 uppercase tracking-wider">
                          {steps[activeStep].metricLabel}
                        </p>
                        <p className="text-lg sm:text-2xl font-extrabold text-white mt-0.5">
                          {steps[activeStep].title}
                        </p>
                      </div>
                      <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold">
                        0{activeStep + 1}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Sinkronisasi Cloud & Validasi</span>
                        <span className="text-emerald-400 font-semibold">Aktif</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(activeStep + 1) * 33.33}%` }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400">
                  <span>SpendWise Engine v1.0</span>
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((dot) => (
                      <button
                        key={dot}
                        type="button"
                        aria-label={`Pilih langkah ${dot + 1}`}
                        onClick={() => setActiveStep(dot)}
                        className={`h-1.5 rounded-full transition-all ${
                          activeStep === dot
                            ? "w-6 bg-emerald-400"
                            : "w-1.5 bg-slate-700"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= 3D TILT DASHBOARD PREVIEW (GSAP SCROLLTRIGGER SCRUB) ================= */}
        <section id="preview" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-400">
              Antarmuka Terpadu
            </span>
            <h2 className="scroll-heading mt-2 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              <SplitWords text="Semua Kendali Keuangan dalam Satu Layar" />
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-400">
              Pantau total saldo netto, pemasukan, pengeluaran, dan status tagihan bulanan secara instan.
            </p>
          </div>

          <div style={{ perspective: "1200px" }} className="w-full">
            <div
              ref={previewCardRef}
              className="rounded-3xl border border-emerald-500/30 bg-[#0B120E] p-4 sm:p-7 shadow-[0_25px_90px_rgba(16,185,129,0.18)] relative overflow-hidden will-change-transform"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-emerald-500/15">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[11px] font-mono text-slate-400">
                    spendwise-studio.vercel.app/dashboard
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Neon Cloud Terhubung
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <motion.div
                  whileHover={{ y: -4, scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="p-5 rounded-2xl bg-gradient-to-br from-[#0F291E] to-[#0A1812] border border-emerald-500/30"
                >
                  <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-300/80">
                    Total Saldo Netto
                  </span>
                  <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                    Rp 12.450.000
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Ter-sync Neon DB
                  </span>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4, scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="p-5 rounded-2xl bg-[#0E1612] border border-emerald-500/15"
                >
                  <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                    Total Pemasukan
                  </span>
                  <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-emerald-400">
                    Rp 15.000.000
                  </div>
                  <span className="mt-2 inline-block text-[11px] text-slate-400">
                    +12.4% dari bulan lalu
                  </span>
                </motion.div>

                <motion.div
                  whileHover={{ y: -4, scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="p-5 rounded-2xl bg-[#0E1612] border border-emerald-500/15"
                >
                  <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                    Total Pengeluaran
                  </span>
                  <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-rose-400">
                    Rp 2.550.000
                  </div>
                  <span className="mt-2 inline-block text-[11px] text-slate-400">
                    Terkendali di bawah batas
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 4 ADVANTAGES BENTO GRID (MOTION STAGGER + SPRING HOVER) ================= */}
        <section id="keunggulan" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-400">
              Keunggulan Utama
            </span>
            <h2 className="scroll-heading mt-2 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              <SplitWords text="Dirancang untuk Kecepatan & Ketahanan Data" />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {advantages.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6, scale: 1.01 }}
                onMouseMove={handleCardMouseMove}
                className="spotlight-card group relative rounded-2xl border border-emerald-500/15 hover:border-emerald-400/50 bg-[#0B110E]/90 p-6 sm:p-7 transition-colors duration-300 hover:shadow-[0_15px_40px_rgba(16,185,129,0.14)] overflow-hidden"
              >
                <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                  {item.tag}
                </span>
                <h3 className="mt-4 text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= FAQ ACCORDION (MOTION ANIMATEPRESENCE) ================= */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="text-center mb-10">
            <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-400">
              Pertanyaan Umum
            </span>
            <h2 className="scroll-heading mt-2 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              <SplitWords text="Sering Ditanyakan" />
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-[#0D1511] border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.08)]"
                      : "bg-[#0A0F0D] border-slate-800/80 hover:border-emerald-500/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="text-xs sm:text-sm font-bold text-white">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isOpen
                          ? "bg-emerald-400 text-black"
                          : "bg-slate-800 text-emerald-400"
                      }`}
                    >
                      +
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-5 pb-5 sm:px-6 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-emerald-500/10 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ================= CURVED EMERALD CTA BANNER ================= */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl border border-emerald-400/30 bg-gradient-to-b from-[#0E241B] via-[#0A1712] to-[#070B09] p-8 sm:p-14 text-center overflow-hidden shadow-[0_0_60px_rgba(16,185,129,0.16)]"
          >
            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-emerald-400/25 rounded-full blur-[80px] pointer-events-none" />

            <span
              style={{ animation: "riseSpark 4s ease-in infinite 0.2s" }}
              className="absolute bottom-6 left-[22%] w-1.5 h-1.5 rounded-full bg-emerald-300 pointer-events-none"
            />
            <span
              style={{ animation: "riseSpark 5s ease-in infinite 1.1s" }}
              className="absolute bottom-4 left-[48%] w-1 h-1 rounded-full bg-teal-300 pointer-events-none"
            />
            <span
              style={{ animation: "riseSpark 4.5s ease-in infinite 0.7s" }}
              className="absolute bottom-8 right-[26%] w-1.5 h-1.5 rounded-full bg-emerald-400 pointer-events-none"
            />

            <span className="inline-block text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-3 py-1 rounded-full">
              Siap Memulai?
            </span>
            <h2 className="scroll-heading mt-4 text-2xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl mx-auto">
              <SplitWords text="Bangun Kebiasaan Finansial yang Lebih Terukur Hari Ini." />
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-300/80 max-w-xl mx-auto">
              Masuk ke dashboard pribadi kamu sekarang dan rasakan pengalaman mencatat keuangan real-time berbasis cloud.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/login"
                  className="inline-block relative overflow-hidden btn-shimmer w-full sm:w-auto bg-emerald-400 hover:bg-emerald-300 text-black font-extrabold px-8 py-3.5 rounded-full text-xs sm:text-sm transition-colors shadow-lg shadow-emerald-500/30"
                >
                  Buka Dashboard Sekarang →
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 py-6 border-t border-emerald-500/15 bg-[#060907] text-center text-[11px] sm:text-xs text-slate-500 font-medium px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} SpendWise Studio. All rights reserved.</span>
          <span className="text-emerald-500/70">Powered by Next.js • Prisma • Neon PostgreSQL</span>
        </div>
      </footer>
    </div>
  );
}