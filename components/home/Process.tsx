"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const steps = [
  { number: "01", title: "Primera reunión sin compromiso", description: "Cuéntanos qué quieres construir. Analizamos tu proyecto, te hacemos las preguntas correctas y te decimos con honestidad si podemos ayudarte." },
  { number: "02", title: "Alcance y presupuesto claros",   description: "Recibes un presupuesto detallado con alcance perfectamente delimitado. Sin letra chica. Sin costos escondidos. Sabes exactamente a qué te comprometes." },
  { number: "03", title: "Tú apruebas, nosotros ejecutamos", description: "Una vez que das el visto bueno, iniciamos con un programa de trabajo realista. No prometemos lo imposible solo para ganar el contrato." },
  { number: "04", title: "Visibilidad total durante la construcción", description: "Reportes periódicos de avance. Control de calidad documentado. Gestión anticipada de materiales. Tú sabes en todo momento qué pasa con tu inversión." },
  { number: "05", title: "Entrega conforme a lo acordado", description: "El proyecto que imaginaste, construido como se prometió. Sin sorpresas de último minuto. Con garantía respaldada." },
];

export default function Process() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#111111" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#E8533A" }}>El proceso</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Así se ve trabajar con una constructora que sí cumple
          </h2>
          <div className="h-px w-14 mx-auto mt-5 mb-6" style={{ background: "rgba(255,255,255,0.07)" }} />
          <p className="max-w-xl mx-auto text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
            Cada paso está diseñado para eliminar la incertidumbre y darte control sobre tu inversión.
          </p>
        </div>
        <div ref={ref} className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
          {steps.map((step, i) => (
            <motion.div key={step.number} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center mb-6 shrink-0 transition-all duration-300 cursor-default"
                style={{ border: "1px solid rgba(255,255,255,0.1)", background: "#1A1A1A" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = "#E8533A"; el.style.background = "#E8533A"; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,0.1)"; el.style.background = "#1A1A1A"; }}
              >
                <span className="font-bold text-sm text-white/25 group-hover:text-white transition-colors">{step.number}</span>
              </div>
              <h3 className="font-bold text-sm mb-2 text-white text-center leading-snug" style={{ fontFamily: "var(--font-avenir)" }}>{step.title}</h3>
              <p className="text-xs leading-relaxed text-center" style={{ color: "rgba(255,255,255,0.28)" }}>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
