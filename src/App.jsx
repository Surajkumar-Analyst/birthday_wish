import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Pencil, Volume2, VolumeX } from 'lucide-react';
import { ConfettiProvider } from './components/Confetti.jsx';
import Editor from './components/Editor.jsx';
import { IconButton, Toast } from './components/ui.jsx';
import LockScreen from './screens/LockScreen.jsx';
import WrongScreen from './screens/WrongScreen.jsx';
import GiftHub from './screens/GiftHub.jsx';
import GiftCameraScreen from './screens/GiftCameraScreen.jsx';
import CakeWishScreen from './screens/CakeWishScreen.jsx';
import GarlandScreen from './screens/GarlandScreen.jsx';
import LetterScreen from './screens/LetterScreen.jsx';
import FinalScreen from './screens/FinalScreen.jsx';
import { mergeConfig } from './lib/defaults.js';
import {
  getOpenedState,
  getSoundPreference,
  hasStoredConfig,
  isEditMode,
  loadInitialConfig,
  saveOpenedState,
  saveSoundPreference,
  saveStoredConfig,
} from './lib/storage.js';
import { readHashConfig } from './lib/share.js';
import sound from './lib/audio.js';

const DARK_SCREENS = new Set(['lock', 'gift1', 'cake', 'gift2']);
const BACK_SCREENS = new Set(['gift1', 'cake', 'gift2', 'gift3']);

function SurpriseApp() {
  const [config, setConfig] = useState(loadInitialConfig);
  const [screen, setScreen] = useState('lock');
  const [opened, setOpened] = useState(getOpenedState);
  const [soundOn, setSoundOn] = useState(getSoundPreference);
  const [editorOpen, setEditorOpen] = useState(() => isEditMode());
  const [editParam] = useState(() => isEditMode());
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const didMount = useRef(false);

  const notify = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    sound.setEnabled(soundOn);
    saveSoundPreference(soundOn);
  }, [soundOn]);

  useEffect(() => {
    if (!soundOn) {
      sound.stopMusic();
      return undefined;
    }
    if (screen === 'gift2' || screen === 'gift3' || screen === 'final') {
      sound.romanticMusic();
    } else {
      sound.stopMusic();
    }
    return undefined;
  }, [screen, soundOn]);

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return undefined;
    }
    const timer = setTimeout(() => {
      const ok = saveStoredConfig(config);
      if (!ok) notify('Could not auto-save — storage is full. Export your config from the editor.');
    }, 350);
    return () => clearTimeout(timer);
  }, [config, notify]);

  useEffect(() => {
    saveOpenedState(opened);
  }, [opened]);

  useEffect(() => {
    let cancelled = false;
    if (hasStoredConfig() || readHashConfig()) return undefined;
    (async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}config.json`, { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json();
        if (!cancelled && data && typeof data === 'object') {
          setConfig((current) => mergeConfig(current, data));
        }
      } catch {
        /* the built-in defaults are enough */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  const markOpened = (gift) => {
    setOpened((current) => ({ ...current, [gift]: true }));
  };

  const openGift = (gift) => {
    markOpened(gift);
    if (gift === 1) setScreen('gift1');
    else if (gift === 2) setScreen('gift2');
    else setScreen('gift3');
  };

  const isDark = DARK_SCREENS.has(screen);
  const showBack = BACK_SCREENS.has(screen);
  const showEditButton = config.showEdit || editParam || editorOpen;

  return (
    <div className="relative min-h-[100svh]">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {screen === 'lock' && (
            <LockScreen
              config={config}
              onUnlock={() => {
                markOpened(0);
                setScreen('hub');
              }}
              onWrong={() => setScreen('wrong')}
            />
          )}

          {screen === 'wrong' && <WrongScreen config={config} onRetry={() => setScreen('lock')} />}

          {screen === 'hub' && <GiftHub config={config} opened={opened} onOpen={openGift} />}

          {screen === 'gift1' && (
            <GiftCameraScreen
              config={config}
              onNext={() => {
                markOpened(1);
                setScreen('cake');
              }}
            />
          )}

          {screen === 'cake' && (
            <CakeWishScreen
              config={config}
              onNext={() => {
                markOpened(2);
                setScreen('gift2');
              }}
            />
          )}

          {screen === 'gift2' && (
            <GarlandScreen
              config={config}
              onNext={() => {
                markOpened(3);
                setScreen('gift3');
              }}
            />
          )}

          {screen === 'gift3' && (
            <LetterScreen
              config={config}
              onNext={() => {
                markOpened(3);
                setScreen('final');
              }}
            />
          )}

          {screen === 'final' && (
            <FinalScreen
              config={config}
              onReplay={() => {
                setOpened({ 1: false, 2: false, 3: false });
                setScreen('lock');
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* floating controls */}
      {showBack && (
        <div className="fixed left-3 top-3 z-[70] sm:left-4 sm:top-4">
          <motion.button
            type="button"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => {
              sound.back();
              setScreen('hub');
            }}
            aria-label="Back to gifts"
            className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-[9px] font-extrabold uppercase tracking-[0.18em] shadow-sm backdrop-blur transition ${
              isDark
                ? 'border-[#ffd6e0]/25 bg-[#2b0409]/55 text-[#ffd6e0] hover:bg-[#2b0409]/80'
                : 'border-[#e3c9a8] bg-[#fffaf2]/90 text-[#7d1622] hover:bg-white'
            }`}
          >
            <ArrowLeft size={14} strokeWidth={2.4} />
            <span className="hidden sm:inline">back to gifts</span>
          </motion.button>
        </div>
      )}

      <div className="fixed right-3 top-3 z-[70] flex items-center gap-2 sm:right-4 sm:top-4">
        {showEditButton && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              sound.pop();
              setEditorOpen(true);
            }}
            aria-label="Customize this surprise"
            className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-[9px] font-extrabold uppercase tracking-[0.16em] shadow-sm backdrop-blur transition ${
              isDark
                ? 'border-[#ffd6e0]/25 bg-[#2b0409]/55 text-[#ffd6e0] hover:bg-[#2b0409]/80'
                : 'border-[#e3c9a8] bg-[#fffaf2]/90 text-[#7d1622] hover:bg-white'
            }`}
          >
            <Pencil size={13} strokeWidth={2.4} />
            <span className="hidden sm:inline">customize</span>
          </motion.button>
        )}

        <IconButton
          label={soundOn ? 'Mute sounds' : 'Enable sounds'}
          tone={isDark ? 'velvet' : 'cream'}
          onClick={() => {
            const next = !soundOn;
            setSoundOn(next);
            sound.setEnabled(next);
            if (next) sound.pop();
          }}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </IconButton>
      </div>

      <Editor
        open={editorOpen}
        config={config}
        onChange={setConfig}
        onClose={() => {
          setEditorOpen(false);
          notify('Saved. Your surprise is ready to share.');
        }}
        notify={notify}
      />

      <Toast message={toast} tone={isDark ? 'dark' : 'light'} />
    </div>
  );
}

export default function App() {
  return (
    <ConfettiProvider>
      <SurpriseApp />
    </ConfettiProvider>
  );
}
