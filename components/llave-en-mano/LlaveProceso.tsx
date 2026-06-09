"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const steps = [
  { number: "01", title: "Primera conversación", description: "Cuéntanos qué quieres lograr. No necesitas saber de construcción para esta conversación. Solo necesitas tener claro el objetivo. Nosotros hacemos las preguntas correctas." },
  { number: "02", title: "Diagnóstico y definición estratégica", description: "Analizamos tu situación: el terreno, el programa de necesidades, los objetivos financieros o de negocio. Antes de diseñar, definimos. Antes de presupuestar, entendemos." },
  { number: "03", title: "Diseño, ingeniería y presupuesto integrados", description: "Desarrollamos el proyecto ejecutivo con todas las disciplinas coordinadas bajo una sola dirección. El presupuesto se construye sobre información real — no estimaciones. Apruebas antes de avanzar." },
  { number: "04", title: "Permisos, planeación y contratos", description: "Gestionamos permisos y trámites en paralelo. Planeamos la ejecución con un programa de obra realista. Definimos contratos claros antes de iniciar la construcción." },
  { number: "05", title: "Construcción con seguimiento documentado", description: "Coordinamos todos los frentes de obra bajo una sola dirección. Reportes periódicos de avance. Control de calidad continuo. Gestión profesional de cualquier imprevisto. Tú siempre sabes qué está pasando." },
  { number: "06", title: "Entrega operativa", description: "El proyecto concluye cuando está listo para operar — no solo cuando termina la construcción. Revisión final, documentación entregada, garantías establecidas." },
];

export default function LlaveProceso() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#0D0D0D" }}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>El proceso</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Cómo se ve trabajar con Hecom Llave en Mano
          </h2>
        </div>

        <div ref={ref} className="relative">
          <div className="absolute left-6 top-8 bottom-8 w-px hidden md:block" style={{ background: "rgba(201,168,76,0.2)" }} />
          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div key={step.number}
                initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="flex gap-8 items-start"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 relative z-10"
                  style={{ background: "#1A1A1A", border: "2px solid rgba(201,168,76,0.4)" }}
                >
                  <span className="font-bold text-sm" style={{ color: "#C9A84C", fontFamily: "var(--font-avenir)" }}>{step.number}</span>
                </div>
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
