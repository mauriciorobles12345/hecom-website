"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
  hasTerrain: string;
  budget: string;
}

const initialData: FormData = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  description: "",
  hasTerrain: "",
  budget: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialData);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // EmailJS integration — configure your service/template IDs in .env
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_id",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_id",
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          project_type: form.projectType,
          description: form.description,
          has_terrain: form.hasTerrain,
          budget: form.budget,
          to_email: "contacto@hecom.com.mx",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "public_key"
      );
      setStatus("success");
      setForm(initialData);
    } catch {
      // In production, log to monitoring service
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white p-10 rounded-sm border border-gray-100 flex flex-col items-center text-center gap-4">
        <CheckCircle2 size={56} className="text-accent" />
        <h3 className="font-avenir text-2xl font-bold text-primary">
          ¡Mensaje enviado!
        </h3>
        <p className="text-[#4A4A4A] max-w-sm">
          Hemos recibido tu solicitud. Un especialista de HECOM se pondrá en
          contacto contigo en las próximas horas.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-accent font-semibold hover:underline text-sm"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-sm border border-gray-100 space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-primary mb-2">
            Nombre completo *
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Tu nombre"
            className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-primary mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-primary mb-2">
            Teléfono *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+52 222 000 0000"
            className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-primary mb-2">
            Tipo de proyecto *
          </label>
          <select
            name="projectType"
            required
            value={form.projectType}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors bg-white"
          >
            <option value="">Selecciona una opción</option>
            <option value="Comercial">Comercial</option>
            <option value="Residencial">Residencial</option>
            <option value="Industrial">Industrial</option>
            <option value="Otro">Otro</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-primary mb-2">
          Descripción del proyecto
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          placeholder="Cuéntanos sobre tu proyecto: ubicación, dimensiones aproximadas, plazo deseado..."
          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-primary mb-3">
            ¿Tienes terreno?
          </label>
          <div className="flex gap-4">
            {["Sí", "No", "En búsqueda"].map((opt) => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="hasTerrain"
                  value={opt}
                  checked={form.hasTerrain === opt}
                  onChange={handleChange}
                  className="accent-accent"
                />
                <span className="text-sm text-primary">{opt}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-primary mb-2">
            Presupuesto aproximado
          </label>
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors bg-white"
          >
            <option value="">Selecciona un rango</option>
            <option value="Menos de $500K">Menos de $500,000 MXN</option>
            <option value="$500K - $2M">$500,000 – $2,000,000 MXN</option>
            <option value="$2M - $5M">$2,000,000 – $5,000,000 MXN</option>
            <option value="$5M - $15M">$5,000,000 – $15,000,000 MXN</option>
            <option value="Más de $15M">Más de $15,000,000 MXN</option>
            <option value="Por definir">Por definir</option>
          </select>
        </div>
      </div>

      {status === "error" && (
        <p className="text-red-500 text-sm">
          Hubo un problema al enviar. Por favor llámanos directamente al{" "}
          <a href="tel:+525554195746" className="underline">
            +52 55 5419 5746
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-primary text-white font-semibold py-4 rounded-sm hover:bg-accent hover:text-primary transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            <Send size={18} />
            Enviar solicitud
          </>
        )}
      </button>

      <p className="text-[#4A4A4A] text-xs text-center">
        Al enviar aceptas que nos comuniquemos contigo para dar seguimiento a tu solicitud.
      </p>
    </form>
  );
}
