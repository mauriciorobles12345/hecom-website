# HECOM — Sitio Web Oficial

Sitio web corporativo de HECOM Constructora, construido con Next.js 14, TypeScript, Tailwind CSS y Framer Motion.

## Puesta en marcha

### Requisitos
- Node.js 18.17+ 
- npm / pnpm / yarn / bun

### Instalación

```bash
cd hecom-website
npm install
npm run dev
```

El sitio estará disponible en http://localhost:3000

### Variables de entorno

Copia `.env.example` a `.env.local` y rellena los valores de EmailJS:

```bash
cp .env.example .env.local
```

Luego edita `.env.local` con tus credenciales de [EmailJS](https://www.emailjs.com/).

---

## Estructura del proyecto

```
hecom-website/
├── app/                        # App Router de Next.js 14
│   ├── layout.tsx              # Layout raíz (Navbar, Footer, SchemaOrg)
│   ├── page.tsx                # Página de inicio (/)
│   ├── contacto/page.tsx       # /contacto
│   ├── nosotros/page.tsx       # /nosotros
│   ├── portafolio/page.tsx     # /portafolio (con filtros y modal)
│   ├── blog/
│   │   ├── page.tsx            # /blog — grid de artículos
│   │   └── [slug]/page.tsx     # /blog/:slug — artículo individual
│   └── servicios/
│       ├── comercial/page.tsx  # /servicios/comercial
│       ├── residencial/page.tsx
│       └── industrial/page.tsx
│
├── components/
│   ├── home/                   # Secciones de la página de inicio
│   │   ├── Hero.tsx
│   │   ├── ClientLogos.tsx     # Marquee con logos de clientes
│   │   ├── Stats.tsx           # Contadores animados
│   │   ├── Services.tsx        # Cards de 3 servicios
│   │   ├── WhyHECOM.tsx
│   │   ├── FeaturedPortfolio.tsx
│   │   ├── Process.tsx         # Timeline de 5 pasos
│   │   ├── Testimonials.tsx
│   │   └── QuickContact.tsx    # CTA dorado
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky, con dropdown y mobile menu
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx  # Botón flotante con pulse animation
│   └── shared/
│       ├── ContactForm.tsx     # Formulario con EmailJS
│       └── SchemaOrg.tsx       # JSON-LD para SEO
│
├── data/
│   ├── projects.ts             # 12 proyectos de portafolio
│   └── blog-posts.ts          # 6 artículos completos
│
└── lib/
    └── utils.ts                # cn() helper
```

## Paleta de colores

| Variable | Hex | Uso |
|---|---|---|
| `primary` | `#1A1A2E` | Fondo oscuro, textos principales |
| `accent` | `#C9A84C` | Dorado — CTAs, highlights |
| `secondary` | `#F5F5F0` | Fondos claros |
| `bg-alt` | `#F8F7F4` | Fondo alternado de secciones |

## SEO implementado

- Meta titles y descriptions únicos por página
- Open Graph tags en todas las páginas
- Schema.org `LocalBusiness` + `GeneralContractor`
- `sitemap.xml` automático (Next.js)
- `robots.txt` automático
- Alt text en todas las imágenes
- Estructura de headings correcta (H1 único por página)

## EmailJS — Configuración del formulario

1. Regístrate en [emailjs.com](https://www.emailjs.com/) (gratis hasta 200 emails/mes)
2. Crea un servicio con tu cuenta de correo
3. Crea una plantilla con estas variables:
   - `{{from_name}}` — Nombre del prospecto
   - `{{from_email}}` — Email del prospecto
   - `{{phone}}` — Teléfono
   - `{{project_type}}` — Tipo de proyecto
   - `{{description}}` — Descripción
   - `{{has_terrain}}` — ¿Tiene terreno?
   - `{{budget}}` — Presupuesto
4. Copia el Service ID, Template ID y Public Key a `.env.local`

## Deploy

El sitio está listo para desplegarse en:
- **Vercel** (recomendado): `vercel deploy`
- **Netlify**: `npm run build && netlify deploy --prod --dir=.next`

Para Vercel, agrega las variables de entorno en el dashboard de Vercel.

## Imágenes reales

Las imágenes actuales son placeholders de Unsplash. Para reemplazarlas:

1. Sube las fotos reales a `/public/images/`
2. Actualiza las URLs en `data/projects.ts` y en cada componente
3. Los componentes usan `next/image` con optimización automática

---

**Contacto HECOM:** contacto@hecom.com.mx | +52 55 5419 5746
