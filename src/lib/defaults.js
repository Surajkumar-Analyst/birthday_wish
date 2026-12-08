export const DEFAULT_CONFIG = {
  version: 1,
  passcode: '1112',
  showEdit: true,
  recipient: 'My Love',
  photos: {
    camera: '',
    tv: '',
    polaroids: ['', '', '', ''],
  },
  texts: {
    lockTitle: 'Enter a passcode',
    lockSub: 'A tiny surprise is waiting just for you',
    lockHint: 'Hint: our favourite date',
    wrongTitle: 'Wrong passcode',
    wrongSub: 'Aww, that is not it. Try once more, cutie pie.',

    hubTitle: 'Click on gifts to open',
    hubSub: 'Three little surprises, wrapped with love',
    giftLabels: ['Camera & cake', 'Cherished moments', 'A love letter'],

    gift1Kicker: 'a little snapshot of us',
    gift1Title: 'Happy Birthday',
    gift1Left:
      'Every year with you feels like the softest little miracle. Thank you for filling ordinary days with confetti, warm hugs and far too many snacks.',
    gift1Right:
      'I hope this birthday feels as special as you make my whole world feel. Keep smiling, keep shining, and please save me the first slice of cake.',

    cakeTitle: 'Make a wish',
    cakeSub: 'Blow your candle',
    cakeBlownSub: 'Click on the cake',
    wishLeft:
      'May your day be all soft edges, sweet surprises and belly laughs. You deserve every single good thing.',
    wishRight:
      'Close your eyes and make it count. I will be right here, wishing for the very same things too.',
    wishMade: 'Wish made!',
    sliceText: 'A slice for the birthday star',
    micPrompt: 'or blow into your mic',

    garlandTitle: 'Moments I Cherish With You',
    garlandSub: 'A tiny garland of my favourite memories',
    captions: [
      'The day we laughed until we cried',
      'Our little coffee adventure',
      'That golden-hour walk',
      'Just us, being us',
    ],

    letterTitle: 'To the love of my life...',
    letterBody: [
      'Somehow you turned an ordinary life into my favourite story. Every morning is a little brighter, every joke a little dumber, and every day a little softer because you are in it.',
      'Thank you for being my calm and my chaos, my biggest cheerleader and my favourite hello. Loving you is the easiest thing I have ever done.',
      'So here is to another year of us: more sleepy Sundays, more silly selfies, more cake, and a whole lot of annoying each other in the most loving way possible.',
    ],
    letterSignoff: 'Forever yours, always.',
    tvCaption: 'our little rerun',

    finalTop: 'I want to annoy you',
    finalMain: 'for the rest of my life',
    finalSub: 'Happy birthday, my favourite human.',
    finalSmall: 'made with love, for you',
  },
};

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function cloneConfig(config) {
  return JSON.parse(JSON.stringify(config));
}

export function mergeConfig(base = DEFAULT_CONFIG, patch) {
  const safeBase = cloneConfig(base);
  if (!isObject(patch)) return safeBase;

  const merged = {
    ...safeBase,
    ...patch,
    photos: { ...safeBase.photos, ...(isObject(patch.photos) ? patch.photos : {}) },
    texts: { ...safeBase.texts, ...(isObject(patch.texts) ? patch.texts : {}) },
  };

  const digits = String(patch.passcode ?? safeBase.passcode).replace(/\D/g, '').slice(0, 4);
  merged.passcode = digits.length === 4 ? digits : safeBase.passcode;

  const polaroids = patch.photos?.polaroids;
  merged.photos.polaroids = Array.from({ length: 4 }, (_, i) => {
    if (Array.isArray(polaroids)) return typeof polaroids[i] === 'string' ? polaroids[i] : '';
    return safeBase.photos.polaroids[i] ?? '';
  });
  merged.photos.camera = typeof merged.photos.camera === 'string' ? merged.photos.camera : '';
  merged.photos.tv = typeof merged.photos.tv === 'string' ? merged.photos.tv : '';

  const captions = patch.texts?.captions;
  merged.texts.captions = Array.from({ length: 4 }, (_, i) => {
    if (Array.isArray(captions)) return typeof captions[i] === 'string' ? captions[i] : '';
    return safeBase.texts.captions[i] ?? '';
  });

  const labels = patch.texts?.giftLabels;
  merged.texts.giftLabels = Array.from({ length: 3 }, (_, i) => {
    if (Array.isArray(labels)) return typeof labels[i] === 'string' ? labels[i] : '';
    return safeBase.texts.giftLabels[i] ?? '';
  });

  const body = patch.texts?.letterBody;
  merged.texts.letterBody =
    Array.isArray(body) && body.length
      ? body.map((p) => (typeof p === 'string' ? p : '')).filter((p) => p.trim().length > 0)
      : [...safeBase.texts.letterBody];
  if (!merged.texts.letterBody.length) merged.texts.letterBody = [...safeBase.texts.letterBody];

  merged.recipient = typeof merged.recipient === 'string' ? merged.recipient : safeBase.recipient;
  merged.showEdit = typeof merged.showEdit === 'boolean' ? merged.showEdit : safeBase.showEdit;
  merged.version = 1;

  return merged;
}

export const SCREEN_KEYS = {
  LOCK: 'lock',
  WRONG: 'wrong',
  HUB: 'hub',
  GIFT1: 'gift1',
  CAKE: 'cake',
  GIFT2: 'gift2',
  GIFT3: 'gift3',
  FINAL: 'final',
};
