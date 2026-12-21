import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Zap } from 'lucide-react';
import {
  canPromptPwaInstall,
  triggerPwaInstallPrompt,
  isRunningInStandaloneMode,
  isInAppBrowser,
} from '../../services/pwaDownloadService';
import { AppDownloadModal } from './AppDownloadModal';

export const MobileInstallBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [canInstall, setCanInstall] = useState(() => canPromptPwaInstall());
  const inApp = isInAppBrowser();

  useEffect(() => {
    // Check if already in standalone app mode
    if (isRunningInStandaloneMode()) {
      return;
    }

    // Check if dismissed in this session
    if (sessionStorage.getItem('neurobridge_mobile_banner_dismissed')) {
      return;
    }

    // Check if on a mobile or tablet screen
    const checkMobile = () => {
      const isMobile = window.innerWidth <= 768 || /android|iphone|ipad|ipod/i.test(navigator.userAgent);
      setIsVisible(isMobile);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleInstallable = () => setCanInstall(true);
    const handleInstalled = () => setIsVisible(false);

    window.addEventListener('neurobridge_pwa_installable', handleInstallable);
    window.addEventListener('neurobridge_pwa_installed', handleInstalled);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('neurobridge_pwa_installable', handleInstallable);
      window.removeEventListener('neurobridge_pwa_installed', handleInstalled);
    };
  }, []);

  if (!isVisible) return null;

  const handleInstallClick = async () => {
    if (canInstall) {
      const outcome = await triggerPwaInstallPrompt();
      if (outcome === 'accepted') {
        setIsVisible(false);
        return;
      }
    }
    // Open full modal for 1-tap instructions or direct download
    setIsModalOpen(true);
  };

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('neurobridge_mobile_banner_dismissed', 'true');
  };

  return (
    <>
      <aside
        id="mobile-install-banner"
        className="mobile-install-banner"
        aria-label="Install mobile application"
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          padding: '0.75rem 1rem',
          boxShadow: 'var(--shadow-lg)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          animation: 'slideUp 0.25s ease-out',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--accent-primary-subtle)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: 'var(--accent-primary)',
            }}
          >
            <Smartphone size={18} strokeWidth={1.75} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-primary)' }}>Mobile App</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 500,
                  padding: '1px 6px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--status-success-subtle)',
                  color: 'var(--status-success)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                }}
              >
                Offline Ready
              </span>
            </div>
            <div
              style={{
                fontSize: '0.74rem',
                color: inApp ? 'var(--status-warning)' : 'var(--text-secondary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {inApp ? 'In-app browser detected · Tap APK to download' : 'Direct APK download or Home Screen'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
          {/* Direct APK Download Button */}
          <a
            href="/downloads/Neurobridge-App.apk"
            download="Neurobridge-App.apk"
            id="mobile-banner-apk-btn"
            className="btn btn-secondary btn-sm"
            style={{
              padding: '6px 10px',
              fontSize: '0.76rem',
              minHeight: '34px',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
            }}
          >
            <Download size={13} />
            <span>APK</span>
          </a>

          {/* Web App Install / Instructions Modal Button */}
          <button
            type="button"
            id="mobile-banner-install-btn"
            onClick={handleInstallClick}
            className="btn btn-primary btn-sm"
            style={{
              padding: '6px 10px',
              fontSize: '0.76rem',
              minHeight: '34px',
              whiteSpace: 'nowrap',
            }}
          >
            <Smartphone size={13} />
            <span>Install</span>
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss banner"
            style={{
              background: 'none',
              border: 'none',
              color: '#64748b',
              padding: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>
      </aside>

      <AppDownloadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
