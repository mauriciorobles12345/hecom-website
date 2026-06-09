"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const steps = [
  {
    number: "01",
    title: "Análisis inicial",
    description:
      "Revisamos tu proyecto ejecutivo, especificaciones y expectativas. Te hacemos las preguntas correctas. Si Hecom Ejecución es el modelo adecuado para tu proyecto, te lo decimos. Si no, también.",
  },
  {
    number: "02",
    title: "Propuesta con alcance cerrado",
    description:
      "Recibes un presupuesto detallado y un programa de obra realista. Alcance perfectamente delimitado. Sin estimaciones vagas.",
  },
  {
    number: "03",
    title: "Inicio de obra con planeación anticipada",
    description:
      "Antes de clavar el primer clavo, planeamos compras, contratistas y recursos. Los problemas se anticipan — no se improvisan.",
  },
  {
    number: "04",
    title: "Ejecución con seguimiento documentado",
    description:
      "Avance periódico documentado. Control de calidad continuo. Gestión estructurada de cualquier contingencia. Tú siempre sabes qué está pasando.",
  },
  {
    number: "05",
    title: "Entrega conforme a lo acordado",
    description:
      "El proyecto que especificaste, construido como se prometió. Con respaldo y garantía.",
  },
];

export default function EjecucionProceso() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#0D0D0D" }}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>El proceso</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Lo que ocurre cuando decides trabajar con Hecom Ejecución
          </h2>
          <div className="h-px w-14 mt-5" style={{ background: "rgba(255,255,255,0.07)" }} />
        </div>

        <div ref={ref} className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-8 bottom-8 w-px hidden md:block" style={{ background: "rgba(201,168,76,0.2)" }} />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div key={step.number}
                initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="flex gap-8 items-start"
              >
                {/* Number circle */}
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 relative z-10"
                  style={{ background: "#1A1A1A", border: "2px solid rgba(201,168,76,0.4)" }}
                >
                  <span className="font-bold text-sm" style={{ color: "#C9A84C", fontFamily: "var(--font-avenir)" }}>{step.number}</span>
                </div>

                {/* Content */}
                <div className="flex-1 p-6" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <h3 className="font-bold text-white text-lg mb-2" style={{ fontFamily: "var(--font-avenir)" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-avenir)" }}>{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
