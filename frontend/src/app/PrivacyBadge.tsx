import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const PrivacyBadge: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div
      className="badge badge-success"
      title="All calculations and storage happen locally on your computer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '0.3rem 0.65rem',
        fontSize: '0.74rem',
        fontWeight: 500,
        textTransform: 'none',
        letterSpacing: '0',
        borderRadius: 'var(--radius-md)',
      }}
    >
      <ShieldCheck size={13} strokeWidth={1.75} />
      <span>{t('header.privacy', 'On-device · Private')}</span>
    </div>
  );
};
