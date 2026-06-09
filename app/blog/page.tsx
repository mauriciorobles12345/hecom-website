import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Blog | Construcción en Puebla: Costos, Tendencias y Consejos",
  description:
    "Blog de HECOM: guías sobre costos de construcción en Puebla, tendencias industriales, nearshoring y consejos para elegir constructora. Artículos de expertos.",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Conocimiento y experiencia
          </span>
          <h1 className="font-avenir text-4xl md:text-6xl font-bold text-white mt-3 mb-4">
            Blog HECOM
          </h1>
          <div className="w-16 h-1 bg-accent" />
          <p className="text-white/70 mt-6 max-w-2xl text-lg">
            Guías prácticas, análisis del mercado y consejos de expertos para
            tomar mejores decisiones en tus proyectos de construcción.
          </p>
        </div>
      </section>

      {/* Articles grid */}
      <section className="py-20 px-4 md:px-8 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white rounded-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow group block"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-[#4A4A4A] text-xs mb-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime} de lectura
                    </span>
                  </div>
                  <h2 className="font-avenir text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-[#4A4A4A] text-sm leading-relaxed line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-accent text-sm font-semibold group-hover:gap-3 transition-all duration-200">
                    Leer más <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 md:px-8 bg-accent">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-avenir text-3xl font-bold text-primary mb-4">
            ¿Tienes preguntas sobre tu proyecto?
          </h2>
          <p className="text-primary/70 mb-8">
            Nuestros expertos pueden orientarte. Primera consulta sin costo.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-sm hover:bg-primary/90 transition-colors"
          >
            Hablar con un especialista <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
