"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Había tenido una experiencia muy mala con otra constructora — incrementos de costo, retrasos, pésima comunicación. Con HECOM fue completamente diferente. Entregaron en fecha y dentro del presupuesto.",
    name: "Director de Operaciones",
    company: "Cadena de retail nacional",
    initials: "DO",
  },
  {
    quote: "Lo que más valoré fue que siempre supe qué estaba pasando. Nunca tuve que perseguir respuestas. Cuando surgió un imprevisto, me lo comunicaron el mismo día con una propuesta de solución.",
    name: "Empresario",
    company: "Sector industrial",
    initials: "EM",
  },
  {
    quote: "Construir una nave industrial implica muchos riesgos. HECOM nos dio la certeza que necesitábamos. El proyecto se entregó conforme a especificaciones y en el plazo acordado.",
    name: "Gerente de Proyectos",
    company: "Empresa manufacturera",
    initials: "GP",
  },
];

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#171717" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#E8533A" }}>Resultados reales</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Lo que dicen quienes ya tomaron la decisión
          </h2>
          <div className="h-px w-14 mx-auto mt-5" style={{ background: "rgba(255,255,255,0.07)" }} />
        </div>
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: i * 0.12 }}
              className="p-8 relative transition-all duration-400"
              style={{ background: "#1F1F1F", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} size={12} style={{ color: "#F5A623", fill: "#F5A623" }} />)}
              </div>
              <p className="text-sm leading-relaxed mb-8 italic" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>"{t.quote}"</p>
              <div className="flex items-center gap-4 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "#2A2A2A" }}>
                  <span className="font-semibold text-xs" style={{ color: "#E8533A" }}>{t.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">{t.name}</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
