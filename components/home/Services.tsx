"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const services = [
  { title: "Construcción Comercial", subtitle: "Tiendas · Restaurantes · Oficinas", description: "Walmart, OXXO, Elektra y Liverpool confían en nuestros tiempos de entrega y calidad de acabados.", href: "/servicios/comercial", image: "https://images.unsplash.com/photo-1567336273898-ebbf9eb4e054?w=800&q=80" },
  { title: "Vivienda Residencial", subtitle: "Casas · Desarrollos · Llave en mano", description: "Tu casa diseñada a medida con materiales certificados, domótica integrada y garantía de 12 meses.", href: "/servicios/residencial", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80" },
  { title: "Industrial y Naves", subtitle: "Clase A · Logística · Manufactura", description: "Naves industriales para el nearshoring con claro libre hasta 16m y certificaciones internacionales.", href: "/servicios/industrial", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" },
];

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#171717" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#E8533A" }}>Servicios</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2" style={{ fontFamily: "var(--font-avenir)" }}>¿En qué te podemos ayudar?</h2>
            <div className="h-px w-14 mt-4" style={{ background: "#E8533A" }} />
          </div>
          <p className="text-sm leading-relaxed md:text-right max-w-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Tres especialidades, un solo equipo responsable de principio a fin.</p>
        </div>
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: i * 0.12 }}
              className="group overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-400 shimmer-card"
              style={{ background: "#1F1F1F", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="relative h-52 overflow-hidden">
                <Image src={s.image} alt={s.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent)" }} />
                <p className="absolute bottom-4 left-4 text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>{s.subtitle}</p>
              </div>
              <div className="p-7">
                <div className="h-px w-0 group-hover:w-full transition-all duration-500 mb-5" style={{ background: "#E8533A" }} />
                <h3 className="text-2xl font-bold text-white mb-3 transition-colors duration-300 group-hover:text-[#E8533A]" style={{ fontFamily: "var(--font-avenir)" }}>{s.title}</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.35)" }}>{s.description}</p>
                <Link href={s.href} className="inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all duration-200" style={{ color: "#E8533A" }}>
                  Conocer más <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
