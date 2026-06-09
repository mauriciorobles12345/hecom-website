"use client";
import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

interface LlaveFormData {
  name: string; company: string; phone: string; email: string;
  buildType: string; otherBuildType: string; stage: string;
  state: string; startDate: string; description: string;
}

const initial: LlaveFormData = {
  name: "", company: "", phone: "", email: "",
  buildType: "", otherBuildType: "", stage: "",
  state: "", startDate: "", description: "",
};

const stages = [
  "Solo tengo la idea",
  "Ya tengo terreno pero sin planos",
  "Tengo planos pero incompletos",
  "Otro",
];

function LlaveForm() {
  const [form, setForm] = useState<LlaveFormData>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_id",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_id",
        {
          subject: "Nueva solicitud — HECOM Llave en Mano",
          from_name: form.name,
          company: form.company,
          from_email: form.email,
          phone: form.phone,
          build_type: form.buildType === "Otro" ? form.otherBuildType : form.buildType,
          stage: form.stage,
          state: form.state,
          start_date: form.startDate,
          description: form.description,
          to_email: "contacto@hecom.com.mx",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "public_key"
      );
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-12">
        <CheckCircle2 size={52} style={{ color: "#C9A84C" }} />
        <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-avenir)" }}>¡Idea recibida!</h3>
        <p className="text-sm max-w-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
          Un especialista de HECOM revisará tu información y te contactará en menos de 24 horas
          para una primera conversación. Sin costo ni compromiso.
        </p>
      </div>
    );
  }

  const inputStyle = { background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" };
  const labelClass = "block text-xs font-semibold mb-2";
  const labelStyle = { color: "rgba(255,255,255,0.5)" };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { label: "Nombre completo *", name: "name", type: "text", placeholder: "Tu nombre" },
          { label: "Empresa u organización", name: "company", type: "text", placeholder: "Opcional" },
          { label: "Teléfono *", name: "phone", type: "tel", placeholder: "+52 222 000 0000" },
          { label: "Email *", name: "email", type: "email", placeholder: "tu@email.com" },
        ].map(f => (
          <div key={f.name}>
            <label className={labelClass} style={labelStyle}>{f.label}</label>
            <input
              type={f.type} name={f.name} required={f.label.includes("*")}
              value={form[f.name as keyof LlaveFormData]}
              onChange={handleChange} placeholder={f.placeholder}
              className="w-full px-4 py-3 text-sm text-white focus:outline-none transition-colors"
              style={inputStyle}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = "#C9A84C"}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"}
            />
          </div>
        ))}
      </div>

      <div>
        <label className={labelClass} style={labelStyle}>¿Qué quieres construir? *</label>
        <select name="buildType" required value={form.buildType} onChange={handleChange}
          className="w-full px-4 py-3 text-sm text-white focus:outline-none" style={inputStyle}
        >
          <option value="">Selecciona</option>
          <option>Sucursal o local comercial</option>
          <option>Nave industrial o bodega</option>
          <option>Desarrollo de vivienda</option>
          <option>Vivienda residencial</option>
          <option>Oficinas</option>
          <option>Otro</option>
        </select>
        {form.buildType === "Otro" && (
          <input type="text" name="otherBuildType" value={form.otherBuildType} onChange={handleChange}
            placeholder="Especifica qué quieres construir"
            className="w-full px-4 py-3 mt-3 text-sm text-white focus:outline-none" style={inputStyle}
          />
        )}
      </div>

      <div>
        <label className={labelClass} style={labelStyle}>¿En qué etapa está tu proyecto? *</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stages.map(s => (
            <label key={s} className="flex items-center gap-3 px-4 py-3 text-sm cursor-pointer transition-colors"
              style={{ ...inputStyle, color: form.stage === s ? "#C9A84C" : "rgba(255,255,255,0.6)" }}
            >
              <input type="radio" name="stage" value={s} checked={form.stage === s} onChange={handleChange} required
                className="accent-[#C9A84C]"
              />
              {s}
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass} style={labelStyle}>¿En qué estado de la República se ubica o ubicaría el proyecto?</label>
          <input type="text" name="state" value={form.state} onChange={handleChange} placeholder="Ej. Puebla, CDMX, Querétaro..."
            className="w-full px-4 py-3 text-sm text-white focus:outline-none" style={inputStyle}
          />
        </div>
        <div>
          <label className={labelClass} style={labelStyle}>¿Cuándo te gustaría iniciar?</label>
          <select name="startDate" value={form.startDate} onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white focus:outline-none" style={inputStyle}
          >
            <option value="">Selecciona</option>
            <option>Lo antes posible</option>
            <option>En los próximos 3 meses</option>
            <option>En 3 a 6 meses</option>
            <option>Aún lo estoy evaluando</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} style={labelStyle}>Cuéntanos brevemente tu idea o proyecto</label>
        <textarea name="description" rows={5} value={form.description} onChange={handleChange}
          placeholder="No importa qué tan desarrollada esté la idea. Cuéntanos qué quieres lograr y nosotros te ayudamos a estructurarlo."
          className="w-full px-4 py-3 text-sm text-white focus:outline-none resize-none" style={inputStyle}
        />
      </div>

      {status === "error" && (
        <p className="text-sm" style={{ color: "#E8533A" }}>
          Error al enviar. Escríbenos directamente a contacto@hecom.com.mx
        </p>
      )}

      <button type="submit" disabled={status === "sending"}
        className="w-full font-semibold py-4 flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-70"
        style={{ background: "#C9A84C", color: "#0D0D0D", fontFamily: "var(--font-avenir)" }}
      >
        {status === "sending"
          ? <><Loader2 size={18} className="animate-spin" /> Enviando...</>
          : <><Send size={18} /> Enviar mi idea →</>
        }
      </button>
      <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
        Un especialista de HECOM te contactará en menos de 24 horas. Primera conversación sin costo ni compromiso.
      </p>
    </form>
  );
}

export default function LlaveCTA() {
  const scrollToForm = () => document.getElementById("llave-form")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="py-24 px-5 md:px-10" style={{ background: "#0D0D0D" }}>
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>
          El siguiente paso es una conversación
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-5" style={{ fontFamily: "var(--font-avenir)" }}>
          ¿Tienes una idea que quieres convertir en realidad?
        </h2>
        <p className="text-base md:text-lg max-w-2xl mx-auto mb-8" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-avenir)" }}>
          No necesitas tener planos, ni presupuesto, ni saber de construcción.
          Solo necesitas contarnos qué quieres lograr. Nosotros hacemos el resto.
        </p>
        <button onClick={scrollToForm}
          className="inline-flex items-center gap-3 font-semibold px-8 py-4 text-sm transition-all duration-300"
          style={{ background: "#C9A84C", color: "#0D0D0D", fontFamily: "var(--font-avenir)" }}
        >
          Iniciar conversación →
        </button>
        <p className="text-xs mt-5" style={{ color: "rgba(255,255,255,0.3)" }}>
          Sin compromiso. Sin tecnicismos. Solo una conversación honesta sobre tu proyecto.
        </p>
      </div>

      <div id="llave-form" className="max-w-3xl mx-auto pt-10" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: "var(--font-avenir)" }}>Cuéntanos tu idea</h3>
          <p className="text-sm mt-3" style={{ color: "rgba(255,255,255,0.4)" }}>
            Mientras menos desarrollada esté tu idea, más útil es esta conversación.
          </p>
        </div>
        <LlaveForm />
      </div>
    </section>
  );
}
