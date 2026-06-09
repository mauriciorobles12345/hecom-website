"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fondo.jpg')", filter: "grayscale(70%) brightness(0.55)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
      {/* Bottom white glow */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 100% at 50% 100%, rgba(255,255,255,0.07) 0%, transparent 70%)" }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)" }}
      />
      <div className="absolute left-0 top-0 bottom-0 w-[2px]"
        style={{ background: "linear-gradient(to bottom, transparent, #E8533A 30%, #E8533A 70%, transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-32 pb-28">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-7"
          >
            <div className="w-8 h-px bg-[#E8533A]/70" />
            <span className="text-[#E8533A]/80 text-xs font-medium uppercase tracking-[0.3em]">
              Construcción sin imprevistos · Puebla y todo México
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.06] mb-6"
            style={{ fontFamily: "var(--font-avenir)" }}
          >
            Tu próxima obra, entregada en tiempo, costo y calidad.{" "}
            <span style={{ color: "#E8533A" }}>Sin sorpresas.</span>
          </motion.h1>

          <motion.div initial={{ width: 0 }} animate={{ width: 64 }} transition={{ duration: 0.7, delay: 1.0 }}
            className="h-px bg-white/20 mb-8"
          />

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }}
            className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl font-light"
            style={{ fontFamily: "var(--font-avenir)" }}
          >
            Si ya tuviste una mala experiencia con una constructora — o no quieres tenerla —
            diseñamos cada proyecto para que sepas exactamente qué pasará, cuándo y cuánto costará.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <Link href="/contacto"
              className="text-white font-semibold px-8 py-4 text-sm inline-flex items-center gap-2.5 hover:-translate-y-0.5 transition-all duration-300 shadow-lg"
              style={{ background: "#E8533A", boxShadow: "0 4px 24px rgba(232,83,58,0.25)" }}
            >
              Quiero un proyecto sin imprevistos <ArrowRight size={16} />
            </Link>
            <Link href="/portafolio"
              className="font-medium px-8 py-4 text-sm inline-flex items-center gap-2.5 transition-all duration-300"
              style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.75)" }}
            >
              Ver proyectos completados
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-6"
          >
            {[
              "15 años sin abandonar una obra",
              "Presupuesto cerrado desde el inicio",
              "Reporte semanal de avance garantizado",
            ].map((label) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#E8533A" }} />
                <span className="text-white/40 text-xs">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Stats bar */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 1.1 }}
        className="relative z-10 backdrop-blur-sm"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.6)" }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 grid grid-cols-2 md:grid-cols-4 gap-6"
          style={{ borderRight: "none" }}
        >
          {[
            { val: "15+",     label: "años sin desaparecer a mitad de obra" },
            { val: "200+",    label: "proyectos entregados en tiempo y presupuesto" },
            { val: "50,000+", label: "m² que hoy generan dinero" },
            { val: "0",       label: "proyectos abandonados por HECOM en 15 años" },
          ].map((s, i) => (
            <div key={i} className={`text-center ${i > 0 ? "border-l" : ""}`}
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <p className="text-2xl font-bold" style={{ color: "#E8533A", fontFamily: "var(--font-avenir)" }}>{s.val}</p>
              <p className="text-xs leading-tight mt-1 max-w-[120px] mx-auto" style={{ color: "rgba(255,255,255,0.28)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
        className="absolute bottom-20 right-10 hidden md:flex flex-col items-center gap-2"
        style={{ color: "rgba(255,255,255,0.2)" }}
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
