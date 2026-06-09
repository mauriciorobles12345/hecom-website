"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";

const cat: Record<string, string> = { comercial: "Comercial", residencial: "Residencial", industrial: "Industrial" };

export default function FeaturedPortfolio() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#171717" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#E8533A" }}>Nuestros proyectos</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2" style={{ fontFamily: "var(--font-avenir)" }}>Portafolio Destacado</h2>
            <div className="h-px w-14 mt-4" style={{ background: "rgba(255,255,255,0.08)" }} />
          </div>
          <Link href="/portafolio" className="inline-flex items-center gap-2 text-sm font-medium transition-colors shrink-0 hover:text-[#E8533A]" style={{ color: "rgba(255,255,255,0.35)" }}>
            Ver todos los proyectos <ArrowRight size={15} />
          </Link>
        </div>
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredProjects.map((project, i) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative h-72 overflow-hidden cursor-pointer"
            >
              <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-600 brightness-75 group-hover:brightness-90" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)" }} />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#F5A623" }}>{cat[project.category]}</span>
                <h3 className="text-white text-xl font-bold mt-1 leading-tight" style={{ fontFamily: "var(--font-avenir)" }}>{project.title}</h3>
                <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{project.area}</p>
              </div>
              {/* Línea coral top al hover */}
              <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "#E8533A" }} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/portafolio" className="inline-flex items-center gap-2 font-medium px-8 py-4 text-sm transition-all duration-200 text-white hover:text-[#E8533A]"
            style={{ border: "1px solid rgba(255,255,255,0.1)" }}
          >
            Ver todos los proyectos <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
