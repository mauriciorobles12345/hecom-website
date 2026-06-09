"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const checks = [
  "Ya cuentas con un proyecto ejecutivo desarrollado",
  "Ya tienes definido el inmueble o terreno",
  "Necesitas un presupuesto claro con alcance perfectamente delimitado",
  "Buscas una empresa que cumpla compromisos de tiempo, costo y calidad",
  "Valoras la disciplina, la planeación y la comunicación profesional",
  "Quieres minimizar riesgos y sorpresas durante la ejecución",
  "Has tenido malas experiencias con constructoras anteriores — y no quieres repetirlas",
];

export default function EjecucionChecklist() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const scrollToForm = () => {
    document.getElementById("ejecucion-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#111111" }} ref={ref}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>¿Es para ti?</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Hecom Ejecución es para ti si...
          </h2>
          <div className="h-px w-14 mx-auto mt-5" style={{ background: "rgba(255,255,255,0.08)" }} />
        </div>

        <div className="space-y-4 mb-12">
          {checks.map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-4 p-5"
              style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <CheckCircle2 size={20} className="shrink-0 mt-0.5" style={{ color: "#C9A84C" }} />
              <p className="text-base" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-avenir)" }}>{c}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center p-10"
          style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)" }}
        >
          <p className="text-lg font-medium text-white mb-6" style={{ fontFamily: "var(--font-avenir)" }}>
            Si marcaste 3 o más puntos, vale la pena que hablemos.
          </p>
          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 font-semibold px-8 py-4 text-sm transition-all duration-300 group"
            style={{ background: "#C9A84C", color: "#0D0D0D", fontFamily: "var(--font-avenir)" }}
          >
            Solicitar análisis inicial de mi proyecto
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-8 p-7 text-center"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="font-semibold text-white mb-2" style={{ fontFamily: "var(--font-avenir)" }}>
            ¿Aún no tienes tu proyecto ejecutivo desarrollado?
          </p>
          <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-avenir)" }}>
            Si estás en una etapa más temprana — con una idea pero sin planos — Hecom Llave en Mano puede ser lo que necesitas.
          </p>
          <Link href="/llave-en-mano"
            className="inline-flex items-center gap-2 font-semibold text-sm transition-all group"
            style={{ color: "#C9A84C" }}
          >
            Ver Hecom Llave en Mano <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
