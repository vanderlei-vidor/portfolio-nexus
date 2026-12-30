"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { englishTutorContent } from "../../content";
import styles from "./TechnicalArchitectureSection.module.css";

export function TechnicalArchitectureSection() {
  const { locale } = useLanguage();
  const content = englishTutorContent[locale].architecture;
  const [activeIndex, setActiveIndex] = useState(3);
  const activeStep = content.pipeline[activeIndex] ?? content.pipeline[0];

  return (
    <section className={styles.section} aria-labelledby="english-tutor-arch-title">
      <div className={styles.header}>
        <span className={styles.eyebrow}>{content.eyebrow}</span>

        <h2 id="english-tutor-arch-title" className={styles.title}>
          {content.titleLine1}
          <br />
          {content.titleLine2}
        </h2>

        <p className={styles.subtitle}>{content.subtitle}</p>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <span className={styles.endpoint}>
            <span className={styles.method}>POST</span>
            /chat
          </span>
          <span className={styles.hint}>{content.inspectHint}</span>
        </div>

        <ol className={styles.pipeline} aria-label={content.eyebrow}>
          {content.pipeline.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={step.id} className={styles.stepItem}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`${styles.stepButton} ${isActive ? styles.stepButtonActive : ""}`}
                >
                  <div className={styles.stepMeta}>
                    <span className={styles.stepIndex}>0{index + 1}</span>
                    <span className={styles.stepKind}>{step.kind}</span>
                  </div>
                  <span className={styles.stepName}>{step.label}</span>
                </button>

                {index < content.pipeline.length - 1 && (
                  <span className={styles.connector} aria-hidden="true">
                    <ArrowRight size={14} className={styles.connectorDesktop} />
                    <ArrowDown size={14} className={styles.connectorMobile} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className={styles.inspector} aria-live="polite">
          <div>
            <p className={styles.inspectorEyebrow}>
              0{activeIndex + 1} · {activeStep.module}
            </p>
            <h3 className={styles.inspectorTitle}>{activeStep.label}</h3>
            <p className={styles.inspectorDesc}>{activeStep.description}</p>
          </div>

          <div className={styles.boundaryBox}>
            <div className={styles.boundaryLabel}>
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{content.boundaryLabel}</span>
            </div>
            <p className={styles.boundaryText}>{activeStep.boundary}</p>
          </div>
        </div>

        <div className={styles.languagesRow}>
          <span className={styles.languagesLabel}>{content.languagesLabel}</span>
          <ul className={styles.languageList}>
            {content.languages.map((lang) => (
              <li key={lang} className={styles.languageTag}>
                {lang}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default TechnicalArchitectureSection;
