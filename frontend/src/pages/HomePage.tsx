import React, { useState, useEffect, useRef } from 'react';
import { WelcomeBanner } from '../features/home/WelcomeBanner';
import { useGsapReveal } from '../motion/useGsapReveal';
import { ProfilePicker } from '../profiles/ProfilePicker';
import { StatsRow } from '../features/home/StatsRow';
import { WeekStrip } from '../features/home/WeekStrip';
import { QuickActions } from '../features/home/QuickActions';
import { PrivacyNote } from '../features/home/PrivacyNote';
import { StudyPlannerWidget } from '../features/planner/StudyPlannerWidget';
import { Sparkles, X, CheckCircle2, Mic, Zap } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [welcomeToast, setWelcomeToast] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useGsapReveal(pageRef, '[data-gsap-hero]', { y: 12, duration: 0.45, stagger: 0.065 });

  useEffect(() => {
    // Check if user just redirected from Login Page
    const justLoggedInName = sessionStorage.getItem('just_logged_in_name');
    if (justLoggedInName) {
      setWelcomeToast(`Login successful! Welcome to your learning space, ${justLoggedInName}.`);
      sessionStorage.removeItem('just_logged_in_name');
      const timer = setTimeout(() => {
        setWelcomeToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleTestDoubleTapVoice = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent('neurobridge_open_voice_modal'));
  };

  return (
    <div ref={pageRef}>
      {/* Post-Login Welcome Toast Banner */}
      {welcomeToast && (
        <div
          role="status"
          style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(56, 189, 248, 0.15) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.45)',
            color: '#86efac',
            padding: '0.85rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.925rem',
            fontWeight: 600,
            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.15)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} color="#10b981" />
            <Sparkles size={16} color="#38bdf8" />
            <span>{welcomeToast}</span>
          </div>
          <button
            type="button"
            onClick={() => setWelcomeToast(null)}
            style={{
              background: 'none',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              opacity: 0.8,
            }}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Main Dynamic Welcome Banner with Live Clock & Greeting */}
      <div data-gsap-hero>
        <WelcomeBanner />
      </div>

      {/* Double-Tap Voice Feature Card */}
      <div
        data-gsap-hero
        className="card"
        style={{
          marginTop: '1.25rem',
          marginBottom: '1.5rem',
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0, flex: '1 1 280px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Mic size={18} strokeWidth={1.75} color="var(--accent-primary)" />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Double-Tap Voice Access
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  color: 'var(--status-success)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                Ready
              </span>
            </div>
            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Double-tap anywhere on the screen or double-click to activate the voice reader and spoken commands
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={handleTestDoubleTapVoice}
          style={{
            borderColor: 'var(--border-medium)',
            gap: '6px',
          }}
        >
          <Zap size={15} color="var(--accent-primary)" />
          <span>Activate Voice Access</span>
        </button>
      </div>

      <ProfilePicker />
      <StatsRow />
      <StudyPlannerWidget />
      <QuickActions />
      <WeekStrip />
      <PrivacyNote />
    </div>
  );
};

export default HomePage;
