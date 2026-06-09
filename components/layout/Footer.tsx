"use client";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Linkedin, Instagram, Facebook, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#080808", color: "white" }}>
      <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, #E8533A 30%, #E8533A 70%, transparent)" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div>
            <Image src="/logo.png" alt="HECOM" width={130} height={42} className="mb-6" />
            <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.3)" }}>Constructora familiar con más de 15 años transformando proyectos en realidad. Puebla y todo México.</p>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin,  href: "https://linkedin.com",  label: "LinkedIn"  },
                { Icon: Instagram, href: "https://www.instagram.com/hecom__pmi_cp/", label: "Instagram" },
                { Icon: Facebook,  href: "https://www.facebook.com/hecom.construccion/?locale=es_LA",  label: "Facebook"  },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-8 h-8 flex items-center justify-center transition-all duration-200"
                  style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.2)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#E8533A"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(232,83,58,0.3)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.2)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Servicios", links: [
              { label: "Construcción Comercial", href: "/servicios/comercial"   },
              { label: "Vivienda Residencial",   href: "/servicios/residencial" },
              { label: "Industrial y Naves",     href: "/servicios/industrial"  },
              { label: "Portafolio",             href: "/portafolio"            },
              { label: "HECOM Llave en Mano",      href: "/llave-en-mano"         },
              { label: "HECOM Ejecución",          href: "/ejecucion"             },
            ]},
            { title: "Empresa", links: [
              { label: "Nosotros", href: "/nosotros" },
              { label: "Blog",     href: "/blog"     },
              { label: "Contacto", href: "/contacto" },
            ]},
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-5" style={{ color: "#F5A623" }}>{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm transition-colors flex items-center gap-2 group hover:text-white" style={{ color: "rgba(255,255,255,0.32)" }}>
                      <span className="w-0 h-px bg-[#E8533A] group-hover:w-3 transition-all duration-200" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {col.title === "Empresa" && (
                <Link href="/contacto" className="mt-7 inline-flex items-center gap-2 text-white font-semibold px-5 py-2.5 text-xs tracking-wide transition-colors group"
                  style={{ background: "#E8533A" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#c9401f"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "#E8533A"}
                >
                  Cotizar proyecto <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              )}
            </div>
          ))}

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-5" style={{ color: "#F5A623" }}>Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={13} className="shrink-0 mt-0.5" style={{ color: "#E8533A" }} />
                <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.32)" }}>Plaza Las Cumbres, Cholula, Puebla</span>
              </li>
              <li>
                <a href="tel:+525554195746" className="flex items-center gap-3 text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.32)" }}>
                  <Phone size={13} style={{ color: "#E8533A" }} /> +52 55 5419 5746
                </a>
              </li>
              <li>
                <a href="mailto:contacto@hecom.com.mx" className="flex items-center gap-3 text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.32)" }}>
                  <Mail size={13} style={{ color: "#E8533A" }} /> contacto@hecom.com.mx
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.15)" }}>© 2024 HECOM. Todos los derechos reservados.</p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.1)" }}>Constructora en Puebla · Cholula · México</p>
        </div>
      </div>
    </footer>
  );
}
