"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "¿Necesito saber de construcción para trabajar con Hecom Llave en Mano?",
    a: "No. Nuestro trabajo es precisamente traducir tus objetivos de negocio o patrimonio en decisiones técnicas correctas. Tú comunicas qué quieres lograr. Nosotros determinamos cómo lograrlo de manera estructurada." },
  { q: "¿Puedo participar en las decisiones importantes del proyecto?",
    a: "Sí, y es indispensable que lo hagas. Tú mantienes el control estratégico: apruebas el diseño, el presupuesto y los cambios relevantes. Lo que delegas es la gestión operativa del proyecto — no el control sobre tu inversión." },
  { q: "¿Qué pasa si en algún momento quiero cambiar algo del diseño?",
    a: "Los cambios son parte de cualquier proyecto. Los gestionamos de manera estructurada: te informamos el impacto en costo y tiempo antes de ejecutar cualquier modificación. No hay sorpresas." },
  { q: "¿Cómo se diferencia esto de contratar a un arquitecto y a un contratista por separado?",
    a: "Cuando contratas por separado, tú te conviertes en el coordinador. Cuando trabajas con Hecom Llave en Mano, nosotros somos el único responsable. Si algo no funciona, no hay a quién culpar más que a nosotros — y esa responsabilidad nos obliga a hacerlo bien." },
  { q: "¿Desde qué etapa puedo involucrar a Hecom Llave en Mano?",
    a: "Desde el principio. Incluso si solo tienes una idea y un terreno — o ni siquiera el terreno — podemos ayudarte a estructurar el proyecto desde sus bases." },
  { q: "¿Trabajan solo en Puebla?",
    a: "Tenemos experiencia en proyectos en varios estados de la República. Cuéntanos dónde se ubica tu proyecto y analizamos la viabilidad." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b cursor-pointer" style={{ borderColor: "rgba(255,255,255,0.06)" }} onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between py-5 gap-4">
        <p className="font-semibold text-base text-white pr-4" style={{ fontFamily: "var(--font-avenir)" }}>{q}</p>
        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
          style={{ background: open ? "#C9A84C" : "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
        >
          {open ? <Minus size={14} style={{ color: "#0D0D0D" }} /> : <Plus size={14} style={{ color: "#C9A84C" }} />}
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }} className="overflow-hidden"
          >
            <p className="pb-6 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function LlaveFAQ() {
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#171717" }}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>Preguntas frecuentes</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3" style={{ fontFamily: "var(--font-avenir)" }}>
            Preguntas frecuentes antes de tomar una decisión
          </h2>
        </div>
        <div>{faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}</div>
      </div>
    </section>
  );
}
