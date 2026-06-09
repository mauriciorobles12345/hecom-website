import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";

const BASE_URL = "https://hecom.com.mx";

export default function sitemap(): MetadataRoute.Sitemap {
  const static_pages = [
    { url: BASE_URL, priority: 1.0, changeFrequency: "weekly" as const },
    {
      url: `${BASE_URL}/servicios/comercial`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/servicios/residencial`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/servicios/industrial`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/ejecucion`,
      priority: 0.95,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/portafolio`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/nosotros`,
      priority: 0.7,
      changeFrequency: "yearly" as const,
    },
    {
      url: `${BASE_URL}/blog`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${BASE_URL}/contacto`,
      priority: 0.9,
      changeFrequency: "yearly" as const,
    },
  ];

  const blog_pages = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }));

  return [...static_pages, ...blog_pages];
}
