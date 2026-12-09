import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { getProfile, getCaregiver } from '../services/storage';
import { speak } from '../services/speech';
import ListenButton from '../components/ListenButton';
import ProgressBar from '../components/ProgressBar';
import TipBox from '../components/TipBox';
import NewsSection from '../components/NewsSection';
import { Search, Target, BookOpen, PhoneCall, Volume2 } from 'lucide-react';

export default function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const profile = getProfile();
  const caregiver = getCaregiver();
  const greeting = t('greeting', { name: profile?.name ?? 'Friend' });

  const tiles = [
    {
      label: t('home.checkMessage'),
      to: '/app/check',
      accent: 'var(--color-primary)',
      tint: 'rgba(30, 58, 138, 0.08)',
      icon: <Search size={22} color="var(--color-primary)" aria-hidden="true" />,
      id: 'home-card-check',
    },
    {
      label: t('home.practise'),
      to: '/app/practise',
      accent: 'var(--color-secondary)',
      tint: 'rgba(15, 118, 110, 0.08)',
      icon: <Target size={22} color="var(--color-secondary)" aria-hidden="true" />,
      id: 'home-card-practice',
    },
    {
      label: t('home.askLearn'),
      to: '/app/learn',
      accent: 'var(--color-accent)',
      tint: 'rgba(180, 83, 9, 0.08)',
      icon: <BookOpen size={22} color="var(--color-accent)" aria-hidden="true" />,
      id: 'home-card-learn',
    },
    {
      label: t('home.help'),
      to: '/app/help',
      accent: 'var(--color-danger)',
      tint: 'rgba(185, 28, 28, 0.08)',
      icon: <PhoneCall size={22} color="var(--color-danger)" aria-hidden="true" />,
      id: 'home-card-help',
    },
  ];

  return (
    <div style={{ padding: '16px 0 24px 0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* 1. Greeting */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <h1 style={{ fontSize: 'var(--text-2xl)', margin: 0 }}>{greeting}</h1>
        <ListenButton text={greeting} />
      </div>

      {/* 2. Four Main Action Cards (Above the fold on mobile, 2x2 grid on desktop) */}
      <div className="home-actions-grid">
        {tiles.map((tile) => (
          <div
            key={tile.to}
            id={tile.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--color-surface)',
              border: 'var(--border)',
              borderLeft: `6px solid ${tile.accent}`,
              borderRadius: 'var(--radius-lg, 16px)',
              padding: '8px 10px 8px 14px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
            }}
          >
            <button
              type="button"
              onClick={() => navigate(tile.to)}
              style={{
                flex: 1,
                background: 'transparent',
                color: 'var(--color-text)',
                minHeight: '56px',
                padding: '6px 4px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
                border: 'none',
                cursor: 'pointer',
                fontSize: 'var(--text-lg)',
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: tile.tint,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {tile.icon}
              </span>
              <span style={{ lineHeight: 1.3 }}>{tile.label}</span>
            </button>

            <button
              type="button"
              onClick={() => speak(tile.label, i18n.language as 'en' | 'hi' | 'mr')}
              aria-label={`${t('listen')}: ${tile.label}`}
              title={t('listen')}
              style={{
                minWidth: '48px',
                minHeight: '48px',
                padding: '8px',
                borderRadius: 'var(--radius)',
                background: 'var(--color-bg)',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-border)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                cursor: 'pointer',
              }}
            >
              <Volume2 size={20} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      {/* 3. Safety Tips */}
      <TipBox />

      {/* 4. Family Protection (Caregiver) Quick Access Card */}
      <section
        style={{
          background: 'var(--color-surface)',
          border: 'var(--border)',
          borderRadius: 'var(--radius-lg, 16px)',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
        }}
      >
        <div>
          <div style={{ fontSize: 'var(--text-body)', fontWeight: 700, color: 'var(--color-text)' }}>
            {t('home.familyCardTitle', 'Family Protection')}
          </div>
          <div style={{ fontSize: 'var(--text-sm, 14px)', color: 'var(--color-text-muted)', marginTop: '2px' }}>
            {caregiver && caregiver.approved
              ? t('home.familyConnected', 'Caregiver linked: {{name}}', { name: caregiver.name })
              : t('home.familyCardDesc', 'Link a trusted family member or helper')}
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('/app/caregiver')}
          style={{
            minHeight: '48px',
            padding: '8px 16px',
            background: 'var(--color-secondary)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--radius)',
            fontSize: 'var(--text-body)',
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {caregiver && caregiver.approved
            ? t('home.manageCaregiver', 'Manage')
            : t('home.addCaregiver', 'Connect')}
        </button>
      </section>

      {/* 5. Learning Progress Section */}
      <ProgressBar />

      {/* 6. Cyber Fraud News Section */}
      <NewsSection />
    </div>
  );
}
