import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

function renderMarkdown(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="font-avenir text-2xl font-bold text-primary mt-8 mb-4">
          {line.replace("### ", "")}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="font-avenir text-3xl font-bold text-primary mt-10 mb-5">
          {line.replace("## ", "")}
        </h2>
      );
    } else if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(
        <p key={i} className="font-semibold text-primary mt-4 mb-2">
          {line.replace(/\*\*/g, "")}
        </p>
      );
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].replace("- ", ""));
        i++;
      }
      elements.push(
        <ul key={i} className="list-disc list-inside space-y-2 my-4 text-[#4A4A4A]">
          {items.map((item, j) => (
            <li key={j}>{item.replace(/\*\*(.*?)\*\*/g, "$1")}</li>
          ))}
        </ul>
      );
      continue;
    } else if (line.trim() !== "") {
      const withBold = line.replace(
        /\*\*(.*?)\*\*/g,
        '<strong class="text-primary font-semibold">$1</strong>'
      );
      elements.push(
        <p
          key={i}
          className="text-[#4A4A4A] leading-relaxed mb-4"
          dangerouslySetInnerHTML={{ __html: withBold }}
        />
      );
    }
    i++;
  }

  return elements;
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const currentIndex = blogPosts.findIndex((p) => p.slug === params.slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/30" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 pt-36">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/70 hover:text-accent transition-colors text-sm mb-6"
          >
            <ArrowLeft size={14} /> Volver al blog
          </Link>
          <div className="mb-4">
            <span className="bg-accent text-primary text-xs font-bold px-3 py-1 rounded-sm">
              {post.category}
            </span>
          </div>
          <h1 className="font-avenir text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-6 text-white/60 text-sm">
            <span className="flex items-center gap-2">
              <User size={14} /> {post.author}
            </span>
            <span>{post.date}</span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {post.readTime} de lectura
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="prose-custom">{renderMarkdown(post.content)}</div>

          {/* CTA inline */}
          <div className="my-12 bg-accent/10 border border-accent/20 rounded-sm p-8 text-center">
            <h3 className="font-avenir text-2xl font-bold text-primary mb-3">
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-[#4A4A4A] mb-6">
              Nuestros especialistas te asesoran sin costo. Solicita una
              consulta gratuita.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-sm hover:bg-accent hover:text-primary transition-all duration-200"
            >
              Hablar con un especialista <ArrowRight size={16} />
            </Link>
          </div>

          {/* Navigation */}
          <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row gap-6 justify-between">
            {prevPost && (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="flex items-center gap-3 group text-left"
              >
                <ArrowLeft
                  size={18}
                  className="text-accent shrink-0 group-hover:-translate-x-1 transition-transform"
                />
                <div>
                  <p className="text-[#4A4A4A] text-xs mb-1">Artículo anterior</p>
                  <p className="font-semibold text-primary text-sm group-hover:text-accent transition-colors line-clamp-2">
                    {prevPost.title}
                  </p>
                </div>
              </Link>
            )}
            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="flex items-center gap-3 group text-right ml-auto"
              >
                <div>
                  <p className="text-[#4A4A4A] text-xs mb-1">Siguiente artículo</p>
                  <p className="font-semibold text-primary text-sm group-hover:text-accent transition-colors line-clamp-2">
                    {nextPost.title}
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  className="text-accent shrink-0 group-hover:translate-x-1 transition-transform"
                />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
