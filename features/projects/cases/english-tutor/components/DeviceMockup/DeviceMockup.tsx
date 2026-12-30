"use client";

import { ArrowUp, Mic } from "lucide-react";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { englishTutorContent } from "../../content";
import styles from "./DeviceMockup.module.css";

export function DeviceMockup() {
  const { locale } = useLanguage();
  const content = englishTutorContent[locale].mockup;

  return (
    <div className={styles.device} aria-label={content.appName}>
      <div className={styles.notch} aria-hidden="true" />

      <div className={styles.screen}>
        <header className={styles.header}>
          <span className={styles.appTitle}>{content.appName}</span>
          <span className={styles.xp}>{content.xp}</span>
        </header>

        <div className={styles.progressArea}>
          <div className={styles.progressTop}>
            <span>{content.league}</span>
            <span className={styles.langPills}>EN · ES · FR · DE · IT</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} />
          </div>
        </div>

        <div className={styles.statusStrip}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span className={styles.aiStatus}>{content.listening}</span>
          <div className={styles.voiceWave} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className={`${styles.chatArea} chat-area`}>
          <div className={styles.userBubble}>{content.userMessage1}</div>
          <div className={styles.aiBubble}>
            <span className={styles.aiBadge}>Teacher Brain → LLM</span>
            <p className={styles.aiText}>
              {content.aiMessage1} {content.aiMessage2}
            </p>
            <strong className={styles.aiSuggestion}>&ldquo;{content.aiSuggestion}&rdquo;</strong>
          </div>
          <div className={styles.userBubble}>{content.userMessage2}</div>
        </div>

        <div className={styles.inputBar}>
          <button type="button" className={styles.micButton} aria-label={content.micLabel}>
            <Mic size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>

          <div className={styles.inputField}>{content.input}</div>

          <button type="button" className={styles.sendButton} aria-label={content.sendLabel}>
            <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeviceMockup;
