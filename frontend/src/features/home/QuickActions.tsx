import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGsapReveal } from '../../motion/useGsapReveal';
import { Calculator, HelpCircle, Activity, Layers, Volume2, ArrowRight, FileText, Globe2, Compass, CalendarCheck } from 'lucide-react';

import { useLanguage } from '../../i18n/LanguageContext';

export const QuickActions: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const gridRef = useRef<HTMLDivElement>(null);

  useGsapReveal(gridRef, '[data-gsap-card]', { onScroll: true, y: 16, stagger: 0.045 });

  const actions = [
    {
      title: t('news.action_title', 'Current Affairs & World Facts'),
      desc: t('news.action_desc', 'Curated world news, breakthroughs in science and space, and daily facts with audio narration.'),
      path: '/news',
      icon: Globe2,
      tag: 'News & GK',
    },
    {
      title: t('math.title', 'Solve a Mathematics Problem'),
      desc: t('home.action_solve_desc', 'Exact, step-by-step algebra, calculus, and linear equation solver verified on your device.'),
      path: '/solve',
      icon: Calculator,
      tag: t('math.checked', 'Exact & checked'),
    },
    {
      title: t('ask.title', 'Ask a Question'),
      desc: t('home.action_ask_desc', 'Connects to OpenRouter or your local Ollama runtime for level-adapted explanations.'),
      path: '/ask',
      icon: HelpCircle,
      tag: t('ask.provider_label', 'AI tutor'),
    },
    {
      title: t('scan.title', 'PDF Scanner & Lecture Analyzer'),
      desc: t('home.action_scan_desc', 'Scan textbooks or lecture notes page by page, detect chapters, and save flashcards.'),
      path: '/scan',
      icon: FileText,
      tag: 'PDF reader',
    },
    {
      title: t('graph.title', 'Graph and Sound'),
      desc: t('home.action_graph_desc', 'Interactive Cartesian coordinate lab, dynamic geometry practice, and Web Audio function sonification.'),
      path: '/graph',
      icon: Activity,
      tag: 'Graph & audio',
    },
    {
      title: t('indiaMap.title', 'Map of India (भारत का मानचित्र)'),
      desc: t('indiaMap.desc', 'Interactive state explorer covering official symbols, heritage monuments, rivers, and bilingual audio.'),
      path: '/india-map',
      icon: Compass,
      tag: 'Geography',
    },
    {
      title: 'Study Planner',
      desc: 'Plan assignments, schedule project milestones, and track deadlines in one view.',
      path: '/planner',
      icon: CalendarCheck,
      tag: 'Planner',
    },
    {
      title: t('cards.title', 'Flashcards'),
      desc: t('home.action_cards_desc', 'Spaced repetition memory practice using SM-2 scheduling, speech reading, and quick ratings.'),
      path: '/flashcards',
      icon: Layers,
      tag: 'SM-2',
    },
    {
      title: t('voice.title', 'Voice Learning'),
      desc: t('voice.desc', 'Listen to any problem or academic text with real-time synchronized word highlighting.'),
      path: '/voice-learning',
      icon: Volume2,
      tag: t('voice.speed_label', 'Word highlighting'),
    },
  ];

  return (
    <div style={{ margin: '2rem 0' }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem' }}>{t('home.quick_actions', 'Quick Actions')}</h2>
      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.25rem',
        }}
      >
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.path}
              data-gsap-card
              className="card card-interactive"
              role="button"
              tabIndex={0}
              onClick={() => navigate(act.path)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(act.path);
                }
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.5rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} strokeWidth={1.75} color="var(--text-secondary)" />
                  </div>
                  <span
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {act.tag}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.08rem', fontWeight: 600, marginBottom: '0.5rem' }}>{act.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.5 }}>
                  {act.desc}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--accent-primary)',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  marginTop: '1.25rem',
                }}
              >
                <span>Open</span>
                <ArrowRight size={15} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
