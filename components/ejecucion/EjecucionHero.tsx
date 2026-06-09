"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function EjecucionHero() {
  const scrollToForm = () => {
    document.getElementById("ejecucion-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[90vh] flex flex-col justify-center px-5 md:px-10 pt-32 pb-20 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0D0D0D 0%, #111111 50%, #0D0D0D 100%)" }}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "80px 80px" }}
      />
      {/* Gold accent glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)" }}
      />
      {/* Left border */}
      <div className="absolute left-0 top-0 bottom-0 w-[2px]"
        style={{ background: "linear-gradient(to bottom, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }}
      />

      <div className="relative z-10 max-w-4xl">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#C9A84C" }} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: "#C9A84C" }}>
            HECOM Ejecución
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6"
          style={{ fontFamily: "var(--font-avenir)" }}
        >
          Ya tienes definido lo que quieres construir.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
          className="text-2xl md:text-3xl font-light mb-8 leading-snug"
          style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-avenir)" }}
        >
          El problema no es el diseño. El problema es encontrar una empresa que realmente pueda ejecutarlo.
        </motion.p>

        <motion.div
          initial={{ width: 0 }} animate={{ width: 80 }} transition={{ duration: 0.7, delay: 0.5 }}
          className="h-px mb-8"
          style={{ background: "linear-gradient(90deg, #C9A84C, transparent)" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg leading-relaxed mb-12 max-w-2xl"
          style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-avenir)" }}
        >
          Presupuestos que cambian. Programas de obra que nadie cumple. Contratistas que desaparecen
          cuando surge un problema. Si ya viviste esto — o no quieres vivirlo — Hecom Ejecución existe para ti.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }}
          onClick={scrollToForm}
          className="inline-flex items-center gap-3 font-semibold px-8 py-4 text-sm transition-all duration-300"
          style={{ background: "#C9A84C", color: "#0D0D0D", fontFamily: "var(--font-avenir)" }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.9"}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "1"}
        >
          Evalúa si Hecom Ejecución es para tu proyecto
          <ArrowDown size={16} />
        </motion.button>
      </div>
    </section>
  );
}
