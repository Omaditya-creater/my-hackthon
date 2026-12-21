import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PrivacyBadge } from './PrivacyBadge';
import { LanguageSelect } from './LanguageSelect';
import { VoiceCommandModal } from '../features/voice-command/VoiceCommandModal';
import { Mic, Menu, LogIn, LogOut, Globe, Zap, RefreshCw, CheckCircle, Download } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MarvelAvatar } from '../components/ui/MarvelAvatar';
import { logoutAuthUser } from '../services/userService';
import { getAppMode, setAppMode, type AppMode } from '../services/offlineService';
import { getPendingSyncCount, syncOfflineQueue } from '../services/offlineSyncService';
import { AppDownloadModal } from '../components/ui/AppDownloadModal';

interface HeaderProps {
  onToggleMobileNav?: () => void;
  isNavOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMobileNav, isNavOpen = false }) => {
  const navigate = useNavigate();
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ username: string } | null>(null);
  const [appMode, setAppModeState] = useState<AppMode>(() => getAppMode());
  const [pendingSync, setPendingSync] = useState<number>(() => getPendingSyncCount());
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncToast, setSyncToast] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const handleMode = (e: any) => {
      if (e.detail?.mode) setAppModeState(e.detail.mode);
      else setAppModeState(getAppMode());
    };
    const handleSyncQueue = (e: any) => {
      setPendingSync(e.detail?.count ?? getPendingSyncCount());
    };
    const handleSyncDone = (e: any) => {
      setPendingSync(0);
      setSyncToast(`Synced ${e.detail?.count || ''} items`);
      setTimeout(() => setSyncToast(null), 3000);
    };

    window.addEventListener('neurobridge_mode_changed', handleMode);
    window.addEventListener('neurobridge_sync_queue_changed', handleSyncQueue);
    window.addEventListener('neurobridge_sync_completed', handleSyncDone);
    return () => {
      window.removeEventListener('neurobridge_mode_changed', handleMode);
      window.removeEventListener('neurobridge_sync_queue_changed', handleSyncQueue);
      window.removeEventListener('neurobridge_sync_completed', handleSyncDone);
    };
  }, []);

  const handleManualSync = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    const res = await syncOfflineQueue();
    setIsSyncing(false);
    setSyncToast(res.message);
    setTimeout(() => setSyncToast(null), 3500);
  };

  const handleToggleMode = () => {
    const nextMode = appMode === 'offline' ? 'online' : 'offline';
    setAppMode(nextMode);
    setAppModeState(nextMode);
  };

  useEffect(() => {
    const syncUser = () => {
      try {
        const stored = localStorage.getItem('neurobridge_user');
        setCurrentUser(stored ? JSON.parse(stored) : null);
      } catch {
        setCurrentUser(null);
      }
    };
    syncUser();

    const handleOpenVoice = () => setIsVoiceModalOpen(true);
    window.addEventListener('neurobridge_open_voice_modal', handleOpenVoice);
    window.addEventListener('neurobridge_auth_changed', syncUser);
    return () => {
      window.removeEventListener('neurobridge_open_voice_modal', handleOpenVoice);
      window.removeEventListener('neurobridge_auth_changed', syncUser);
    };
  }, []);

  return (
    <>
      <header role="banner" className="app-header">
        <div className="app-header-left">
          {onToggleMobileNav && (
            <button
              type="button"
              className="btn btn-ghost hamburger-btn"
              id="nav-toggle-btn"
              onClick={onToggleMobileNav}
              aria-label={isNavOpen ? t('header.close_nav', 'Close navigation menu') : t('header.toggle_nav', 'Open navigation menu (Options)')}
              aria-expanded={isNavOpen}
              aria-controls="navigation-drawer"
              aria-haspopup="dialog"
              title={isNavOpen ? 'Close menu (Esc)' : 'Open menu (3 lines)'}
              style={{
                padding: '8px',
                minWidth: '40px',
                minHeight: '40px',
                flexShrink: 0,
                borderRadius: 'var(--radius-md)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isNavOpen ? 'var(--accent-primary-subtle)' : 'var(--bg-elevated)',
                border: isNavOpen ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                color: isNavOpen ? 'var(--accent-primary)' : 'var(--text-primary)',
                transition: 'background-color 150ms ease, border-color 150ms ease, color 150ms ease',
                cursor: 'pointer',
              }}
            >
              <Menu size={22} />
            </button>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <img
              src="/images/login_logo.png"
              alt="Neurobridge Logo"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                objectFit: 'cover',
                flexShrink: 0,
                border: '1px solid var(--border-medium)',
              }}
            />
            <div style={{ minWidth: 0 }}>
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  letterSpacing: '-0.015em',
                  color: 'var(--text-primary)',
                  whiteSpace: 'nowrap',
                }}
              >
                Neurobridge
              </span>
            </div>
          </div>
        </div>

        <div className="app-header-actions">
          <div className="hide-on-mobile">
            <PrivacyBadge />
          </div>

          {/* Mode Switch Toggle Pill */}
          <button
            type="button"
            id="header-mode-toggle-btn"
            onClick={handleToggleMode}
            title={appMode === 'offline' ? 'Offline Mode Active (Click to switch to Online)' : 'Online Mode Active (Click to switch to Offline)'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer',
              background: appMode === 'offline' ? 'var(--status-warning-subtle)' : 'var(--bg-elevated)',
              color: appMode === 'offline' ? 'var(--status-warning)' : 'var(--text-primary)',
              border: appMode === 'offline' ? '1px solid rgba(245, 158, 11, 0.35)' : '1px solid var(--border-subtle)',
              transition: 'background-color 150ms ease, border-color 150ms ease',
            }}
          >
            {appMode === 'offline' ? (
              <>
                <Zap size={14} color="var(--status-warning)" />
                <span>Offline</span>
              </>
            ) : (
              <>
                <Globe size={14} color="var(--accent-primary)" />
                <span>Online</span>
              </>
            )}
          </button>

          {/* Sync on Reconnect Action Button */}
          {pendingSync > 0 && (
            <button
              type="button"
              id="header-sync-btn"
              onClick={handleManualSync}
              disabled={isSyncing}
              title={`Sync ${pendingSync} pending offline item(s) to Cloud Backend`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 10px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.78rem',
                fontWeight: 500,
                cursor: isSyncing ? 'wait' : 'pointer',
                background: 'var(--status-success-subtle)',
                color: 'var(--status-success)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                transition: 'background-color 150ms ease, border-color 150ms ease',
              }}
            >
              <RefreshCw size={13} style={{ animation: isSyncing ? 'spin 1s linear infinite' : 'none' }} />
              <span className="tabular-nums">{isSyncing ? 'Syncing' : `Sync (${pendingSync})`}</span>
            </button>
          )}

          {/* Sync notification toast pill */}
          {syncToast && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 10px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.75rem',
                fontWeight: 500,
                background: 'var(--status-success-subtle)',
                color: 'var(--status-success)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
              }}
            >
              <CheckCircle size={12} />
              <span>{syncToast}</span>
            </div>
          )}

          {/* Download & Install App for Mobile & Laptop */}
          <button
            type="button"
            id="header-download-app-btn"
            onClick={() => setIsDownloadModalOpen(true)}
            title="Download or install Neurobridge for offline study"
            className="btn btn-outline btn-sm"
            style={{
              borderColor: 'var(--border-subtle)',
              gap: '6px',
              padding: '6px 12px',
            }}
          >
            <Download size={14} color="var(--text-secondary)" />
            <span className="hide-on-mobile">Install App</span>
          </button>

          <LanguageSelect />

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setIsVoiceModalOpen(true)}
            aria-label={t('header.voice_cmd', 'Voice command')}
            style={{
              borderColor: 'var(--border-subtle)',
              gap: '6px',
              padding: '6px 12px',
            }}
          >
            <Mic size={15} color="var(--accent-primary)" />
            <span className="hide-on-mobile">{t('header.voice_cmd', 'Voice command')}</span>
          </button>

          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link
                to="/profile"
                className="btn btn-sm"
                id="header-profile-btn"
                title={`My Profile (@${currentUser.username})`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '6px 12px',
                  fontWeight: 500,
                  fontSize: '0.84rem',
                  textDecoration: 'none',
                  transition: 'background-color 150ms ease, border-color 150ms ease',
                }}
              >
                <MarvelAvatar hero="ironman" size="xs" glow={false} />
                <span style={{ maxWidth: '110px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser.username}
                </span>
              </Link>

              <button
                type="button"
                id="header-signout-btn"
                onClick={() => {
                  logoutAuthUser();
                  navigate('/login');
                }}
                title="Sign Out"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '6px 10px',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background-color 150ms ease, color 150ms ease',
                }}
              >
                <LogOut size={14} />
                <span className="hide-on-mobile">Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="btn btn-primary btn-sm"
              id="header-login-btn"
              title="Log In to Workspace"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                borderRadius: 'var(--radius-md)',
                padding: '6px 14px',
                fontWeight: 500,
                fontSize: '0.84rem',
                textDecoration: 'none',
              }}
            >
              <LogIn size={15} />
              <span>Log In</span>
            </Link>
          )}
        </div>
      </header>

      <VoiceCommandModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
      />

      <AppDownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />
    </>
  );
};

