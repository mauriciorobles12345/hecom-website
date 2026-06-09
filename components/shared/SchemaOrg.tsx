export default function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "GeneralContractor"],
        "@id": "https://hecom.com.mx/#business",
        name: "HECOM",
        url: "https://hecom.com.mx",
        logo: "https://hecom.com.mx/logo.png",
        description:
          "Constructora en Puebla con más de 15 años de experiencia. Especialistas en construcción comercial, residencial e industrial.",
        foundingDate: "2009",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Plaza Las Cumbres",
          addressLocality: "Cholula",
          addressRegion: "Puebla",
          addressCountry: "MX",
        },
        telephone: "+52-55-5419-5746",
        email: "contacto@hecom.com.mx",
        priceRange: "$$",
        areaServed: [
          "Puebla", "Tlaxcala", "Hidalgo", "Estado de México", "Veracruz",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de Construcción",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Construcción Comercial",
                description:
                  "Tiendas, restaurantes, oficinas y centros comerciales en Puebla",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Vivienda Residencial",
                description: "Casas y desarrollos habitacionales en Puebla",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Naves Industriales",
                description:
                  "Construcción industrial y naves en Puebla y México",
              },
            },
          ],
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
