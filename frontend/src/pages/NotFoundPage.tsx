import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, AlertCircle, ArrowLeft, Calculator, HelpCircle, CalendarCheck } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '3.5rem 1rem', maxWidth: '520px', margin: '0 auto' }}>
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem auto',
          color: 'var(--accent-primary)',
        }}
      >
        <AlertCircle size={32} strokeWidth={1.75} />
      </div>

      <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Page Not Found</h1>
      <p style={{ color: 'var(--text-secondary)', margin: '0 auto 1.5rem auto' }}>
        This route does not exist or may have moved. You can return home or jump to a study tool below.
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          <span>Go Back</span>
        </button>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/')}>
          <Home size={16} />
          <span>Return to Home</span>
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate('/solve')}>
          <Calculator size={14} />
          <span>Solve Math</span>
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate('/ask')}>
          <HelpCircle size={14} />
          <span>Ask AI</span>
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => navigate('/planner')}>
          <CalendarCheck size={14} />
          <span>Study Planner</span>
        </button>
      </div>
    </div>
  );
};
