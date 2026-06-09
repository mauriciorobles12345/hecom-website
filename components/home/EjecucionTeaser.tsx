"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import { ArrowRight, Lightbulb, HardHat } from "lucide-react";

const modelos = [
  {
    icon: Lightbulb,
    title: "Solo tengo la idea",
    desc: "Diseño, ingeniería, permisos, construcción y entrega operativa — todo bajo una sola responsabilidad. Tú enfocas tu energía en tu negocio.",
    badge: "Desde la idea hasta la apertura",
    cta: "Conocer Llave en Mano",
    href: "/llave-en-mano",
  },
  {
    icon: HardHat,
    title: "Ya tengo los planos",
    desc: "Si ya cuentas con tu proyecto ejecutivo, necesitas a alguien que lo ejecute con disciplina, cumplimiento y cero improvisación.",
    badge: "Desde los planos hasta la entrega",
    cta: "Conocer Hecom Ejecución",
    href: "/ejecucion",
  },
];

export default function EjecucionTeaser() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#111111" }} ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>
            Dos formas de trabajar con HECOM
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            ¿En qué etapa está tu proyecto?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modelos.map((m, i) => (
            <motion.div key={m.href}
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="p-9 flex flex-col"
              style={{ background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.18)" }}
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6"
                style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)" }}
              >
                <m.icon size={24} style={{ color: "#C9A84C" }} />
              </div>
              <span className="inline-block self-start text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 mb-4"
                style={{ background: "rgba(201,168,76,0.12)", color: "#C9A84C" }}
              >{m.badge}</span>
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-avenir)" }}>{m.title}</h3>
              <p className="text-sm leading-relaxed mb-8 flex-1" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>
                {m.desc}
              </p>
              <Link href={m.href}
                className="inline-flex items-center gap-2 font-semibold text-sm transition-all group self-start"
                style={{ color: "#C9A84C" }}
              >
                {m.cta}
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm mt-10" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-avenir)" }}>
          ¿No sabes cuál aplica a tu caso?{" "}
          <Link href="/contacto" className="font-semibold underline" style={{ color: "#C9A84C" }}>
            Cuéntanos tu situación →
          </Link>
        </p>
      </div>
    </section>
  );
}
