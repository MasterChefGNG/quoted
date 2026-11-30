// The "Latest update" screen, shown once after each update.
// To announce a new update: give LATEST_UPDATE a new `id` and new notes, and bump VERSION in sw.js.
import { h, bigButton, mascot } from './ui.js';
import * as store from './store.js';

export const LATEST_UPDATE = {
  id: '2026-11-30-acts-3-4-quotes',
  date: '30 November 2026',
  notes: [
    "25 new quotes from Act 3, Scene 4 to Act 4, Scene 4. That's 57 quotes in all.",
    'Pick Act 4 in the setup to practise just the new ones.',
  ],
};

/**
 * Whether to show the screen: only if this update hasn't been seen yet, and only to someone who used
 * the app before it (a brand-new user has nothing to compare against, so it's marked seen quietly).
 */
export function shouldShowUpdate() {
  if (store.lastSeenUpdate() === LATEST_UPDATE.id) return false;
  if (!store.hasUsedAppBefore()) {
    store.markUpdateSeen(LATEST_UPDATE.id);
    return false;
  }
  return true;
}

/** Full-screen notice over the app, with the quoted mascot bobbing next to the heading. */
export function showUpdateScreen(onClosed = () => {}) {
  showFullScreen('Latest update', LATEST_UPDATE.date, LATEST_UPDATE.notes, () => {
    store.markUpdateSeen(LATEST_UPDATE.id);
    onClosed();
  });
}

/** A notice shown every time the app opens, until it's taken out here. Empty for none. */
export const NOTICE = [
  'Because of the new Android rules in 2027, the Android app may be down for maintenance until February 2027.',
];

export function showNoticeScreen() {
  if (NOTICE.length > 0) showFullScreen('Notice', '', NOTICE, () => {}, 'notice-screen');
}

// Added to <body> rather than the overlay layer, so redrawing a screen never removes it unseen.
function showFullScreen(title, subtitle, notes, onClosed, cls = '') {
  const close = () => {
    screen.classList.remove('open');
    setTimeout(() => screen.remove(), 220);
    onClosed();
  };
  const screen = h('div', { class: `update-screen ${cls}`, role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'update-title' },
    h('div', { class: 'update-body' },
      h('div', { class: 'update-head' },
        h('div', { class: 'update-mascot' }, mascot(84)),
        h('div', {},
          h('h1', { class: 'title', id: 'update-title', text: title }),
          subtitle ? h('p', { class: 'secondary', text: subtitle }) : null)),
      h('ul', { class: 'update-notes' }, notes.map((note) => h('li', { class: 'body', text: note })))),
    h('div', { class: 'bottom-bar' }, bigButton('Got it', close)));
  document.body.append(screen);
  requestAnimationFrame(() => screen.classList.add('open'));
}
