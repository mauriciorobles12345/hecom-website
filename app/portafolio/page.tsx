"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Clock, Maximize2 } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

const filters: { label: string; value: "all" | ProjectCategory }[] = [
  { label: "Todos", value: "all" },
  { label: "Comercial", value: "comercial" },
  { label: "Residencial", value: "residencial" },
  { label: "Industrial", value: "industrial" },
];

const categoryLabel: Record<string, string> = {
  comercial: "Comercial",
  residencial: "Residencial",
  industrial: "Industrial",
};

export default function PortafolioPage() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Nuestro trabajo
          </span>
          <h1 className="font-avenir text-4xl md:text-6xl font-bold text-white mt-3 mb-4">
            Portafolio de Proyectos
          </h1>
          <div className="w-16 h-1 bg-accent" />
          <p className="text-white/70 mt-6 max-w-2xl text-lg">
            Más de 200 proyectos completados en Puebla y todo México. Cada obra
            es evidencia de nuestro compromiso con la calidad y los tiempos.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`px-6 py-2.5 rounded-sm text-sm font-semibold transition-all duration-200 ${
                  active === f.value
                    ? "bg-primary text-white"
                    : "bg-white text-primary border border-gray-200 hover:border-accent hover:text-accent"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-72 rounded-sm overflow-hidden cursor-pointer"
                  onClick={() => setSelected(project)}
                  id={project.id}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent group-hover:opacity-0 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 group-hover:opacity-0 transition-opacity duration-300">
                    <span className="text-accent text-xs font-semibold uppercase tracking-widest">
                      {categoryLabel[project.category]}
                    </span>
                    <h3 className="font-avenir text-white text-xl font-bold mt-1 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-white/70 text-sm mt-1">{project.area}</p>
                  </div>
                  <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 text-white">
                    <Maximize2 size={28} className="text-accent" />
                    <span className="font-semibold text-sm">Ver detalles</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-72">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary/80 to-transparent">
                  <span className="text-accent text-xs font-semibold uppercase tracking-widest">
                    {categoryLabel[selected.category]}
                  </span>
                  <h2 className="font-avenir text-2xl font-bold text-white mt-1">
                    {selected.title}
                  </h2>
                </div>
              </div>

              <div className="p-8">
                <div className="flex flex-wrap gap-6 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-[#4A4A4A]">
                    <Maximize2 size={16} className="text-accent" />
                    {selected.area}
                  </div>
                  <div className="flex items-center gap-2 text-[#4A4A4A]">
                    <Clock size={16} className="text-accent" />
                    {selected.duration}
                  </div>
                  <div className="flex items-center gap-2 text-[#4A4A4A]">
                    <MapPin size={16} className="text-accent" />
                    {selected.location}
                  </div>
                  {selected.client && (
                    <div className="text-[#4A4A4A]">
                      <span className="font-semibold text-primary">Cliente:</span>{" "}
                      {selected.client}
                    </div>
                  )}
                </div>

                <p className="text-[#4A4A4A] leading-relaxed">
                  {selected.description}
                </p>

                <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
                  <a
                    href="https://wa.me/525554195746?text=Hola,%20vi%20el%20portafolio%20de%20HECOM%20y%20me%20interesa%20hablar%20sobre%20un%20proyecto%20similar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent text-white font-semibold px-6 py-3 rounded-sm hover:bg-orange-600 transition-colors text-sm"
                  >
                    Quiero un proyecto similar
                  </a>
                  <button
                    onClick={() => setSelected(null)}
                    className="border border-gray-200 text-primary font-semibold px-6 py-3 rounded-sm hover:border-primary transition-colors text-sm"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
