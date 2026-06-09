import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import ContactForm from "@/components/shared/ContactForm";

export const metadata: Metadata = {
  title: "Contacto | Cotización Gratuita en Puebla",
  description:
    "Contáctanos para una cotización gratuita de tu proyecto de construcción en Puebla. Construcción comercial, residencial e industrial. Plaza Las Cumbres, Cholula.",
};

const WA_LINK =
  "https://wa.me/525554195746?text=Hola,%20me%20interesa%20conocer%20más%20sobre%20sus%20servicios%20de%20construcción";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary pt-36 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Estamos aquí para ayudarte
          </span>
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mt-3 mb-4">
            Hablemos de tu Proyecto
          </h1>
          <div className="w-16 h-1 bg-accent" />
          <p className="text-white/70 mt-6 max-w-2xl text-lg">
            La primera consulta es gratuita. Cuéntanos tu idea y nuestro equipo
            de especialistas te preparará una propuesta sin compromiso.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-4 md:px-8 bg-bg-alt">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info col */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-playfair text-2xl font-bold text-primary mb-6">
                Información de contacto
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-sm flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Oficina</p>
                    <p className="text-text-secondary text-sm">
                      Plaza Las Cumbres, Cholula, Puebla, México
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-sm flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Teléfono</p>
                    <a
                      href="tel:+525554195746"
                      className="text-text-secondary text-sm hover:text-accent transition-colors"
                    >
                      +52 55 5419 5746
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-sm flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Email</p>
                    <a
                      href="mailto:contacto@hecom.com.mx"
                      className="text-text-secondary text-sm hover:text-accent transition-colors"
                    >
                      contacto@hecom.com.mx
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-sm flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">Horario</p>
                    <p className="text-text-secondary text-sm">
                      Lunes – Viernes: 9:00 – 18:00
                      <br />
                      Sábado: 9:00 – 13:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-whatsapp/10 border border-whatsapp/20 rounded-sm p-5 hover:bg-whatsapp/20 transition-colors group"
            >
              <div className="w-12 h-12 bg-whatsapp rounded-full flex items-center justify-center shrink-0">
                <MessageCircle size={22} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-primary text-sm">
                  Escríbenos por WhatsApp
                </p>
                <p className="text-text-secondary text-xs">
                  Respuesta inmediata en horario de atención
                </p>
              </div>
            </a>

            {/* Map embed */}
            <div className="rounded-sm overflow-hidden h-64 border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.0!2d-98.308!3d19.058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzI4LjgiTiA5OMKwMTgnMjguOCJX!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación HECOM"
              />
            </div>
          </div>

          {/* Form col */}
          <div className="lg:col-span-3">
            <h2 className="font-playfair text-2xl font-bold text-primary mb-6">
              Solicitud de cotización
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
