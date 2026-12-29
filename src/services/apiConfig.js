// Adresse du serveur IA : celle saisie dans Réglages, sinon celle du build, sinon ce PC.
const URL_KEY = 'elocution-ai-url';
export const DEFAULT_AI_BASE = (import.meta.env?.VITE_AI_URL || 'http://127.0.0.1:8765').replace(/\/+$/, '');

function readAiUrl() {
  try {
    return (typeof localStorage !== 'undefined' ? localStorage.getItem(URL_KEY) : '') || '';
  } catch {
    return '';
  }
}

// Renvoie l'adresse nettoyée, '' si vide, ou null si ce n'est pas une adresse http(s).
export function cleanAiUrl(value) {
  const text = (value || '').trim();
  if (!text) return '';
  try {
    const url = new URL(text);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return (url.origin + url.pathname).replace(/\/+$/, '');
  } catch {
    return null;
  }
}

export const AI_BASE = cleanAiUrl(readAiUrl()) || DEFAULT_AI_BASE;

export function setAiUrl(value) {
  const url = cleanAiUrl(value);
  if (url === null) return false;
  try {
    if (url && url !== DEFAULT_AI_BASE) localStorage.setItem(URL_KEY, url);
    else localStorage.removeItem(URL_KEY);
  } catch {
    /* ignore */
  }
  return true;
}

const KEY = 'elocution-access-code';

export function getAccessCode() {
  try {
    return (typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : '') || '';
  } catch {
    return '';
  }
}

// Événements pour le bandeau d'alerte « code d'accès IA » (voir AppLayout).
export const CODE_REJECTED_EVENT = 'elocution-code-rejected';
export const CODE_SAVED_EVENT = 'elocution-code-saved';

function emit(name) {
  try {
    if (typeof window !== 'undefined') window.dispatchEvent(new Event(name));
  } catch {
    /* ignore */
  }
}

// À appeler quand le serveur IA répond 401 : sans ça, la voix HD, la transcription
// et le coach tombent en panne sans que l'utilisateur comprenne pourquoi.
export function notifyCodeRejected() {
  emit(CODE_REJECTED_EVENT);
}

export function setAccessCode(code) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(KEY, code.trim());
    }
  } catch {
    /* ignore */
  }
  emit(CODE_SAVED_EVENT);
}

export function aiHeaders(extra = {}) {
  const c = getAccessCode();
  return c ? { ...extra, 'X-Access-Code': c } : { ...extra };
}
