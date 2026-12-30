"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { withBasePath } from "@/shared/lib/public-path";
import { Brain, Globe2, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { useTranslation } from "@/shared/i18n/useTranslation";
import { FutureVisionOrb } from "../../components/FutureVisionOrb/FutureVisionOrb";
import { englishTutorContent } from "../../content";
import styles from "./ProjectVisionSection.module.css";

const showcaseImage = withBasePath("/projects/english-tutor/textures/english-tutor-screen.webp");

function getPillarIcon(icon: "brain" | "zap" | "globe") {
  const props = { size: 28, strokeWidth: 1.6, "aria-hidden": true };

  if (icon === "brain") return <Brain {...props} />;
  if (icon === "zap") return <ShieldCheck {...props} />;

  return <Globe2 {...props} />;
}

export function ProjectVisionSection() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { locale } = useLanguage();
  const { t, localizeHref } = useTranslation();
  const router = useRouter();
  const content = englishTutorContent[locale].vision;

  const closePreview = useCallback(() => {
    setIsPreviewOpen(false);
  }, []);

  useEffect(() => {
    if (!isPreviewOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePreview();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closePreview, isPreviewOpen]);

  return (
    <section className={styles.section} aria-labelledby="english-tutor-vision-title">
      <div className={styles.header}>
        <span className={styles.eyebrow}>{content.eyebrow}</span>
        <h2 id="english-tutor-vision-title" className={styles.title}>
          {content.titleLine1}
          <br />
          {content.titleLine2}
        </h2>
        <p className={styles.subtitle}>{content.subtitle}</p>
      </div>

      <div className={styles.orbWrapper} aria-hidden="true">
        <FutureVisionOrb />
      </div>

      <div className={styles.pillars}>
        {content.pillars.map((pillar) => (
          <article key={pillar.title} className={styles.pillar}>
            <span className={styles.icon}>{getPillarIcon(pillar.icon)}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.desc}</p>
          </article>
        ))}
      </div>

      <div className={styles.finalQuote}>
        <p>{content.quoteLine1}</p>
        <span>{content.quoteLine2}</span>
      </div>

      <div className="mt-24 flex flex-col items-center gap-8 px-4">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => router.push(localizeHref("/contact"))}
            className="premium-button premium-button--primary px-10 py-4 text-sm font-bold"
          >
            <span>{t("contact.startProject")}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="premium-button premium-button--secondary px-8 py-4 text-sm font-medium"
          >
            {t("projects.watchShowcase")}
          </button>

          <button
            type="button"
            onClick={() => window.open("https://github.com/vanderlei-vidor", "_blank", "noopener,noreferrer")}
            className="px-6 py-4 font-mono text-sm text-zinc-400 transition-colors hover:text-white"
          >
            &lt;{t("projects.source")} /&gt;
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => router.push(localizeHref("/"))}
        className="mt-16 font-mono text-xs tracking-tight text-zinc-500 transition-colors hover:text-zinc-200"
      >
        [ {t("projects.backToHome")} ]
      </button>

      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl md:p-10"
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
          aria-label={content.modalLabel}
        >
          <div
            className="relative flex aspect-video w-full max-w-5xl flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-[0_0_80px_rgba(0,0,0,0.8)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute left-0 top-0 z-40 flex w-full items-center justify-between bg-linear-to-b from-black/80 via-black/40 to-transparent p-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-300">
                AI Polyglot Tutor // Preview
              </span>
              <button
                type="button"
                onClick={closePreview}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[10px] text-zinc-300 transition-colors hover:bg-white hover:text-black"
                aria-label={t("projects.closeDemo")}
              >
                EXIT (ESC)
              </button>
            </div>

            <div className="relative flex h-full w-full items-center justify-center">
              <Image
                src={showcaseImage}
                alt={content.previewTitle}
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black via-transparent to-black/20" />
            </div>

            <div className="absolute bottom-0 left-0 z-40 w-full bg-linear-to-t from-black via-black/90 to-transparent p-6 md:p-8">
              <div className="max-w-2xl text-left">
                <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                  {content.previewTitle}
                </h3>
                <p className="mt-2 text-xs font-light leading-relaxed text-zinc-300 md:text-sm">
                  {content.previewDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectVisionSection;
