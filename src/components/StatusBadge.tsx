import React from 'react';
import { ProjectStatus } from '../types/project';
import { useLanguage } from '../i18n/LanguageContext';
import { translations } from '../i18n/translations';

interface StatusBadgeProps {
  status: ProjectStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { language } = useLanguage();
  const t = translations[language].showcase.status;

  const config = {
    stable: {
      label: t.stable,
      classes: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      dot: 'bg-emerald-400 animate-pulse',
    },
    experimental: {
      label: t.experimental,
      classes: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      dot: 'bg-amber-400',
    },
    development: {
      label: t.development,
      classes: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      dot: 'bg-sky-400',
    },
  }[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.classes}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
};
