"use client";
import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

interface FormData {
  name: string; company: string; phone: string; email: string;
  projectType: string; hasExecutive: string; surface: string;
  state: string; startDate: string; description: string;
}

const initial: FormData = {
  name: "", company: "", phone: "", email: "",
  projectType: "", hasExecutive: "", surface: "",
  state: "", startDate: "", description: "",
};

function EjecucionForm() {
  const [form, setForm] = useState<FormData>(initial);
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
          subject: "Nueva solicitud — HECOM Ejecución",
          from_name: form.name,
          company: form.company,
          from_email: form.email,
          phone: form.phone,
          project_type: form.projectType,
          has_executive: form.hasExecutive,
          surface: form.surface,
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
        <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-avenir)" }}>¡Solicitud recibida!</h3>
        <p className="text-sm max-w-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
          Recibimos tu solicitud. Un especialista de HECOM revisará tu información y te contactará
          en menos de 24 horas para una primera conversación. Sin compromiso.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { label: "Nombre completo *", name: "name", type: "text", placeholder: "Tu nombre" },
          { label: "Empresa *",         name: "company", type: "text", placeholder: "Tu empresa" },
          { label: "Teléfono *",        name: "phone", type: "tel", placeholder: "+52 222 000 0000" },
          { label: "Email *",           name: "email", type: "email", placeholder: "tu@empresa.com" },
        ].map(f => (
          <div key={f.name}>
            <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{f.label}</label>
            <input
              type={f.type} name={f.name} required value={form[f.name as keyof FormData]}
              onChange={handleChange} placeholder={f.placeholder}
              className="w-full px-4 py-3 text-sm text-white focus:outline-none transition-colors"
              style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = "#C9A84C"}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>Tipo de proyecto *</label>
          <select name="projectType" required value={form.projectType} onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white focus:outline-none"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <option value="">Selecciona</option>
            <option>Comercial</option>
            <option>Industrial</option>
            <option>Residencial</option>
            <option>Otro</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>¿Tienes proyecto ejecutivo?</label>
          <select name="hasExecutive" value={form.hasExecutive} onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white focus:outline-none"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <option value="">Selecciona</option>
            <option>Sí, completo</option>
            <option>Sí, pero incompleto</option>
            <option>En proceso</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>Superficie aproximada</label>
          <select name="surface" value={form.surface} onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white focus:outline-none"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <option value="">Selecciona</option>
            <option>Menos de 500 m²</option>
            <option>500–2,000 m²</option>
            <option>2,000–10,000 m²</option>
            <option>Más de 10,000 m²</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>¿Cuándo necesitas iniciar?</label>
          <select name="startDate" value={form.startDate} onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white focus:outline-none"
            style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <option value="">Selecciona</option>
            <option>En menos de 3 meses</option>
            <option>En 3–6 meses</option>
            <option>En 6–12 meses</option>
            <option>Aún lo estoy evaluando</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>Estado donde se ubica el proyecto</label>
        <input type="text" name="state" value={form.state} onChange={handleChange} placeholder="Ej. Puebla, CDMX, Querétaro..."
          className="w-full px-4 py-3 text-sm text-white focus:outline-none"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>Descripción del proyecto</label>
        <textarea name="description" rows={5} value={form.description} onChange={handleChange}
          placeholder="Cuéntanos de qué se trata tu proyecto: ¿qué se construirá, cuál es el contexto, y cuál es tu principal preocupación o prioridad?"
          className="w-full px-4 py-3 text-sm text-white focus:outline-none resize-none"
          style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}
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
          : <><Send size={18} /> Solicitar análisis inicial →</>
        }
      </button>
      <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
        Un especialista de HECOM revisará tu información y te contactará en menos de 24 horas. Sin compromiso.
      </p>
    </form>
  );
}

export default function EjecucionCTA() {
  return (
    <>
      {/* Gold CTA banner */}
      <section className="py-20 px-5 md:px-10" style={{ background: "#C9A84C" }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#0D0D0D", fontFamily: "var(--font-avenir)" }}>
            ¿Tu proyecto ya está definido?
          </h2>
          <p className="text-lg mb-2" style={{ color: "rgba(13,13,13,0.7)", fontFamily: "var(--font-avenir)" }}>
            La parte más difícil ya la hiciste. Ahora necesitas a alguien que pueda ejecutarlo correctamente. Sin sorpresas. Sin excusas.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section id="ejecucion-form" className="py-20 px-5 md:px-10" style={{ background: "#0D0D0D" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white" style={{ fontFamily: "var(--font-avenir)" }}>Solicitar análisis inicial gratuito</h3>
            <p className="text-sm mt-3" style={{ color: "rgba(255,255,255,0.4)" }}>
              Primera conversación sin compromiso. Te decimos con honestidad si podemos ayudarte.
            </p>
          </div>
          <EjecucionForm />
        </div>
      </section>
    </>
  );
}
