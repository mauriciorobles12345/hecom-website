"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const points = [
  {
    title: "El presupuesto que te dan al inicio rara vez es el que pagas al final.",
    desc: "En HECOM trabajamos con alcances cerrados y presupuestos estructurados. Los extraordinarios no son una sorpresa — son decisiones documentadas y controladas.",
  },
  {
    title: "Cuando hay un problema en obra, muchos contratistas desaparecen.",
    desc: "Nuestro modelo incluye seguimiento documentado y comunicación ejecutiva. Cuando surge un imprevisto, recibes un análisis y una solución — no silencio.",
  },
  {
    title: "Coordinar a múltiples especialistas es agotador para el cliente.",
    desc: "Un solo responsable para todo el proyecto. Tú defines lo que quieres construir, nosotros lo hacemos realidad con disciplina y precisión.",
  },
  {
    title: "¿Cómo saber si tu obra realmente avanza conforme a lo acordado?",
    desc: "Visibilidad permanente sobre tu inversión. Reportes de avance, control de calidad continuo y acceso directo a quien toma decisiones.",
  },
];

export default function WhyHECOM() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#111111" }} ref={ref}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }} className="relative">
          <div className="relative h-[520px] overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80" alt="Equipo HECOM" fill className="object-cover brightness-75" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.4), transparent)" }} />
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 }}
            className="absolute -bottom-6 -right-6 p-6 w-56 shadow-2xl"
            style={{ background: "#0D0D0D", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="h-px w-8 mb-3" style={{ background: "#E8533A" }} />
            <p className="text-3xl font-bold text-white leading-tight" style={{ fontFamily: "var(--font-avenir)" }}>0 obras<br/><span style={{ color: "#E8533A" }}>abandonadas</span></p>
            <p className="text-xs uppercase tracking-widest mt-2" style={{ color: "rgba(255,255,255,0.3)" }}>en 15 años de operación</p>
          </motion.div>
          <div className="absolute top-0 left-0 w-[2px] h-20" style={{ background: "#E8533A" }} />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#E8533A" }}>Lo que otros constructores no te dicen</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 leading-tight" style={{ fontFamily: "var(--font-avenir)" }}>
            Los problemas que nadie quiere admitir — y cómo los resolvemos
          </h2>
          <div className="h-px w-14 mt-5 mb-8" style={{ background: "rgba(255,255,255,0.1)" }} />

          <ul className="space-y-7 mb-10">
            {points.map((p, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: 15 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.1 }}
                className="border-l-2 pl-5" style={{ borderColor: "rgba(232,83,58,0.3)" }}
              >
                <p className="font-semibold text-sm text-white mb-1" style={{ fontFamily: "var(--font-avenir)" }}>{p.title}</p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.38)" }}>{p.desc}</p>
              </motion.li>
            ))}
          </ul>

          <Link href="/contacto"
            className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 text-sm transition-all duration-300 group text-white hover:text-[#E8533A]"
            style={{ border: "1px solid rgba(255,255,255,0.12)" }}
          >
            Obtén certeza en tu proyecto <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
