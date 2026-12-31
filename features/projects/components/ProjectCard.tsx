import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  desc: string;
  href: string;
  imageUrl: string;
  ctaLabel: string;
}

export default function ProjectCard({ title, desc, href, imageUrl, ctaLabel }: ProjectCardProps) {
  return (
    <Link href={href} aria-label={`${ctaLabel}: ${title}`} className="premium-card-link group block focus-visible:outline-none">
      <article className="premium-card rounded-2xl">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            quality={75}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover grayscale-0 transition-[filter,transform] duration-500 ease-[var(--nexus-ease-standard)] md:grayscale md:group-hover:grayscale-0 md:motion-safe:group-hover:scale-[1.025]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/15 to-transparent opacity-45 md:opacity-70" aria-hidden="true" />
        </div>

        <div className="relative z-10 p-6">
          <h3 className="text-2xl font-bold tracking-tight text-white">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{desc}</p>

          <div className="premium-link mt-6 flex items-center gap-2 text-zinc-300 md:text-zinc-400 md:group-hover:text-white">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">{ctaLabel}</span>
            <ArrowUpRight size={15} className="transition-transform duration-[var(--nexus-duration-standard)] ease-[var(--nexus-ease-standard)] md:motion-safe:group-hover:-translate-y-0.5 md:motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
          </div>
        </div>
      </article>
    </Link>
  );
}
