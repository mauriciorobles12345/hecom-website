"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

const malo = [
  "El arquitecto diseña sin considerar los costos reales de construcción",
  "El contratista recibe planos que no anticipan problemas de ejecución",
  "Los permisos se tramitan tarde porque nadie los coordinó desde el inicio",
  "Cuando surge un problema, cada proveedor señala al otro como responsable",
  "El cliente termina mediando, tomando decisiones para las que no fue contratado",
  "El resultado: más tiempo, más costo, más desgaste",
];
const bueno = [
  "El diseño se desarrolla considerando costos, permisos y ejecución desde el inicio",
  "Cada etapa se construye sobre la anterior con información completa",
  "Los permisos se gestionan en paralelo a las etapas que lo permiten",
  "Cuando surge un imprevisto, hay un solo responsable de resolverlo",
  "El cliente se mantiene informado y en control estratégico — sin operar el proyecto",
  "El resultado: mayor claridad, menor desgaste, mejor alineación entre visión y resultado",
];

export default function LlaveDiferencia() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <>
      <section className="py-24 px-5 md:px-10" style={{ background: "#111111" }} ref={ref}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>La diferencia clave</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 max-w-2xl mx-auto" style={{ fontFamily: "var(--font-avenir)" }}>
              Por qué coordinar a múltiples proveedores suele salir caro
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}
              className="p-8" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <h3 className="font-bold text-lg text-white mb-6" style={{ fontFamily: "var(--font-avenir)" }}>
                Lo que suele pasar cuando cada disciplina trabaja por separado
              </h3>
              <ul className="space-y-4">
                {malo.map((m, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" style={{ color: "#C9A84C" }} />
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>{m}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }}
              className="p-8" style={{ background: "#1A1A1A", border: "1px solid rgba(201,168,76,0.2)", borderLeft: "3px solid #C9A84C" }}
            >
              <h3 className="font-bold text-lg text-white mb-6" style={{ fontFamily: "var(--font-avenir)" }}>
                Lo que ocurre cuando hay una sola dirección
              </h3>
              <ul className="space-y-4">
                {bueno.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: "#C9A84C" }} />
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-avenir)" }}>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-5 md:px-10 text-center" style={{ background: "#0D0D0D" }}>
        <p className="text-2xl md:text-4xl font-light max-w-3xl mx-auto" style={{ color: "white", fontFamily: "var(--font-avenir)" }}>
          La diferencia no está en construir más. <span className="font-bold" style={{ color: "#C9A84C" }}>Está en coordinar mejor.</span>
        </p>
      </section>
    </>
  );
}
