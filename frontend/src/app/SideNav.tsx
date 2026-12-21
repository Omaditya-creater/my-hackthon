import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home,
  Calculator,
  HelpCircle,
  Activity,
  Layers,
  Volume2,
  Clock,
  Settings,
  Grid,
  FileText,
  LogIn,
  LogOut,
  Shield,
  Globe2,
  Compass,
  X,
  User,
  Download,
  CalendarCheck,
} from 'lucide-react';

import { useLanguage } from '../i18n/LanguageContext';
import { getCurrentAuthUser, logoutAuthUser, type AuthSessionUser } from '../services/userService';
import { AppDownloadModal } from '../components/ui/AppDownloadModal';

interface SideNavProps {
  onItemClick?: () => void;
  onClose?: () => void;
  onOpenDownload?: () => void;
}

export const SideNav: React.FC<SideNavProps> = ({ onItemClick, onClose, onOpenDownload }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [currentUser, setCurrentUser] = useState<AuthSessionUser | null>(() => getCurrentAuthUser());
  const [isDownloadOpen, setIsDownloadOpen] = useState<boolean>(false);

  useEffect(() => {
    const syncUser = () => setCurrentUser(getCurrentAuthUser());
    window.addEventListener('neurobridge_auth_changed', syncUser);
    return () => window.removeEventListener('neurobridge_auth_changed', syncUser);
  }, []);

  const navItems = [
    { to: '/', label: t('nav.home', 'Home'), icon: Home },
    { to: '/news', label: t('nav.news', 'Current Affairs & News'), icon: Globe2, badge: 'Live' },
    { to: '/solve', label: t('nav.solve', 'Solve Math'), icon: Calculator },
    { to: '/ask', label: t('nav.ask', 'Ask a Question'), icon: HelpCircle },
    { to: '/scan', label: t('nav.scan', 'PDF Scanner'), icon: FileText },
    { to: '/graph', label: t('nav.graph', 'Graph & Sound'), icon: Activity },
    { to: '/india-map', label: t('nav.indiaMap', 'Map of India (भारत)'), icon: Compass },
    { to: '/planner', label: t('nav.planner', 'Study Planner'), icon: CalendarCheck, badge: 'New' },
    { to: '/flashcards', label: t('nav.flashcards', 'Flashcards'), icon: Layers },
    { to: '/voice-learning', label: t('nav.voice', 'Voice Learning'), icon: Volume2 },
    { to: '/history', label: t('nav.history', 'My History'), icon: Clock },
    { to: '/profile', label: t('nav.profile', 'My Profile'), icon: User },
    { to: '/settings', label: t('nav.settings', 'Accessibility Settings'), icon: Settings },
    ...(currentUser
      ? [{ to: '/login', label: `Switch / Sign Out (@${currentUser.username})`, icon: LogOut }]
      : [{ to: '/login', label: t('nav.login', 'Login / Account'), icon: LogIn }]),
  ];

  return (
    <nav
      role="navigation"
      aria-label="Main Navigation"
      data-lenis-prevent
      style={{
        width: '100%',
        height: '100%',
        background: 'var(--bg-surface)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1rem 0.75rem',
        overflowY: 'auto',
      }}
    >
      {/* Drawer Header with Title and Accessible Close Button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.25rem 0.5rem 0.75rem 0.5rem',
          marginBottom: '0.75rem',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              color: '#ffffff',
              fontSize: '0.9rem',
            }}
          >
            N
          </div>
          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
            {t('nav.title', 'Menu Options')}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose || onItemClick}
          className="btn btn-ghost"
          aria-label={t('nav.close', 'Close menu')}
          title="Close menu (Esc)"
          style={{
            padding: '6px',
            minWidth: '38px',
            minHeight: '38px',
            borderRadius: 'var(--radius-md)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-secondary)',
          }}
        >
          <X size={20} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onItemClick}
              className={({ isActive }) => (isActive ? 'active-nav-link' : 'nav-link')}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.625rem 0.875rem',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: isActive ? 'var(--bg-elevated)' : 'transparent',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.9rem',
                border: isActive ? '1px solid var(--border-medium)' : '1px solid transparent',
                textDecoration: 'none',
                transition: 'background-color 150ms ease, color 150ms ease, border-color 150ms ease',
              })}
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    strokeWidth={1.75}
                    color={isActive ? 'var(--accent-primary)' : 'currentColor'}
                  />
                  <span>{item.label}</span>
                  {(item as any).badge && (
                    <span
                      style={{
                        marginLeft: 'auto',
                        fontSize: '0.7rem',
                        fontWeight: 500,
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {(item as any).badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}

        {/* Download & Install App Button */}
        <button
          type="button"
          id="sidenav-download-app-btn"
          onClick={() => {
            if (onOpenDownload) {
              onOpenDownload();
            } else {
              setIsDownloadOpen(true);
            }
            if (onClose) onClose();
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.625rem 0.875rem',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            fontWeight: 500,
            fontSize: '0.88rem',
            cursor: 'pointer',
            margin: '0.5rem 0',
            width: '100%',
            textAlign: 'left',
            transition: 'background-color 150ms ease, border-color 150ms ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Download size={18} strokeWidth={1.75} color="var(--accent-primary)" />
            <span>Install Offline App</span>
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            Offline
          </span>
        </button>

        {/* Deferred feature: Braille Tools (disabled with Coming later per FR-SHELL3) */}
        <div
          title="Braille display hardware output planned for later phase"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-muted)',
            fontSize: '0.925rem',
            marginTop: '0.5rem',
            border: '1px dashed var(--border-subtle)',
            cursor: 'not-allowed',
            opacity: 0.6,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Grid size={20} />
            <span>{t('nav.braille', 'Braille Tools')}</span>
          </div>
          <span style={{ fontSize: '0.7rem', padding: '2px 6px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
            {t('nav.later', 'Later')}
          </span>
        </div>

        {currentUser && (
          <button
            type="button"
            id="sidenav-signout-btn"
            onClick={() => {
              logoutAuthUser();
              if (onClose) onClose();
              if (onItemClick) onItemClick();
              navigate('/login');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              color: '#f87171',
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              marginTop: '0.5rem',
              width: '100%',
              textAlign: 'left',
              transition: 'all 0.15s ease',
            }}
          >
            <LogOut size={20} color="#f87171" />
            <span>Sign Out (@{currentUser.username})</span>
          </button>
        )}
      </div>

      <div
        style={{
          padding: '1rem',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          textAlign: 'center',
        }}
      >
        <div>Team Neurobridge · NEXTECH 2.0</div>
        <div style={{ marginTop: '2px', color: 'var(--accent-primary)' }}>{t('nav.tagline', 'Make It Accessible.')}</div>
      </div>

      <AppDownloadModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />
    </nav>
  );
};
