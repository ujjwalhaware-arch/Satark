import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import tipsData from '../data/tips.json';
import ListenButton from './ListenButton';

interface Tip {
  id: number;
  en: string;
  hi: string;
  mr: string;
}

export default function TipBox() {
  const { t, i18n } = useTranslation();
  const tips: Tip[] = tipsData;
  const lang = (i18n.language.slice(0, 2) as 'en' | 'hi' | 'mr') || 'en';

  const [selectedTip, setSelectedTip] = useState<Tip | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  const getTipText = (tip: Tip): string => {
    return tip[lang] || tip.en;
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % tips.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + tips.length) % tips.length);
  };

  return (
    <section
      aria-label={t('tips.title', 'Safety tips')}
      style={{
        background: 'var(--color-surface)',
        border: 'var(--border)',
        borderRadius: 'var(--radius-lg, 16px)',
        padding: '16px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px',
        }}
      >
        <span
          style={{
            fontSize: 'var(--text-body)',
            fontWeight: 700,
            color: 'var(--color-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {t('tips.title', 'Safety tips')}
        </span>
        <span
          style={{
            fontSize: 'var(--text-sm, 14px)',
            color: 'var(--color-text-muted)',
            fontWeight: 500,
          }}
        >
          {t('tips.tapToRead', 'Tap to read full tip')}
        </span>
      </div>

      {/* Stepped tip card with Previous and Next buttons (never truncates mid-word) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            role="button"
            tabIndex={0}
            onClick={() => setSelectedTip(tips[currentIndex])}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedTip(tips[currentIndex]);
              }
            }}
            style={{
              padding: '14px',
              background: 'var(--color-bg)',
              borderRadius: 'var(--radius)',
              fontSize: 'var(--text-body)',
              cursor: 'pointer',
              lineHeight: 1.4,
              border: '1px solid var(--color-border)',
            }}
          >
            <strong>Tip {currentIndex + 1} of {tips.length}:</strong>{' '}
            {getTipText(tips[currentIndex])}
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              onClick={handlePrev}
              type="button"
              style={{
                flex: 1,
                minHeight: '56px',
                fontSize: 'var(--text-body)',
                fontWeight: 600,
                background: 'var(--color-surface)',
                border: 'var(--border)',
                borderRadius: 'var(--radius)',
                cursor: 'pointer',
              }}
            >
              {t('tips.previous', 'Previous tip')}
            </button>
            <button
              onClick={handleNext}
              type="button"
              style={{
                flex: 1,
                minHeight: '56px',
                fontSize: 'var(--text-body)',
                fontWeight: 600,
                background: 'var(--color-primary)',
                color: '#fff',
                border: 'none',
                borderRadius: 'var(--radius)',
                cursor: 'pointer',
              }}
            >
              {t('tips.next', 'Next tip')}
            </button>
          </div>
        </div>

      {/* Selected Tip Modal / Detail Card */}
      {selectedTip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tip-modal-title"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 300,
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedTip(null);
          }}
        >
          <div
            ref={modalRef}
            style={{
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg, 16px)',
              padding: '24px',
              maxWidth: '480px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              border: 'var(--border)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 id="tip-modal-title" style={{ fontSize: 'var(--text-xl)', margin: 0, color: 'var(--color-primary)' }}>
                {t('tips.title', 'Safety tips')}
              </h2>
              <ListenButton text={getTipText(selectedTip)} />
            </div>

            <p
              style={{
                fontSize: 'var(--text-lg)',
                lineHeight: 1.5,
                margin: 0,
                color: 'var(--color-text)',
              }}
            >
              {getTipText(selectedTip)}
            </p>

            <button
              type="button"
              onClick={() => setSelectedTip(null)}
              style={{
                minHeight: '56px',
                background: 'var(--color-primary)',
                color: '#fff',
                fontSize: 'var(--text-body)',
                fontWeight: 700,
                borderRadius: 'var(--radius)',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {t('tips.close', 'Close')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
