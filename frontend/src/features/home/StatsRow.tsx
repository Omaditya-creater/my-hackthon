import React, { useEffect, useState, useRef } from 'react';
import { Flame, CheckCircle, Clock, BookOpen } from 'lucide-react';
import { useGsapReveal } from '../../motion/useGsapReveal';
import { calculateStreak, getTotalProblemsSolved } from '../../storage/activityStore';
import { getAllFlashcards, getDueFlashcards } from '../../storage/flashcardStore';

import { useLanguage } from '../../i18n/LanguageContext';

export const StatsRow: React.FC = () => {
  const { t } = useLanguage();
  const rowRef = useRef<HTMLDivElement>(null);
  const [streak, setStreak] = useState(0);

  useGsapReveal(rowRef, '[data-gsap-card]', { onScroll: true, y: 16, stagger: 0.06 });
  const [problemsSolved, setProblemsSolved] = useState(0);
  const [cardsDue, setCardsDue] = useState(0);
  const [cardsSaved, setCardsSaved] = useState(0);

  useEffect(() => {
    async function loadStats() {
      try {
        const [currentStreak, totalSolved, due, all] = await Promise.all([
          calculateStreak(),
          getTotalProblemsSolved(),
          getDueFlashcards(),
          getAllFlashcards(),
        ]);
        setStreak(currentStreak);
        setProblemsSolved(totalSolved);
        setCardsDue(due.length);
        setCardsSaved(all.length);
      } catch (e) {
        console.warn('Could not load stats from DB:', e);
      }
    }
    loadStats();
  }, []);

  const stats = [
    {
      label: t('home.stats_streak', 'Day Streak'),
      value: `${streak}`,
      icon: Flame,
      color: 'var(--text-secondary)',
      sub: streak > 0 ? 'Active daily streak' : 'Start solving today',
    },
    {
      label: t('home.stats_solved', 'Problems Solved'),
      value: problemsSolved.toString(),
      icon: CheckCircle,
      color: 'var(--text-secondary)',
      sub: t('math.checked', 'Verified on-device'),
    },
    {
      label: t('home.stats_due', 'Cards Due Today'),
      value: cardsDue.toString(),
      icon: Clock,
      color: 'var(--text-secondary)',
      sub: cardsDue > 0 ? 'Ready for review' : 'All caught up',
    },
    {
      label: t('home.stats_saved', 'Saved Cards'),
      value: cardsSaved.toString(),
      icon: BookOpen,
      color: 'var(--text-secondary)',
      sub: t('cards.title', 'Flashcards'),
    },
  ];

  return (
    <div
      ref={rowRef}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        margin: '1.5rem 0',
      }}
    >
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            data-gsap-card
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '1.25rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.75rem',
              }}
            >
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {s.label}
              </span>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={16} strokeWidth={1.75} color={s.color} />
              </div>
            </div>
            <div
              className="tabular-nums"
              style={{
                fontSize: '1.75rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-heading)',
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                marginTop: '0.25rem',
              }}
            >
              {s.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};
