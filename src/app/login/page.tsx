"use client";

import React, { useState, useEffect, useRef, MouseEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Sparkles,
  Loader2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

function SplitWords({
  text,
  wordClassName = "",
}: {
  text: string;
  wordClassName?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.06em]"
        >
          <span className={`gsap-login-word inline-block will-change-transform ${wordClassName}`}>
            {word}
          </span>
        </span>
      ))}
    </>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Form States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Cursor Spotlight State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [spotlightOpacity, setSpotlightOpacity] = useState(0);

  // GSAP Word-by-Word Title Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-login-word", {
        yPercent: 115,
        opacity: 0,
        rotateX: -30,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.15,
        ease: "power4.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Email atau password tidak valid.");
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-[#070B09] text-slate-100 overflow-hidden p-4 sm:p-6 selection:bg-emerald-500 selection:text-black font-sans"
    >
      <style jsx global>{`
        @keyframes pulseEmerald {
          0%,
          100% {
            opacity: 0.45;
            transform: translate(-50%, 0) scale(1);
          }
          50% {
            opacity: 0.78;
            transform: translate(-50%, -10px) scale(1.07);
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
        @keyframes floatSymbol {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-14px) rotate(5deg);
          }
        }
        .animate-emerald-spot {
          animation: pulseEmerald 7s ease-in-out infinite;
        }
        .animate-float-symbol {
          animation: floatSymbol 6s ease-in-out infinite;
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
      <div className="absolute top-[-140px] left-1/2 -translate-x-1/2 w-[380px] sm:w-[720px] h-[340px] sm:h-[420px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none animate-emerald-spot" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-500/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Architectural Grid Overlay */}
      <div className="absolute inset-0 emerald-grid-bg [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] pointer-events-none" />

      {/* Floating Financial Ambient Symbols */}
      <div className="hidden md:block pointer-events-none select-none">
        <span className="animate-float-symbol absolute top-24 left-[16%] text-emerald-400/25 font-mono text-lg">
          +Rp
        </span>
        <span
          style={{ animationDelay: "1.5s" }}
          className="animate-float-symbol absolute bottom-28 right-[16%] text-emerald-400/20 font-mono text-base"
        >
          Neon Cloud • SSL
        </span>
      </div>

      {/* Main Glassmorphic Card (Motion Entrance) */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setSpotlightOpacity(1)}
        onMouseLeave={() => setSpotlightOpacity(0)}
        className="relative w-full max-w-md p-7 sm:p-9 bg-[#0B110E]/85 backdrop-blur-2xl border border-emerald-500/20 rounded-3xl shadow-[0_25px_80px_rgba(16,185,129,0.12)] transition-colors duration-300 hover:border-emerald-400/40 overflow-hidden"
      >
        {/* Interactive Cursor Spotlight */}
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
          style={{
            opacity: spotlightOpacity,
            background: `radial-gradient(450px circle at ${mousePos.x}px${mousePos.y}px, rgba(16, 185, 129, 0.14), transparent 65%)`,
          }}
        />

        {/* Header Section */}
        <div className="text-center space-y-3 mb-8 relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.08, rotate: 4 }}
            className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/15 border border-emerald-400/30 text-emerald-400 mb-1 shadow-lg shadow-emerald-500/15"
          >
            <Sparkles className="w-6 h-6" />
          </motion.div>

          <h1
            style={{ perspective: "800px" }}
            className="text-3xl font-extrabold tracking-tight"
          >
            <SplitWords
              text="SpendWise Studio"
              wordClassName="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-xs text-slate-400"
          >
            Masuk untuk mengelola arus kas cerdas Anda
          </motion.p>
        </div>

        {/* Error Alert (Animated) */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="mb-6 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2.5 font-medium relative z-10"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Section */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          className="space-y-5 relative z-10"
        >
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              Email
            </label>
            <div className="relative flex items-center">
              <Mail
                className={`absolute left-3.5 w-4 h-4 transition-colors duration-200 ${
                  focusedField === "email" || email ? "text-emerald-400" : "text-slate-500"
                }`}
              />
              <input
                type="email"
                required
                value={email}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#070B09]/80 border border-emerald-500/15 text-slate-100 placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/60 transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock
                className={`absolute left-3.5 w-4 h-4 transition-colors duration-200 ${
                  focusedField === "password" || password ? "text-emerald-400" : "text-slate-500"
                }`}
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#070B09]/80 border border-emerald-500/15 text-slate-100 placeholder:text-slate-600 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/60 transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-slate-500 hover:text-emerald-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="relative overflow-hidden btn-shimmer w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 font-extrabold text-sm text-black shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] transition-colors duration-200 disabled:opacity-50 flex items-center justify-center gap-2 mt-2 cursor-pointer group"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Memverifikasi...</span>
              </>
            ) : (
              <>
                <span>Masuk ke Akun</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </motion.button>
        </motion.form>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 pt-6 border-t border-emerald-500/15 text-center space-y-3 text-xs text-slate-400 relative z-10"
        >
          <div>
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4 transition-colors"
            >
              Daftar sekarang
            </Link>
          </div>
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-emerald-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Beranda
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}