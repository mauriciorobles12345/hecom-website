"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  { label: "Construcción Comercial", href: "/servicios/comercial"   },
  { label: "Vivienda Residencial",   href: "/servicios/residencial" },
  { label: "Industrial y Naves",     href: "/servicios/industrial"  },
  { label: "HECOM Llave en Mano",    href: "/llave-en-mano", sub: "Tengo una idea, necesito todo", badge: "NUEVO", group: "Modelos de proyecto:" },
  { label: "HECOM Ejecución",        href: "/ejecucion", sub: "Ya tengo planos, necesito quien construya", badge: "NUEVO" },
];
const navLinks = [
  { label: "Inicio",     href: "/" },
  { label: "Servicios",  href: "#", children: services },
  { label: "Portafolio", href: "/portafolio" },
  { label: "Nosotros",   href: "/nosotros" },
  { label: "Blog",       href: "/blog" },
  { label: "Contacto",   href: "/contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const solid = scrolled || pathname !== "/";

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      solid ? "shadow-xl shadow-black/30" : ""
    )} style={{ background: solid ? "rgba(13,13,13,0.96)" : "transparent", backdropFilter: solid ? "blur(16px)" : "none" }}>
      <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, #E8533A 30%, #E8533A 70%, transparent)" }} />
      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-[70px] flex items-center justify-between gap-8">

        <Link href="/" className="shrink-0">
          <Image src="/logo.png" alt="HECOM" width={140} height={44} priority className="h-10 w-auto" />
        </Link>

        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) =>
            link.children ? (
              <li key={link.label} className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-1.5 text-sm font-medium transition-colors" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-avenir)" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#fff"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)"}
                >
                  {link.label} <ChevronDown size={13} className={cn("transition-transform duration-200", servicesOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-3 w-60 shadow-2xl overflow-hidden"
                      style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.08)" }}
                      onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}
                    >
                      <div className="h-px" style={{ background: "#E8533A" }} />
                      {link.children!.map((c, idx) => (
                        <div key={c.href}>
                          {/* Divider + group label before "Modelos de proyecto" */}
                          {(c as any).badge && (
                            <div className="mx-4 mt-2 mb-1 pt-2" style={{ borderTop: idx > 0 ? "1px solid rgba(201,168,76,0.2)" : "none" }}>
                              {(c as any).group && (
                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] px-1 pb-1" style={{ color: "rgba(201,168,76,0.6)" }}>
                                  {(c as any).group}
                                </p>
                              )}
                            </div>
                          )}
                          <Link href={c.href}
                            className="flex items-center justify-between px-5 py-3.5 text-sm transition-all group"
                            style={{ color: (c as any).badge ? "#C9A84C" : "rgba(255,255,255,0.55)", borderBottom: "1px solid rgba(255,255,255,0.04)", fontFamily: "var(--font-avenir)" }}
                            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = (c as any).badge ? "#F5D78E" : "#fff"}
                            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = (c as any).badge ? "#C9A84C" : "rgba(255,255,255,0.55)"}
                          >
                            <span className="flex items-center gap-3">
                              <span className="w-0 h-px bg-[#C9A84C] group-hover:w-4 transition-all duration-200" style={{ background: (c as any).badge ? "#C9A84C" : "#E8533A" }} />
                              <span className="flex flex-col">
                                {c.label}
                                {(c as any).sub && (
                                  <span className="text-[10px] font-normal mt-0.5" style={{ color: "rgba(201,168,76,0.5)" }}>{(c as any).sub}</span>
                                )}
                              </span>
                            </span>
                            {(c as any).badge && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-sm shrink-0 ml-2" style={{ background: "#C9A84C", color: "#0D0D0D" }}>
                                NUEVO
                              </span>
                            )}
                          </Link>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.label}>
                <Link href={link.href}
                  className="text-sm font-medium transition-colors relative pb-1 group"
                  style={{ color: pathname === link.href ? "#E8533A" : "rgba(255,255,255,0.65)", fontFamily: "var(--font-avenir)" }}
                  onMouseEnter={e => { if (pathname !== link.href) (e.currentTarget as HTMLElement).style.color = "#fff"; }}
                  onMouseLeave={e => { if (pathname !== link.href) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)"; }}
                >
                  {link.label}
                  <span className={cn("absolute bottom-0 left-0 h-px bg-[#E8533A] transition-all duration-300", pathname === link.href ? "w-full" : "w-0 group-hover:w-full")} />
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="hidden lg:flex items-center gap-5">
          <a href="tel:+525554195746" className="flex items-center gap-2 text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-avenir)" }}>
            <Phone size={13} style={{ color: "#E8533A" }} /> +52 55 5419 5746
          </a>
          <Link href="/contacto" className="text-white font-semibold px-5 py-2.5 text-sm transition-all duration-300 shadow-lg"
            style={{ background: "#E8533A", fontFamily: "var(--font-avenir)" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#c9401f"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "#E8533A"}
          >
            Cotizar Proyecto
          </Link>
        </div>

        <button className="lg:hidden text-white p-1.5" onClick={() => setMobileOpen(!mobileOpen)}>
          <motion.div animate={{ rotate: mobileOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.div>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            style={{ background: "rgba(13,13,13,0.98)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
            className="lg:hidden overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] px-3 pt-4 pb-2" style={{ color: "#E8533A" }}>{link.label}</p>
                    {link.children.map((c) => <Link key={c.href} href={c.href} className="block px-6 py-2.5 text-sm transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>{c.label}</Link>)}
                  </div>
                ) : (
                  <Link key={link.label} href={link.href}
                    className="px-3 py-3 text-[15px] font-medium transition-colors"
                    style={{ color: pathname === link.href ? "#E8533A" : "rgba(255,255,255,0.7)" }}
                  >{link.label}</Link>
                )
              )}
              <Link href="/contacto" className="mt-3 text-white font-semibold px-6 py-3.5 text-center text-sm" style={{ background: "#E8533A" }}>Cotizar Proyecto</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
