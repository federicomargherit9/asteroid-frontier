/* =========================================================
   BINDINGS — associazioni tasti configurabili e metadati manuale
   ========================================================= */

export const DEFAULT_BINDINGS = {
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  up: ['KeyW', 'ArrowUp'],
  down: ['KeyS', 'ArrowDown'],
  accelerate: ['ShiftLeft', 'ShiftRight'],
  brake: ['KeyZ', 'KeyB'],
  boost: ['Space'],
  shield: ['KeyX'],
  ion: ['KeyF'],
  scan: ['KeyE'],
  nuke: ['KeyG'],
  stabilize: ['KeyQ'],
  repair: ['KeyH'],
  approach: ['KeyR'],
  target: ['KeyT'],
  cockpit: ['KeyC'],
  map: ['KeyM'],
  pause: ['Escape', 'KeyP'],
  help: ['F1', 'Slash'],
};

export const BINDING_ACTIONS = [
  { id: 'left', label: 'MANOVRA LATERALE SINISTRA', group: 'MOVIMENTO', touch: 'JOYSTICK ←' },
  { id: 'right', label: 'MANOVRA LATERALE DESTRA', group: 'MOVIMENTO', touch: 'JOYSTICK →' },
  { id: 'up', label: 'SALITA', group: 'MOVIMENTO', touch: 'JOYSTICK ↑' },
  { id: 'down', label: 'DISCESA', group: 'MOVIMENTO', touch: 'JOYSTICK ↓' },
  { id: 'accelerate', label: 'EMERGENZA · ACCELERA', group: 'VELOCITÀ', touch: 'ACCEL' },
  { id: 'brake', label: 'MANOVRA · RALLENTA', group: 'VELOCITÀ', touch: 'MANOVRA' },
  { id: 'boost', label: 'MANOVRA EVASIVA · IMPULSO', group: 'MANOVRE', touch: 'IMPULSO' },
  { id: 'stabilize', label: 'STABILIZZATORE GRAVITAZIONALE', group: 'MANOVRE', touch: 'STABILIZZA' },
  { id: 'repair', label: 'RIPARAZIONE SCAFO · MANUALE', group: 'SOPRAVVIVENZA', touch: 'RIPARA' },
  { id: 'shield', label: 'SCUDO DI EMERGENZA', group: 'MANOVRE', touch: 'SCUDO' },
  { id: 'ion', label: 'CANNONE IONIZZANTE', group: 'ARMAMENTO', touch: 'ION' },
  { id: 'nuke', label: 'CARICA NUCLEARE', group: 'ARMAMENTO', touch: 'NUKE' },
  { id: 'scan', label: 'SCANSIONE SCIENTIFICA', group: 'SENSORI', touch: 'SCAN' },
  { id: 'target', label: 'SELEZIONA CONTATTO RADAR', group: 'SENSORI', touch: 'TARGET' },
  { id: 'approach', label: 'AVVICINAMENTO ASSISTITO', group: 'SENSORI', touch: 'AVVICINA' },
  { id: 'cockpit', label: 'CAMBIO VISUALE', group: 'INTERFACCIA', touch: 'VISUALE' },
  { id: 'map', label: 'MAPPA MISSIONE', group: 'INTERFACCIA', touch: 'MAPPA' },
  { id: 'pause', label: 'PAUSA', group: 'INTERFACCIA', touch: 'PAUSA' },
  { id: 'help', label: 'MANUALE DI VOLO', group: 'INTERFACCIA', touch: '?' },
];

export const KEYBOARD_ROWS = [
  ['Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'],
  ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'],
  ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
  ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'],
  ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'],
  ['ControlLeft', 'AltLeft', 'Space', 'AltRight', 'ControlRight'],
];

const KEY_LABELS = {
  Escape: 'ESC',
  Backquote: '`',
  Minus: '-',
  Equal: '=',
  Backspace: '⌫',
  Tab: 'TAB',
  BracketLeft: '[',
  BracketRight: ']',
  Backslash: '\\',
  CapsLock: 'CAPS',
  Semicolon: ';',
  Quote: "'",
  Enter: 'INVIO',
  ShiftLeft: 'SHIFT',
  ShiftRight: 'SHIFT',
  ControlLeft: 'CTRL',
  ControlRight: 'CTRL',
  AltLeft: 'ALT',
  AltRight: 'ALT',
  Space: 'SPAZIO',
  Slash: '/',
  Comma: ',',
  Period: '.',
  ArrowLeft: '←',
  ArrowRight: '→',
  ArrowUp: '↑',
  ArrowDown: '↓',
};

export function keyLabel(code) {
  if (!code) return '—';
  if (KEY_LABELS[code]) return KEY_LABELS[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  return code.toUpperCase();
}

export function cloneBindings(bindings) {
  const out = {};
  for (const [key, value] of Object.entries(DEFAULT_BINDINGS)) {
    const custom = bindings?.[key];
    out[key] = Array.isArray(custom) && custom.length ? [...custom] : [...value];
  }
  return out;
}

export function actionLabel(id) {
  return BINDING_ACTIONS.find((a) => a.id === id)?.label || id.toUpperCase();
}

export function actionForCode(bindings, code) {
  for (const [action, codes] of Object.entries(bindings || DEFAULT_BINDINGS)) {
    if (codes.includes(code)) return action;
  }
  return null;
}
