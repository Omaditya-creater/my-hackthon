import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Calculator,
  ArrowRight,
  Clock,
  Calendar,
  User,
  LogOut,
  HelpCircle,
  FileText,
  Sun,
  Moon,
  Sunrise,
  Sunset,
} from 'lucide-react';

import { useLanguage } from '../../i18n/LanguageContext';
import { getCurrentAuthUser, logoutAuthUser, type AuthSessionUser } from '../../services/userService';
import { WelcomeTunePlayer } from './WelcomeTunePlayer';

export const WelcomeBanner: React.FC = () => {
  const navigate = useNavigate();
  const { t, activeLocale } = useLanguage();

  // Current time state updating every second
  const [currentTime, setCurrentTime] = useState<Date>(() => new Date());
  const [currentUser, setCurrentUser] = useState<AuthSessionUser | null>(() => getCurrentAuthUser());

  useEffect(() => {
    // Tick clock every 1 second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Listen for auth changes
    const handleAuthChange = (e: any) => {
      if (e.detail) {
        setCurrentUser(e.detail);
      } else {
        setCurrentUser(getCurrentAuthUser());
      }
    };

    window.addEventListener('neurobridge_auth_changed', handleAuthChange as EventListener);
    window.addEventListener('storage', () => {
      setCurrentUser(getCurrentAuthUser());
    });

    return () => {
      clearInterval(timer);
      window.removeEventListener('neurobridge_auth_changed', handleAuthChange as EventListener);
    };
  }, []);

  // Compute greeting and period with dynamic localization
  const getGreetingData = (date: Date) => {
    const hours = date.getHours();
    if (hours >= 5 && hours < 12) {
      return {
        greeting: t('home.greeting_morning', 'Good morning'),
        icon: Sunrise,
        iconColor: '#f59e0b',
        periodLabel: t('home.period_morning', 'Morning Session'),
        tagline: t('home.tagline_morning', 'Start your morning with focus and clarity.'),
        gradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.28) 0%, rgba(2, 132, 199, 0.28) 50%, rgba(168, 85, 247, 0.2) 100%)',
      };
    } else if (hours >= 12 && hours < 17) {
      return {
        greeting: t('home.greeting_afternoon', 'Good afternoon'),
        icon: Sun,
        iconColor: '#fbbf24',
        periodLabel: t('home.period_afternoon', 'Afternoon Session'),
        tagline: t('home.tagline_afternoon', 'Keep up the great momentum and power through your study goals!'),
        gradient: 'linear-gradient(135deg, rgba(2, 132, 199, 0.32) 0%, rgba(56, 189, 248, 0.28) 50%, rgba(14, 165, 233, 0.2) 100%)',
      };
    } else if (hours >= 17 && hours < 21) {
      return {
        greeting: t('home.greeting_evening', 'Good evening'),
        icon: Sunset,
        iconColor: '#f97316',
        periodLabel: t('home.period_evening', 'Evening Review'),
        tagline: t('home.tagline_evening', 'Great time to review your concepts and complete practice flashcards.'),
        gradient: 'linear-gradient(135deg, rgba(249, 115, 22, 0.28) 0%, rgba(139, 92, 246, 0.28) 50%, rgba(56, 189, 248, 0.22) 100%)',
      };
    } else {
      return {
        greeting: t('home.greeting_night', 'Good night'),
        icon: Moon,
        iconColor: '#a78bfa',
        periodLabel: t('home.period_night', 'Night Session'),
        tagline: t('home.tagline_night', 'Late night learning? Stay curious and remember to rest well.'),
        gradient: 'linear-gradient(135deg, rgba(99, 102, 241, 0.32) 0%, rgba(168, 85, 247, 0.26) 50%, rgba(30, 41, 59, 0.5) 100%)',
      };
    }
  };

  const greetingInfo = getGreetingData(currentTime);
  const GreetingIcon = greetingInfo.icon;

  const timeString = currentTime.toLocaleTimeString(activeLocale || 'en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const dateString = currentTime.toLocaleDateString(activeLocale || 'en-IN', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleLogout = () => {
    logoutAuthUser();
    setCurrentUser(null);
  };

  const displayName = currentUser ? (currentUser.name || currentUser.username) : null;

  return (
    <div
      className="card"
      style={{
        background: 'var(--bg-glass-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: 'clamp(1.25rem, 3vw, 2rem)',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: '1.5rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '1.5rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Left Column: Context, Headline, and Actions */}
        <div style={{ maxWidth: '720px', flex: '1 1 280px', minWidth: 0 }}>
          {/* Top Meta Row: Period & Session */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.25rem 0.625rem',
                fontSize: '0.78rem',
                fontWeight: 500,
                color: 'var(--text-secondary)',
              }}
            >
              <GreetingIcon size={14} color={greetingInfo.iconColor} />
              <span>{greetingInfo.periodLabel}</span>
            </div>

            {currentUser && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.25rem 0.625rem',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <span>@{currentUser.username}</span>
                <span>·</span>
                <span>{currentUser.role}</span>
              </div>
            )}
          </div>

          {/* Main Workspace Headline */}
          <h1
            style={{
              fontSize: 'clamp(1.65rem, 2.5vw, 2.15rem)',
              fontWeight: 600,
              lineHeight: 1.2,
              marginBottom: '0.5rem',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
            }}
          >
            {displayName ? (
              <>
                {t('home.workspace_for', 'Study Workspace')} · {displayName}
              </>
            ) : (
              <>Neurobridge Study Workspace</>
            )}
          </h1>

          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '1.5rem',
            }}
          >
            {greetingInfo.tagline}{' '}
            {t(
              'home.welcome_desc',
              'Solve mathematics with verifiable steps, explore PDF study notes, and master concepts with adaptive voice AI.'
            )}
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => navigate('/solve')}
              aria-label={t('math.btn_solve', 'Solve a Problem')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Calculator size={18} />
              <span>{t('home.action_solve_title', 'Solve Math Problem')}</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={() => navigate('/ask')}
              aria-label={t('nav.ask', 'Ask AI Question')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <HelpCircle size={18} />
              <span>{t('home.action_ask_title', 'Ask AI Question')}</span>
            </button>

            <button
              type="button"
              className="btn btn-outline btn-lg"
              onClick={() => navigate('/scan')}
              aria-label={t('nav.scan_pdf', 'PDF Scanner')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <FileText size={18} />
              <span>{t('nav.scan_pdf', 'PDF Scanner')}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Live Clock & Date Badge + Session Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            alignItems: 'stretch',
            flex: '0 1 260px',
            minWidth: 'min(100%, 220px)',
          }}
        >
          {/* Live Digital Clock Card */}
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem 1.25rem',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '4px' }}>
              <Clock size={14} color="var(--text-secondary)" />
              <span style={{ fontWeight: 500 }}>
                {t('home.current_time', 'Current time')}
              </span>
            </div>
            <div
              className="tabular-nums"
              style={{
                fontSize: '1.5rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.02em',
                lineHeight: 1.2,
              }}
            >
              {timeString}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                marginTop: '6px',
                fontWeight: 400,
              }}
            >
              <Calendar size={13} />
              <span>{dateString}</span>
            </div>
          </div>

          {/* User Session Quick Card / Action */}
          {currentUser ? (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 1rem',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.825rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.2rem' }}>{currentUser.avatar}</span>
                <div>
                  <div style={{ fontWeight: 600, color: '#f1f5f9' }}>{currentUser.name || currentUser.username}</div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    {t('home.session_active', 'Session active')}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-ghost btn-sm"
                style={{
                  padding: '4px 8px',
                  color: '#f87171',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.75rem',
                }}
                title={t('home.logout', 'Log out')}
              >
                <LogOut size={13} />
                <span>{t('home.logout', 'Log out')}</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              style={{
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(245, 158, 11, 0.25) 100%)',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                borderRadius: 'var(--radius-md)',
                padding: '0.65rem 1rem',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#f59e0b',
                fontWeight: 600,
                fontSize: '0.85rem',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <User size={15} />
              <span>Log In to Save History</span>
            </Link>
          )}
        </div>
      </div>

      {/* Accessible Welcome Music Melody Bar */}
      <WelcomeTunePlayer />
    </div>
  );
};

export default WelcomeBanner;
