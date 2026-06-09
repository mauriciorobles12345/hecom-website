"use client";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
const stats = [
  { value: 15,    suffix: "+", label: "Años de experiencia"   },
  { value: 200,   suffix: "+", label: "Proyectos completados" },
  { value: 50000, suffix: "+", label: "m² construidos"        },
  { value: 5,     suffix: "",  label: "Estados de México"     },
];
export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <section ref={ref} className="py-20 px-5 md:px-10" style={{ background: "#0D0D0D", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        {stats.map((s, i) => (
          <div key={i} className={`text-center group ${i > 0 ? "lg:pl-8" : ""}`}>
            <div className="text-5xl md:text-6xl font-bold" style={{ color: "#E8533A", fontFamily: "var(--font-avenir)" }}>
              {inView ? <CountUp start={0} end={s.value} duration={2.5} delay={i * 0.2} separator="," suffix={s.suffix} /> : `0${s.suffix}`}
            </div>
            <div className="w-6 h-px mx-auto mt-4 mb-2 transition-all duration-500 group-hover:w-12" style={{ background: "rgba(192,192,192,0.3)" }} />
            <p className="text-xs uppercase tracking-[0.2em]" style={{ color: "rgba(255,255,255,0.3)" }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
