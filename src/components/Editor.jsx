import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Copy,
  Download,
  EyeOff,
  FileCode2,
  FileJson,
  Heart,
  ImagePlus,
  Info,
  KeyRound,
  Link2,
  PenLine,
  RotateCcw,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_CONFIG, cloneConfig, mergeConfig } from '../lib/defaults.js';
import { buildShareUrl, buildStandaloneHtml, downloadFile } from '../lib/share.js';
import { approxBytes, compressImage, formatBytes } from '../lib/image.js';
import { PillButton } from './ui.jsx';
import sound from '../lib/audio.js';

const inputClass =
  'w-full rounded-xl border border-[#e3c9a8] bg-white/85 px-3 py-2 text-sm font-semibold text-[#3a060c] outline-none transition placeholder:font-normal placeholder:text-[#b8a48f] focus:border-[#dc4f72] focus:ring-2 focus:ring-[#ffd6e0]';
const labelClass = 'text-[9px] font-black uppercase tracking-[0.2em] text-[#a48674]';

const TABS = [
  { id: 'code', label: 'Code', icon: KeyRound },
  { id: 'photos', label: 'Photos', icon: ImagePlus },
  { id: 'words', label: 'Words', icon: PenLine },
  { id: 'share', label: 'Share', icon: Share2 },
];

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <div className="mt-1">{children}</div>
      {hint && <span className="mt-1 block text-[10px] font-semibold leading-snug text-[#b08f7d]">{hint}</span>}
    </label>
  );
}

function TextField({ label, value, onChange, multiline = false, rows = 3, hint, placeholder }) {
  return (
    <Field label={label} hint={hint}>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={rows}
          placeholder={placeholder}
          className={`${inputClass} resize-y leading-relaxed`}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
      )}
    </Field>
  );
}

function Toggle({ checked, onChange, label, description, danger = false }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-[#ead8c2] bg-white/70 p-3">
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#580c15]">
          {danger && <EyeOff size={13} className="text-[#b4405a]" />}
          {label}
        </p>
        {description && <p className="mt-1 text-[10px] font-semibold leading-snug text-[#a48674]">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => {
          sound.click();
          onChange(!checked);
        }}
        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full border transition-colors ${
          checked ? 'border-[#b71f3d] bg-[#d84766]' : 'border-[#d8c1ab] bg-[#efe2d2]'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow ${checked ? 'left-[22px]' : 'left-0.5'}`}
        />
      </button>
    </div>
  );
}

function Group({ title, children, defaultOpen = false, badge }) {
  return (
    <details open={defaultOpen} className="group rounded-2xl border border-[#ead8c2] bg-white/55">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-3 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#7d1622]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#dc4f72]" />
          {title}
        </span>
        <span className="flex items-center gap-2">
          {badge && <span className="rounded-full bg-[#ffe3ea] px-2 py-0.5 text-[8px] font-black text-[#b4405a]">{badge}</span>}
          <ChevronDown size={14} className="text-[#a48674] transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <div className="space-y-3 px-3.5 pb-4">{children}</div>
    </details>
  );
}

function PhotoSlot({ label, note, value, onChange, maxSize = 1100, notify, tall = false }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);

  const take = async (file) => {
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImage(file, { maxSize });
      onChange(dataUrl);
      sound.pop();
      notify?.(`${label} photo updated`);
    } catch (error) {
      notify?.(error?.message || 'That image could not be read.');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        take(event.dataTransfer.files?.[0]);
      }}
      className={`rounded-2xl border-2 border-dashed p-2.5 transition-colors ${
        dragging ? 'border-[#dc4f72] bg-[#fff0f3]' : 'border-[#e8d5bd] bg-white/55'
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`relative shrink-0 overflow-hidden rounded-xl border border-[#e3c9a8] bg-[#f7ead6] ${
            tall ? 'h-24 w-20' : 'h-20 w-28'
          }`}
          aria-label={`Upload ${label} photo`}
        >
          {value ? (
            <img src={value} alt={label} className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#b08f7d]">
              <ImagePlus size={18} />
              <span className="text-[8px] font-black uppercase tracking-wider">add photo</span>
            </span>
          )}
          {busy && (
            <span className="absolute inset-0 grid place-items-center bg-[#2b0409]/60 text-[8px] font-black uppercase tracking-wider text-white">
              compressing…
            </span>
          )}
          {dragging && (
            <span className="absolute inset-0 grid place-items-center bg-[#ffd6e0]/85 text-[8px] font-black uppercase tracking-wider text-[#7d1622]">
              drop it!
            </span>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold text-[#580c15]">{label}</p>
          <p className="mt-0.5 text-[10px] font-semibold leading-snug text-[#a48674]">
            {value ? `${note ? `${note} · ` : ''}${formatBytes(approxBytes(value))}` : note || 'Drop a photo here or tap to choose'}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-full border border-[#e3c9a8] bg-white px-2.5 py-1 text-[8px] font-black uppercase tracking-wider text-[#7d1622] transition hover:border-[#ffb8c9] hover:bg-[#fff0f3]"
            >
              <Upload size={10} /> {value ? 'replace' : 'upload'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  sound.back();
                  notify?.(`${label} photo removed`);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#e3c9a8] bg-white px-2.5 py-1 text-[8px] font-black uppercase tracking-wider text-[#a48674] transition hover:border-[#dc4f72]/40 hover:text-[#b71f3d]"
              >
                <Trash2 size={10} /> remove
              </button>
            )}
          </div>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => take(event.target.files?.[0])}
      />
    </div>
  );
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      return true;
    } catch {
      return false;
    }
  }
}

export default function Editor({ open, config, onChange, onClose, notify }) {
  const [tab, setTab] = useState('code');
  const [codeDraft, setCodeDraft] = useState(config.passcode);
  const importRef = useRef(null);

  const set = useCallback(
    (mutator) => {
      onChange((prev) => {
        const next = cloneConfig(prev);
        mutator(next);
        return next;
      });
    },
    [onChange],
  );

  useEffect(() => {
    setCodeDraft(config.passcode);
  }, [config.passcode]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (open) setTab('code');
  }, [open]);

  const cleanLink = useMemo(() => {
    if (!open || tab !== 'share') return '';
    return buildShareUrl(config, { edit: false });
  }, [open, tab, config]);

  const editLink = useMemo(() => {
    if (!open || tab !== 'share') return '';
    return buildShareUrl(config, { edit: true });
  }, [open, tab, config]);

  const urlSize = cleanLink.length;
  const urlWarning = urlSize > 28000;

  const copy = async (text, label) => {
    const ok = await copyText(text);
    if (ok) {
      sound.pop();
      notify?.(`${label} copied`);
    } else {
      notify?.('Copy failed — please select the link manually.');
    }
  };

  const handleImport = async (file) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const merged = mergeConfig(config, parsed);
      onChange(merged);
      setCodeDraft(merged.passcode);
      sound.chime();
      notify?.('Configuration imported');
    } catch {
      notify?.('That file was not a valid config JSON.');
    }
  };

  const handleReset = () => {
    const ok = window.confirm('Reset every photo, word and setting back to the original surprise?');
    if (!ok) return;
    const fresh = cloneConfig(DEFAULT_CONFIG);
    onChange(fresh);
    setCodeDraft(fresh.passcode);
    sound.whoosh();
    notify?.('Reset to the original surprise');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-[#22030a]/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="absolute right-0 top-0 flex h-[100dvh] w-full max-w-[460px] flex-col bg-[#fdf6ec] shadow-2xl"
            aria-label="Customize your surprise"
          >
            <div className="relative overflow-hidden bg-[#580c15] px-5 pb-4 pt-5 text-[#fff0f3]">
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#ff93ab]/20 blur-2xl" />
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-[0.3em] text-[#ffb8c9]/80">
                    <Sparkles size={10} /> live editor
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold leading-tight">Customize your surprise</h2>
                  <p className="mt-1 text-[11px] font-semibold text-[#ffd6e0]/70">
                    Your words, your photos, your little world.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close editor"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#ffd6e0]/25 bg-[#2b0409]/40 text-[#ffd6e0] transition hover:bg-[#2b0409]/70"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="border-b border-[#ead8c2] bg-[#fdf6ec] px-4 py-3">
              <div className="grid grid-cols-4 gap-1 rounded-2xl bg-[#f1e1cd] p-1">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setTab(id);
                      sound.click();
                    }}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[8px] font-black uppercase tracking-wider transition ${
                      tab === id
                        ? 'bg-[#fffaf2] text-[#8a1020] shadow-sm'
                        : 'text-[#a48674] hover:text-[#7d1622]'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {tab === 'code' && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#ffb8c9] bg-gradient-to-br from-[#fff7f9] to-[#ffe9ef] p-3.5">
                    <div className="flex items-center justify-between">
                      <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#8a1020]">
                        <KeyRound size={12} /> passcode
                      </p>
                      <span className="rounded-full bg-white/70 px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-[#b4405a]">
                        4 digits
                      </span>
                    </div>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={4}
                      value={codeDraft}
                      onChange={(event) => {
                        const digits = event.target.value.replace(/\D/g, '').slice(0, 4);
                        setCodeDraft(digits);
                        sound.click();
                        if (digits.length === 4) set((next) => { next.passcode = digits; });
                      }}
                      className="mt-2 w-full rounded-xl border-2 border-[#ffb8c9] bg-white px-3 py-2 text-center font-display text-2xl font-black tracking-[0.55em] text-[#8a1020] outline-none focus:ring-2 focus:ring-[#ffd6e0]"
                      placeholder="0000"
                      aria-label="Passcode"
                    />
                    <p className="mt-1.5 text-[10px] font-semibold leading-snug text-[#a48674]">
                      {codeDraft.length === 4
                        ? 'Saved. Share this code only with your birthday person.'
                        : 'Enter all 4 digits to save your new passcode.'}
                    </p>
                  </div>

                  <TextField label="The recipient's name" value={config.recipient} onChange={(value) => set((next) => { next.recipient = value; })} hint="Appears on the camera card and the letter." />
                  <TextField label="Passcode hint" value={config.texts.lockHint} onChange={(value) => set((next) => { next.texts.lockHint = value; })} />
                  <TextField label="Lock screen title" value={config.texts.lockTitle} onChange={(value) => set((next) => { next.texts.lockTitle = value; })} />
                  <TextField label="Lock screen subtitle" value={config.texts.lockSub} onChange={(value) => set((next) => { next.texts.lockSub = value; })} />
                  <TextField label="Wrong passcode title" value={config.texts.wrongTitle} onChange={(value) => set((next) => { next.texts.wrongTitle = value; })} />
                  <TextField label="Wrong passcode message" value={config.texts.wrongSub} onChange={(value) => set((next) => { next.texts.wrongSub = value; })} multiline rows={2} />

                  <Toggle
                    checked={!config.showEdit}
                    onChange={(checked) => set((next) => { next.showEdit = !checked; })}
                    label="Hide edit button for recipient"
                    description="When on, the floating customize button is hidden on the clean shared link. Add ?edit=true to the URL to get it back."
                    danger
                  />

                  <div className="flex items-start gap-2 rounded-xl border border-[#e3c9a8] bg-white/60 p-3 text-[10px] font-semibold leading-snug text-[#a48674]">
                    <Info size={14} className="mt-0.5 shrink-0 text-[#b4405a]" />
                    <p>Everything you change is saved in this browser automatically. Use the Share tab to send the final version to someone else.</p>
                  </div>
                </div>
              )}

              {tab === 'photos' && (
                <div className="space-y-3">
                  <div className="flex items-start gap-2 rounded-xl border border-[#e3c9a8] bg-white/60 p-3 text-[10px] font-semibold leading-snug text-[#a48674]">
                    <Info size={14} className="mt-0.5 shrink-0 text-[#b4405a]" />
                    <p>Photos are resized and compressed in your browser, then saved as data URLs. No upload server, no broken links, no account needed.</p>
                  </div>

                  <Group title="Camera card photo" defaultOpen badge="gift 1">
                    <PhotoSlot
                      label="Camera screen"
                      note="landscape works best"
                      value={config.photos.camera}
                      maxSize={1200}
                      notify={notify}
                      onChange={(value) => set((next) => { next.photos.camera = value; })}
                    />
                  </Group>

                  <Group title="Polaroid garland" defaultOpen badge="gift 2">
                    <PhotoSlot
                      label="Polaroid 1"
                      value={config.photos.polaroids[0]}
                      maxSize={1000}
                      tall
                      notify={notify}
                      onChange={(value) => set((next) => { next.photos.polaroids[0] = value; })}
                    />
                    <PhotoSlot
                      label="Polaroid 2"
                      value={config.photos.polaroids[1]}
                      maxSize={1000}
                      tall
                      notify={notify}
                      onChange={(value) => set((next) => { next.photos.polaroids[1] = value; })}
                    />
                    <PhotoSlot
                      label="Polaroid 3"
                      value={config.photos.polaroids[2]}
                      maxSize={1000}
                      tall
                      notify={notify}
                      onChange={(value) => set((next) => { next.photos.polaroids[2] = value; })}
                    />
                    <PhotoSlot
                      label="Polaroid 4"
                      value={config.photos.polaroids[3]}
                      maxSize={1000}
                      tall
                      notify={notify}
                      onChange={(value) => set((next) => { next.photos.polaroids[3] = value; })}
                    />
                  </Group>

                  <Group title="Vintage TV portrait" defaultOpen badge="gift 3">
                    <PhotoSlot
                      label="TV screen"
                      note="portrait works best"
                      value={config.photos.tv}
                      maxSize={1100}
                      tall
                      notify={notify}
                      onChange={(value) => set((next) => { next.photos.tv = value; })}
                    />
                  </Group>
                </div>
              )}

              {tab === 'words' && (
                <div className="space-y-3">
                  <div className="flex items-start gap-2 rounded-xl border border-[#e3c9a8] bg-white/60 p-3 text-[10px] font-semibold leading-snug text-[#a48674]">
                    <Info size={14} className="mt-0.5 shrink-0 text-[#b4405a]" />
                    <p>This is the mushy stuff. Every field below updates live on the surprise, so write like nobody is reading (except them).</p>
                  </div>

                  <Group title="Gift hub" defaultOpen>
                    <TextField label="Hub title" value={config.texts.hubTitle} onChange={(value) => set((next) => { next.texts.hubTitle = value; })} />
                    <TextField label="Hub subtitle" value={config.texts.hubSub} onChange={(value) => set((next) => { next.texts.hubSub = value; })} />
                    {[0, 1, 2].map((i) => (
                      <TextField
                        key={i}
                        label={`Gift ${i + 1} label`}
                        value={config.texts.giftLabels[i]}
                        onChange={(value) => set((next) => { next.texts.giftLabels[i] = value; })}
                      />
                    ))}
                  </Group>

                  <Group title="Camera birthday card">
                    <TextField label="Camera card kicker" value={config.texts.gift1Kicker} onChange={(value) => set((next) => { next.texts.gift1Kicker = value; })} />
                    <TextField label="Birthday title" value={config.texts.gift1Title} onChange={(value) => set((next) => { next.texts.gift1Title = value; })} />
                    <TextField label="Left paragraph" value={config.texts.gift1Left} onChange={(value) => set((next) => { next.texts.gift1Left = value; })} multiline rows={4} />
                    <TextField label="Right paragraph" value={config.texts.gift1Right} onChange={(value) => set((next) => { next.texts.gift1Right = value; })} multiline rows={4} />
                  </Group>

                  <Group title="Make a wish cake">
                    <TextField label="Cake title" value={config.texts.cakeTitle} onChange={(value) => set((next) => { next.texts.cakeTitle = value; })} />
                    <TextField label="Subtext before blowing" value={config.texts.cakeSub} onChange={(value) => set((next) => { next.texts.cakeSub = value; })} />
                    <TextField label="Subtext after blowing" value={config.texts.cakeBlownSub} onChange={(value) => set((next) => { next.texts.cakeBlownSub = value; })} />
                    <TextField label="Wish made message" value={config.texts.wishMade} onChange={(value) => set((next) => { next.texts.wishMade = value; })} />
                    <TextField label="Left wish note" value={config.texts.wishLeft} onChange={(value) => set((next) => { next.texts.wishLeft = value; })} multiline rows={3} />
                    <TextField label="Right wish note" value={config.texts.wishRight} onChange={(value) => set((next) => { next.texts.wishRight = value; })} multiline rows={3} />
                    <TextField label="Cake slice message" value={config.texts.sliceText} onChange={(value) => set((next) => { next.texts.sliceText = value; })} />
                    <TextField label="Mic prompt" value={config.texts.micPrompt} onChange={(value) => set((next) => { next.texts.micPrompt = value; })} />
                  </Group>

                  <Group title="Polaroid garland">
                    <TextField label="Garland title" value={config.texts.garlandTitle} onChange={(value) => set((next) => { next.texts.garlandTitle = value; })} />
                    <TextField label="Garland subtitle" value={config.texts.garlandSub} onChange={(value) => set((next) => { next.texts.garlandSub = value; })} />
                    {[0, 1, 2, 3].map((i) => (
                      <TextField
                        key={i}
                        label={`Polaroid ${i + 1} caption`}
                        value={config.texts.captions[i]}
                        onChange={(value) => set((next) => { next.texts.captions[i] = value; })}
                        multiline
                        rows={2}
                      />
                    ))}
                  </Group>

                  <Group title="Love letter">
                    <TextField label="Letter title" value={config.texts.letterTitle} onChange={(value) => set((next) => { next.texts.letterTitle = value; })} />
                    {config.texts.letterBody.map((paragraph, index) => (
                      <div key={index} className="relative">
                        <TextField
                          label={`Paragraph ${index + 1}`}
                          value={paragraph}
                          onChange={(value) => set((next) => { next.texts.letterBody[index] = value; })}
                          multiline
                          rows={4}
                        />
                        {config.texts.letterBody.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              set((next) => { next.texts.letterBody.splice(index, 1); });
                              sound.back();
                            }}
                            className="absolute right-1 top-0 flex items-center gap-1 text-[8px] font-black uppercase tracking-wider text-[#b08f7d] transition hover:text-[#b71f3d]"
                          >
                            <Trash2 size={10} /> remove
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        set((next) => { next.texts.letterBody.push(''); });
                        sound.click();
                      }}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#d8c1ab] bg-white/50 py-2 text-[9px] font-black uppercase tracking-[0.18em] text-[#8a6a5c] transition hover:border-[#dc4f72] hover:text-[#b71f3d]"
                    >
                      <PenLine size={11} /> add a paragraph
                    </button>
                    <TextField label="Letter sign-off" value={config.texts.letterSignoff} onChange={(value) => set((next) => { next.texts.letterSignoff = value; })} />
                    <TextField label="TV caption" value={config.texts.tvCaption} onChange={(value) => set((next) => { next.texts.tvCaption = value; })} />
                  </Group>

                  <Group title="Final note">
                    <TextField label="Final headline" value={config.texts.finalTop} onChange={(value) => set((next) => { next.texts.finalTop = value; })} />
                    <TextField label="Final script line" value={config.texts.finalMain} onChange={(value) => set((next) => { next.texts.finalMain = value; })} />
                    <TextField label="Final message" value={config.texts.finalSub} onChange={(value) => set((next) => { next.texts.finalSub = value; })} multiline rows={2} />
                    <TextField label="Tiny footer line" value={config.texts.finalSmall} onChange={(value) => set((next) => { next.texts.finalSmall = value; })} />
                  </Group>
                </div>
              )}

              {tab === 'share' && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#ffb8c9] bg-gradient-to-br from-[#fff7f9] to-[#ffe9ef] p-3.5">
                    <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#8a1020]">
                      <Link2 size={12} /> shareable one-link
                    </p>
                    <p className="mt-1 text-[10px] font-semibold leading-snug text-[#a48674]">
                      Every word, passcode and photo is packed into the link itself. Send the clean link without the editor attached.
                    </p>
                    {cleanLink ? (
                      <textarea
                        readOnly
                        value={cleanLink}
                        rows={3}
                        onFocus={(event) => event.target.select()}
                        className="mt-2 w-full resize-none rounded-xl border border-[#e3c9a8] bg-white px-2.5 py-2 text-[10px] font-semibold text-[#6d4a3a] outline-none focus:ring-2 focus:ring-[#ffd6e0]"
                      />
                    ) : (
                      <div className="mt-2 h-16 animate-pulse rounded-xl bg-white/60" />
                    )}
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copy(cleanLink, 'Clean link')}
                        className="inline-flex items-center gap-1 rounded-full bg-[#b71f3d] px-3 py-1.5 text-[8px] font-black uppercase tracking-wider text-white transition hover:bg-[#8a1020]"
                      >
                        <Copy size={10} /> copy clean link
                      </button>
                      <button
                        type="button"
                        onClick={() => copy(editLink, 'Edit link')}
                        className="inline-flex items-center gap-1 rounded-full border border-[#e3c9a8] bg-white px-3 py-1.5 text-[8px] font-black uppercase tracking-wider text-[#7d1622] transition hover:border-[#ffb8c9] hover:bg-[#fff0f3]"
                      >
                        <Copy size={10} /> copy edit link
                      </button>
                    </div>
                    <p className={`mt-2 text-[9px] font-bold ${urlWarning ? 'text-[#b71f3d]' : 'text-[#a48674]'}`}>
                      {urlWarning
                        ? `That link is getting long (${formatBytes(urlSize)}). Some chat apps may cut it off — consider exporting the config JSON and deploying the site with it.`
                        : `Link size: ${formatBytes(urlSize)}. Small enough for messaging apps.`}
                    </p>
                  </div>

                  <Toggle
                    checked={!config.showEdit}
                    onChange={(checked) => set((next) => { next.showEdit = !checked; })}
                    label="Hide customize button for recipient"
                    description="The shared clean link should show only the surprise. Keep this on for the final gift."
                    danger
                  />

                  <div className="rounded-2xl border border-[#ead8c2] bg-white/55 p-3.5">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8a1020]">Export & deploy</p>
                    <div className="mt-2 grid gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          downloadFile('birthday-surprise-config.json', JSON.stringify(config, null, 2), 'application/json');
                          notify?.('Config JSON downloaded');
                        }}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#e3c9a8] bg-white px-3 py-2.5 text-left transition hover:border-[#ffb8c9] hover:bg-[#fff7f9]"
                      >
                        <span className="flex items-center gap-2 text-[10px] font-extrabold text-[#580c15]">
                          <FileJson size={15} className="text-[#b4405a]" /> Export config JSON
                        </span>
                        <Download size={13} className="text-[#b08f7d]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          downloadFile('birthday-surprise.html', buildStandaloneHtml(config), 'text/html');
                          notify?.('Standalone HTML downloaded');
                        }}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#e3c9a8] bg-white px-3 py-2.5 text-left transition hover:border-[#ffb8c9] hover:bg-[#fff7f9]"
                      >
                        <span className="flex items-center gap-2 text-[10px] font-extrabold text-[#580c15]">
                          <FileCode2 size={15} className="text-[#b4405a]" /> Export standalone HTML
                        </span>
                        <Download size={13} className="text-[#b08f7d]" />
                      </button>
                    </div>
                    <p className="mt-2 text-[9px] font-semibold leading-snug text-[#a48674]">
                      The HTML file redirects to this deployed surprise with your settings baked in. For a permanent client URL, use the copy clean link button above or replace
                      <span className="mx-1 rounded bg-white px-1 font-mono text-[8px]">public/config.json</span>
                      and redeploy.
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => importRef.current?.click()}
                        className="inline-flex items-center gap-1 rounded-full border border-[#e3c9a8] bg-white px-3 py-1.5 text-[8px] font-black uppercase tracking-wider text-[#7d1622] transition hover:border-[#ffb8c9]"
                      >
                        <Upload size={10} /> import JSON
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1 rounded-full border border-[#dc4f72]/25 bg-white px-3 py-1.5 text-[8px] font-black uppercase tracking-wider text-[#b71f3d] transition hover:bg-[#fff0f3]"
                      >
                        <RotateCcw size={10} /> reset everything
                      </button>
                    </div>
                    <input
                      ref={importRef}
                      type="file"
                      accept="application/json,.json"
                      className="hidden"
                      onChange={(event) => {
                        handleImport(event.target.files?.[0]);
                        event.target.value = '';
                      }}
                    />
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-[#e3c9a8] bg-white/60 p-3 text-[10px] font-semibold leading-snug text-[#a48674]">
                    <Heart size={14} className="mt-0.5 shrink-0 text-[#dc4f72]" fill="currentColor" />
                    <p>Tip: send the clean link on the morning of the birthday, and keep the edit link somewhere safe (like a note to yourself).</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#ead8c2] bg-[#fdf6ec] px-4 py-3">
              <span className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-[0.16em] text-[#b08f7d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3f7a52]" /> changes save automatically
              </span>
              <PillButton tone="red" size="sm" onClick={onClose}>
                Done
              </PillButton>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
