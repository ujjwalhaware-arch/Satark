import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getSettings, saveSettings } from '../services/storage';
import { Settings, Sun, Moon } from 'lucide-react';

export default function TopBar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'extraLarge'>('normal');

  useEffect(() => {
    const settings = getSettings();
    const current = settings.theme || 'light';
    const currentSize = settings.textSize || 'normal';
    setTheme(current);
    setTextSize(currentSize);
    document.documentElement.setAttribute('data-theme', current);
    document.documentElement.setAttribute('data-text-size', currentSize);
  }, []);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const settings = getSettings();
    saveSettings({ ...settings, theme: nextTheme });
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleCycleTextSize = () => {
    const order: ('normal' | 'large' | 'extraLarge')[] = ['normal', 'large', 'extraLarge'];
    const nextSize = order[(order.indexOf(textSize) + 1) % order.length];
    const settings = getSettings();
    saveSettings({ ...settings, textSize: nextSize });
    setTextSize(nextSize);
    document.documentElement.setAttribute('data-text-size', nextSize);
  };

  const textSizeLabel = textSize === 'normal' ? 'A+' : textSize === 'large' ? 'A++' : 'A';

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 150,
        background: 'var(--color-surface)',
        borderBottom: 'var(--border)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: '60px',
          padding: '8px 16px',
          gap: '12px',
        }}
      >
        {/* Left: App Title */}
        <button
          type="button"
          onClick={() => navigate('/app/home')}
          style={{
            background: 'none',
            border: 'none',
            padding: '4px 4px',
            minHeight: '44px',
            fontSize: 'var(--text-xl, 24px)',
            fontWeight: 800,
            color: 'var(--color-primary)',
            cursor: 'pointer',
            textAlign: 'left',
            flexShrink: 0,
          }}
          aria-label="Satark Home"
        >
          {t('appName', 'Satark')}
        </button>

        {/* Center: Desktop Primary Navigation (hidden on mobile) */}
        <nav className="desktop-nav" aria-label="Desktop Navigation" style={{ gap: '6px', alignItems: 'center' }}>
          {[
            { to: '/app/home', label: t('nav.home') },
            { to: '/app/practise', label: t('nav.practise') },
            { to: '/app/check', label: t('nav.check') },
            { to: '/app/learn', label: t('nav.learn') },
            { to: '/app/help', label: t('nav.help') },
          ].map((item) => {
            const active = isActive(item.to);
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => navigate(item.to)}
                style={{
                  minHeight: '44px',
                  padding: '6px 14px',
                  fontSize: '16px',
                  fontWeight: active ? 800 : 600,
                  background: active ? 'var(--color-primary)' : 'transparent',
                  color: active ? '#fff' : 'var(--color-text)',
                  border: active ? '2px solid var(--color-primary)' : '2px solid transparent',
                  borderRadius: 'var(--radius)',
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Single-row compact controls (A+, Theme, Settings) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={handleCycleTextSize}
            style={{
              minHeight: '44px',
              minWidth: '46px',
              padding: '6px 10px',
              fontSize: '16px',
              fontWeight: 800,
              background: textSize !== 'normal' ? 'var(--color-primary)' : 'var(--color-surface)',
              border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius)',
              color: textSize !== 'normal' ? '#fff' : 'var(--color-text)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label={`Change text size (current: ${textSize})`}
            title="Make text bigger"
          >
            {textSizeLabel}
          </button>

          <button
            type="button"
            onClick={handleToggleTheme}
            style={{
              minHeight: '44px',
              padding: '6px 10px',
              fontSize: '15px',
              fontWeight: 700,
              background: 'var(--color-surface)',
              border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius)',
              color: 'var(--color-text)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
            aria-label="Toggle light or dark theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            <span>{theme === 'light' ? t('theme.dark', 'Dark') : t('theme.light', 'Light')}</span>
          </button>

          <button
            id="top-settings"
            type="button"
            onClick={() => navigate('/app/settings')}
            style={{
              minHeight: '44px',
              minWidth: '44px',
              padding: '6px 10px',
              fontSize: '15px',
              fontWeight: isActive('/app/settings') ? 700 : 600,
              background: isActive('/app/settings') ? 'var(--color-primary)' : 'var(--color-surface)',
              color: isActive('/app/settings') ? '#fff' : 'var(--color-text)',
              border: '2px solid var(--color-border)',
              borderRadius: 'var(--radius)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
            aria-label={t('nav.settings', 'Settings')}
            title={t('nav.settings', 'Settings')}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
