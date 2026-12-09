import { useTranslation } from 'react-i18next';
import { speak } from '../services/speech';
import { Volume2 } from 'lucide-react';

interface Props {
  text: string;
}

export default function ListenButton({ text }: Props) {
  const { t, i18n } = useTranslation();

  function handleListen() {
    speak(text, i18n.language as 'en' | 'hi' | 'mr');
  }

  return (
    <button
      type="button"
      onClick={handleListen}
      aria-label={t('listen')}
      style={{
        background: 'var(--color-surface)',
        color: 'var(--color-primary)',
        minHeight: '48px',
        minWidth: '48px',
        padding: '8px 16px',
        borderRadius: 'var(--radius)',
        fontSize: 'var(--text-body)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        fontWeight: 700,
        flexShrink: 0,
        border: '2px solid var(--color-primary)',
        cursor: 'pointer',
      }}
    >
      <Volume2 size={20} aria-hidden="true" /> {t('listen')}
    </button>
  );
}
