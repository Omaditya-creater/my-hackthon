import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { SideNav } from './SideNav';
import { MobileQuickNav } from './MobileQuickNav';
import { SkipLinks } from '../accessibility/SkipLinks';
import { useAnnounce } from '../accessibility/useAnnounce';
import { CaptionBar } from '../features/captions/CaptionBar';
import { PageAssistantPrompt } from '../features/assistant/PageAssistantPrompt';
import { MarvelBackground3D } from '../components/ui/MarvelBackground3D';
import { AppDownloadModal } from '../components/ui/AppDownloadModal';
import {
  SmoothScrollProvider,
  ScrollProgressBar,
  useSmoothScroll,
} from '../motion/SmoothScrollContext';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Home',
  '/solve': 'Solve Math',
  '/ask': 'Ask AI',
  '/scan': 'PDF Scanner',
  '/graph': 'Graph & Sound',
  '/india-map': 'Map of India',
  '/map': 'Map of India',
  '/planner': 'Study Planner',
  '/study-planner': 'Study Planner',
  '/flashcards': 'Flashcards',
  '/voice-learning': 'Voice Learning',
  '/news': 'Current Affairs & News',
  '/current-affairs': 'Current Affairs & News',
  '/history': 'Learning History',
  '/profile': 'My Profile',
  '/settings': 'Accessibility Settings',
};

interface AppShellProps {
  currentCaption?: string;
  isPlaying?: boolean;
}

const AppShellInner: React.FC<AppShellProps> = ({
  currentCaption = '',
  isPlaying = false,
}) => {
  const location = useLocation();
  const { announcePolite } = useAnnounce();
  const { scrollToTop, pause, resume } = useSmoothScroll();
  const [navOpen, setNavOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const drawerTriggerRef = useRef<HTMLElement | null>(null);

  // Reset Lenis/window scroll, update document title, and announce route transitions
  useEffect(() => {
    const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Study Workspace';
    document.title = `${pageTitle} · Neurobridge`;
    scrollToTop(true);
    announcePolite(`Navigated to ${pageTitle}`);
  }, [location.pathname, announcePolite, scrollToTop]);

  // Close drawer cleanly and restore focus if closed after being open
  const closeDrawer = () => {
    setNavOpen(false);
    const trigger = drawerTriggerRef.current;
    drawerTriggerRef.current = null;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  const openDrawer = () => {
    drawerTriggerRef.current = document.activeElement as HTMLElement | null;
    setNavOpen(true);
  };

  // Accessible keyboard listener: ESC closes navigation drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && navOpen) {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navOpen]);

  // Lock background scroll & pause Lenis when drawer is open
  useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = 'hidden';
      pause();
    } else {
      document.body.style.overflow = '';
      resume();
    }
    return () => {
      document.body.style.overflow = '';
      resume();
    };
  }, [navOpen, pause, resume]);

  return (
    <div className="app-container" style={{ position: 'relative', overflowX: 'hidden' }}>
      <ScrollProgressBar />

      {/* Calm ambient backdrop for main study workspaces */}
      <MarvelBackground3D variant="main" />

      <SkipLinks />

      {/* Accessible Backdrop Overlay when nav is open */}
      {navOpen && (
        <div
          className="nav-backdrop"
          onClick={closeDrawer}
          aria-hidden="true"
        />
      )}

      {/* Side Nav Drawer - ONLY shows when three-line menu is touched/clicked */}
      <aside
        id="navigation-drawer"
        className={`sidenav-wrapper ${navOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Navigation Menu Options"
        aria-modal="true"
        aria-hidden={!navOpen}
      >
        <SideNav
          onItemClick={() => setNavOpen(false)}
          onClose={closeDrawer}
          onOpenDownload={() => setIsDownloadOpen(true)}
        />
      </aside>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          position: 'relative',
          width: '100%',
          zIndex: 1,
        }}
      >
        <Header
          isNavOpen={navOpen}
          onToggleMobileNav={() => (navOpen ? closeDrawer() : openDrawer())}
        />

        <main id="main-content" className="main-content" tabIndex={-1}>
          <div key={location.pathname} className="route-transition">
            <Outlet />
          </div>
        </main>
      </div>

      <MobileQuickNav onOpenMenu={openDrawer} />
      <CaptionBar currentCaption={currentCaption} isPlaying={isPlaying} />
      <PageAssistantPrompt />
      <AppDownloadModal
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />
    </div>
  );
};

export const AppShell: React.FC<AppShellProps> = (props) => (
  <SmoothScrollProvider>
    <AppShellInner {...props} />
  </SmoothScrollProvider>
);
