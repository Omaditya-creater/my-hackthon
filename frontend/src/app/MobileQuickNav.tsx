import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Calculator, HelpCircle, CalendarCheck, Menu } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface MobileQuickNavProps {
  onOpenMenu: () => void;
}

export const MobileQuickNav: React.FC<MobileQuickNavProps> = ({ onOpenMenu }) => {
  const { t } = useLanguage();

  const items = [
    { to: '/', label: t('nav.home', 'Home'), icon: Home, end: true },
    { to: '/solve', label: t('nav.solve_short', 'Solve'), icon: Calculator, end: false },
    { to: '/ask', label: t('nav.ask_short', 'Ask'), icon: HelpCircle, end: false },
    { to: '/planner', label: t('nav.planner_short', 'Planner'), icon: CalendarCheck, end: false },
  ];

  return (
    <nav className="mobile-quick-nav" aria-label="Quick Navigation">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `mobile-quick-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} strokeWidth={1.75} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}

      <button
        type="button"
        onClick={onOpenMenu}
        className="mobile-quick-nav-item"
        aria-label={t('nav.more', 'Open full menu')}
      >
        <Menu size={18} strokeWidth={1.75} />
        <span>{t('nav.more_short', 'Menu')}</span>
      </button>
    </nav>
  );
};
