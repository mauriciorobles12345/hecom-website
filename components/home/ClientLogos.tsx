"use client";
const clients = ["WALMART","OXXO","ELEKTRA","LIVERPOOL","SANBORNS","SORIANA"];
export default function ClientLogos() {
  const doubled = [...clients, ...clients];
  return (
    <section style={{ background: "#171717", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }} className="py-10 overflow-hidden">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] mb-8" style={{ color: "rgba(255,255,255,0.18)" }}>Han confiado en nosotros</p>
      <div className="overflow-hidden">
        <div className="marquee-track">
          {doubled.map((c, i) => (
            <div key={i} className="mx-14 shrink-0 group cursor-default">
              <span className="text-xl font-bold tracking-widest select-none transition-colors duration-300"
                style={{ color: "rgba(255,255,255,0.12)", fontFamily: "var(--font-avenir)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.12)")}
              >{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
