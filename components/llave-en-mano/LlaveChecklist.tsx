"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const checks = [
  "Tienes una idea, necesidad o visión pero aún no tienes un proyecto ejecutivo",
  "No quieres administrar arquitectos, ingenieros, contratistas y proveedores por separado",
  "Quieres claridad financiera desde las etapas más tempranas del proyecto",
  "Buscas un solo responsable — alguien a quien rendirle cuentas cuando algo no funciona",
  "Tu tiempo vale más liderando tu negocio que coordinando tu obra",
  "Quieres tomar decisiones estratégicas sin necesitar conocimientos técnicos de construcción",
  "Buscas llegar a la apertura operativa con control real del proceso",
];

export default function LlaveChecklist() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const scrollToForm = () => document.getElementById("llave-form")?.scrollIntoView({ behavior: "smooth" });
  const scrollToTop = () => document.getElementById("llave-comparacion")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="llave-comparacion" className="py-24 px-5 md:px-10" style={{ background: "#111111" }} ref={ref}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>¿Es para ti?</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Hecom Llave en Mano es para ti si...
          </h2>
        </div>

        <div className="space-y-4 mb-20">
          {checks.map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex items-start gap-4 p-5"
              style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <CheckCircle2 size={20} className="shrink-0 mt-0.5" style={{ color: "#C9A84C" }} />
              <p className="text-base" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-avenir)" }}>{c}</p>
            </motion.div>
          ))}
        </div>

        <div className="h-px mb-16" style={{ borderTop: "2px dashed rgba(255,255,255,0.1)" }} />

        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: "var(--font-avenir)" }}>
            ¿No estás seguro de cuál modelo es para ti?
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-8 flex flex-col" style={{ background: "#1A1A1A", border: "1px solid rgba(201,168,76,0.25)" }}>
            <span className="inline-block self-start text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 mb-5"
              style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C" }}
            >Desde la idea hasta la apertura</span>
            <h4 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "var(--font-avenir)" }}>HECOM Llave en Mano</h4>
            <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>
              Para ti si: tienes una idea o visión pero aún no tienes planos ni proyecto ejecutivo
              desarrollado. Necesitas que alguien lidere el proyecto desde cero.
            </p>
            <button onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-semibold text-sm transition-all group self-start"
              style={{ color: "#C9A84C" }}
            >
              Saber más <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="p-8 flex flex-col" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
            <span className="inline-block self-start text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 mb-5"
              style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.6)" }}
            >Desde los planos hasta la entrega</span>
            <h4 className="font-bold text-xl text-white mb-3" style={{ fontFamily: "var(--font-avenir)" }}>HECOM Ejecución</h4>
            <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>
              Para ti si: ya tienes tu proyecto ejecutivo completo y solo necesitas una empresa
              que lo construya correctamente.
            </p>
            <Link href="/ejecucion"
              className="inline-flex items-center gap-2 font-semibold text-sm transition-all group self-start"
              style={{ color: "white" }}
            >
              Saber más <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <p className="text-center text-sm" style={{ color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-avenir)" }}>
          ¿Tienes dudas sobre cuál aplica a tu caso?{" "}
          <button onClick={scrollToForm} className="font-semibold underline" style={{ color: "#C9A84C" }}>
            Cuéntanos tu situación y te orientamos sin compromiso.
          </button>
        </p>
      </div>
    </section>
  );
}
