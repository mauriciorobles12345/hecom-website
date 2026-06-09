"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "¿Necesito tener los planos completamente terminados para iniciar?",
    a: "Sí. Hecom Ejecución trabaja con proyectos ejecutivos definidos. Si todavía estás en la etapa de diseño, podemos orientarte hacia el proceso adecuado — pero nuestro modelo de ejecución inicia cuando el proyecto ya está listo para construirse.",
  },
  {
    q: "¿Cómo manejan los imprevistos durante la obra?",
    a: "Se documentan, se analizan y se comunican de inmediato. Recibes una descripción del imprevisto, las opciones disponibles y una recomendación clara. Tú tomas la decisión con información completa — no te ponen ante hechos consumados.",
  },
  {
    q: "¿Cuál es su diferencia real frente a otras constructoras?",
    a: "Nuestra diferencia no está en lo que prometemos. Está en lo que hacemos cuando el proyecto se complica. Cualquier constructora se compromete a cumplir al inicio. Nosotros tenemos los procesos para cumplir cuando aparecen los problemas.",
  },
  {
    q: "¿Pueden trabajar bajo estándares corporativos o con supervisión externa?",
    a: "Sí. Estamos acostumbrados a trabajar con directores de proyectos corporativos, supervisores externos y estándares exigentes de cadenas nacionales.",
  },
  {
    q: "¿Compiten por precio?",
    a: "No. Competimos por cumplimiento. Si tu criterio principal es el precio más bajo, probablemente no somos la opción correcta. Si tu criterio es certeza y resultados, vale la pena que hablemos.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b cursor-pointer"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between py-5 gap-4">
        <p className="font-semibold text-base text-white pr-4" style={{ fontFamily: "var(--font-avenir)" }}>{q}</p>
        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
          style={{ background: open ? "#C9A84C" : "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
        >
          {open
            ? <Minus size={14} style={{ color: "#0D0D0D" }} />
            : <Plus size={14} style={{ color: "#C9A84C" }} />
          }
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function EjecucionFAQ() {
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#171717" }}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>Preguntas frecuentes</span>
          <h2 className="text-4xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Preguntas que hacen los clientes antes de tomar una decisión
          </h2>
          <div className="h-px w-14 mt-5" style={{ background: "rgba(255,255,255,0.07)" }} />
        </div>
        <div>
          {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );
}
