import React, { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { IplAuctionPage } from './components/IplAuctionPage';
import { playChime } from './utils/sound';

export const App: React.FC = () => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toast, setToast] = useState<{ title: string; message: string; severity: string } | null>(null);
  const [initialRoomCode] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('room');
  });

  const showNotice = useCallback(
    (title: string, message: string, severity: 'celebration' | 'warning' | 'alarm' | 'info' = 'info') => {
      setToast({ title, message, severity });
      if (severity === 'celebration' || severity === 'warning' || severity === 'alarm') {
        playChime(severity, soundEnabled);
      }
    },
    [soundEnabled]
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <div className="editorial-root">
      <header className="editorial-nav">
        <div className="nav-brand-group">
          <span className="brand-mark">
            <img src="/fx/ipl-3d-logo.jpg" alt="IPL 3D Batter Logo" className="brand-logo-3d" />
          </span>
          <div className="crest-titles">
            <span className="crest-name">IPL Player Auction</span>
            <span className="crest-chapter-morph">Multiplayer Bidding Terminal</span>
          </div>
        </div>

        <div className="top-actions">
          <div className="dev-contact-bar">
            <span>Neeraj Yadav · +91 84460 64681</span>
            <a href="https://github.com/neerajjyadavv11/ipl-player-auction" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/neeraj-yadav-a53a84458/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setSoundEnabled((s) => !s)}
            title={soundEnabled ? 'Mute sound FX' : 'Enable sound FX'}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </div>
      </header>

      {toast && (
        <div className={`toast-banner toast-${toast.severity}`}>
          <div>
            <strong>{toast.title}</strong>
            <span>{toast.message}</span>
          </div>
          <button type="button" onClick={() => setToast(null)}>
            <X size={14} />
          </button>
        </div>
      )}

      <IplAuctionPage
        soundEnabled={soundEnabled}
        initialRoomCode={initialRoomCode}
        onNotify={(title, message, severity) =>
          showNotice(title, message, (severity as 'celebration' | 'warning' | 'alarm' | 'info') || 'info')
        }
      />

      <footer className="ipl-copyright-footer">
        <span>IPL MULTIPLAYER AUCTION · REAL-TIME SOCKET.IO ROOMS</span>
        <span>© 2026 Neeraj Yadav · B.Sc. Computer Science (TCSC Mumbai) · +91 84460 64681 · neerajjyadavv11@gmail.com</span>
      </footer>
    </div>
  );
};

export default App;
