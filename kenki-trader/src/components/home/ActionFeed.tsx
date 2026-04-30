"use client";

import { ArrowRight, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const ARTICLES = [
  {
    id: 1,
    title: "How to Inspect a Used Excavator Before Global Import",
    excerpt: "Crucial technical parameters to check in Japanese inspection sheets to ensure project reliability.",
    date: "April 22, 2024",
    readTime: "6 min read",
    category: "Technical Guide",
    image: "https://images.unsplash.com/photo-1579482813580-c13f1e94119d?auto=format&fit=crop&q=80&w=600",
    slug: "how-to-inspect-excavator",
  },
  {
    id: 2,
    title: "Market Update: High Demand for Tier-4 Final Machinery",
    excerpt: "Why Southeast Asian and Middle Eastern contractors are pivoting to newer emission standard units.",
    date: "April 18, 2024",
    readTime: "4 min read",
    category: "Market News",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=600",
    slug: "market-update-tier-4",
  },
  {
    id: 3,
    title: "Recent Deliveries: Sourcing 12 Units for Lagos Infrastructure",
    excerpt: "A case study on how we coordinated the procurement of multiple brands for a single project.",
    date: "April 10, 2024",
    readTime: "5 min read",
    category: "Project Update",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
    slug: "recent-deliveries-lagos",
  },
];

export function ActionFeed() {
  return (
    <section className="section-padding bg-slate-50" aria-labelledby="news-heading">
      <div className="container-padded">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl text-left">
            <h2 id="news-heading" className="text-display-sm font-extrabold text-navy-950 md:text-display-md">
              Kenki <span className="text-gradient-gold">Trader in Action</span>
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Stay updated with the latest delivery reports, technical insights, and international machinery export news.
            </p>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition-colors hover:text-gold-600"
          >
            All News & Articles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article) => (
            <article key={article.id} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1">
              <Link href={`/blog/${article.slug}`} className="relative h-56 w-full overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="rounded-md bg-navy-950/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>
              </Link>
              
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-4 text-xs text-navy-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </div>
                </div>
                
                <h3 className="mb-3 text-lg font-bold leading-tight text-navy-950 transition-colors group-hover:text-gold-600">
                  <Link href={`/blog/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>
                
                <p className="mb-6 text-sm leading-relaxed text-navy-500 line-clamp-2">
                  {article.excerpt}
                </p>
                
                <div className="mt-auto pt-4 border-t border-navy-50">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-navy-950 transition-colors hover:text-gold-600"
                  >
                    Read Full Story
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
