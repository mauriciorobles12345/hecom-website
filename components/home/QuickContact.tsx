"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, ArrowRight, MessageCircle } from "lucide-react";

const WA = "https://wa.me/525554195746?text=Hola,%20me%20interesa%20conocer%20más%20sobre%20sus%20servicios%20de%20construcción";

export default function QuickContact() {
  return (
    <section className="relative py-24 px-5 md:px-10 overflow-hidden" style={{ background: "#0D0D0D" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#E8533A" }}>El siguiente paso</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 leading-tight" style={{ fontFamily: "var(--font-avenir)" }}>
            ¿Ya tuviste una mala experiencia con una constructora?
          </h2>
          <div className="h-px w-14 mt-5 mb-6" style={{ background: "#E8533A" }} />
          <p className="text-[15px] leading-relaxed" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-avenir)" }}>
            O mejor aún: ¿quieres evitarla antes de que ocurra? Platica con nuestro equipo.{" "}
            <strong className="text-white font-semibold">Sin compromiso, sin presión de venta.</strong>{" "}
            Solo una conversación honesta sobre tu proyecto.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Link href="/contacto"
            className="flex items-center justify-between text-white font-semibold px-7 py-5 transition-all duration-300 group shadow-xl"
            style={{ background: "#E8533A" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#c9401f"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "#E8533A"}
          >
            <span>Hablar con un especialista</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-between text-white font-medium px-7 py-5 transition-all duration-300 group"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <span className="flex items-center gap-3"><MessageCircle size={18} style={{ color: "#25D366" }} />WhatsApp directo</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" style={{ color: "rgba(255,255,255,0.3)" }} />
          </a>
          <a href="tel:+525554195746" className="flex items-center gap-3 px-7 py-4 text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.3)" }}>
            <Phone size={15} style={{ color: "#E8533A" }} /> +52 55 5419 5746 · Lun–Vie 9:00–18:00
          </a>
        </div>
      </div>
    </section>
  );
}
