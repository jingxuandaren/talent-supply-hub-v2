// 公网（GitHub Pages）行为上报。
//
// 与内网共用同一套事件 schema 与同一个 /api/share/usage/events 免登录入口，
// 服务端按 Origin 白名单区分来源：GitHub Pages 来源会被强制标记为 external，
// 浏览器上传的 site 字段不被信任；公网 Origin 无权读取 /api/share/usage/overview。
//   1) 纯 fetch、不依赖任何 SSO/JWT，不携带凭证；
//   2) 中心服务当前仅内网可达，公网请求失败时静默进入有界重试，不影响页面。
//
// 待中心开通公网可达入口（公网网关/反向代理 + CORS）后，只需改 USAGE_CENTER_BASE，
// 无需改动业务代码即可真正回传并与内网数据在同一中心累计。

export type UsageSite = 'internal' | 'external';
export type UsageAction =
  | 'view'
  | 'navigate'
  | 'click'
  | 'download_success'
  | 'download_fail';

export type UsageEvent = {
  event_id: string;
  site: UsageSite;
  session_id: string;
  module: string;
  action: UsageAction;
  target: string;
  time: string;
  version: string;
  path: string;
  status?: 'success' | 'fail';
};

// 预留的中心地址（当前仅内网可达）。可通过 window.TALENT_USAGE_CENTER 覆盖为公网入口。
declare global {
  interface Window {
    TALENT_USAGE_CENTER?: string;
  }
}

const OUTBOX_KEY = 'talent_supply_usage_outbox';
const SESSION_KEY = 'talent_supply_usage_session_id';
const VERSION = 'usage-schema-v1';
const FLUSH_INTERVAL_MS = 5000;
const QUEUE_FLUSH_THRESHOLD = 10;
const MAX_BUFFER = 200;

let started = false;
const queue: UsageEvent[] = [];
let flushing = false;

function getCenterBase(): string {
  const override =
    typeof window !== 'undefined' ? window.TALENT_USAGE_CENTER : '';
  return (
    override || 'https://app-p3a6id10inbh.app-studio.bytedance.net'
  ).replace(/\/$/, '');
}

function cryptoId(prefix: string) {
  const random =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${random}`;
}

function getSessionId() {
  if (typeof window === 'undefined') return cryptoId('ssr');
  const existing = window.sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const next = cryptoId('session');
  window.sessionStorage.setItem(SESSION_KEY, next);
  return next;
}

function safePath() {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

function safeText(value: string) {
  return value
    .replace(/[?&][^\s]*/g, '')
    .replace(/[\u4e00-\u9fa5]{2,4}(?:老师|同学|经理|总)?/g, '[redacted]')
    .replace(/token|jwt|passport|session|authorization/gi, '[redacted]')
    .slice(0, 80);
}

function inferModule() {
  if (typeof window === 'undefined') return 'unknown';
  const moduleParam = new URLSearchParams(window.location.search).get('module');
  if (moduleParam) return safeText(moduleParam);
  return safePath().split('/').filter(Boolean)[0] || 'home';
}

function readOutbox(): UsageEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(
      window.sessionStorage.getItem(OUTBOX_KEY) || '[]',
    ) as UsageEvent[];
    return Array.isArray(parsed) ? parsed.slice(-MAX_BUFFER) : [];
  } catch {
    return [];
  }
}

function writeOutbox(events: UsageEvent[]) {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(
    OUTBOX_KEY,
    JSON.stringify(events.slice(-MAX_BUFFER)),
  );
}

async function flush() {
  if (flushing || typeof window === 'undefined') return;
  const pending = [...readOutbox(), ...queue.splice(0, queue.length)];
  if (!pending.length) return;
  flushing = true;
  try {
    const response = await fetch(`${getCenterBase()}/api/share/usage/events`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ events: pending }),
      keepalive: true,
      credentials: 'omit',
    });
    if (response.ok) {
      writeOutbox([]);
    } else {
      writeOutbox(pending);
    }
  } catch {
    // 公网通常无法直达内网中心：静默缓存，等待将来配置公网入口后补发。
    writeOutbox(pending);
  } finally {
    flushing = false;
  }
}

export function trackUsageEvent(input: {
  action: UsageAction;
  module?: string;
  target?: string;
  status?: 'success' | 'fail';
}) {
  if (typeof window === 'undefined') return;
  const event: UsageEvent = {
    event_id: cryptoId('evt'),
    site: 'external',
    session_id: getSessionId(),
    module: safeText(input.module ?? inferModule()),
    action: input.action,
    target: safeText(input.target ?? 'unknown'),
    time: new Date().toISOString(),
    version: VERSION,
    path: safePath(),
    status: input.status,
  };
  queue.push(event);
  if (queue.length >= QUEUE_FLUSH_THRESHOLD) void flush();
  return event;
}

export function initTalentUsageTracking() {
  if (typeof window === 'undefined' || started) return;
  started = true;
  void flush();
  setInterval(() => void flush(), FLUSH_INTERVAL_MS);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') void flush();
  });
  window.addEventListener('pagehide', () => void flush());

  trackUsageEvent({ action: 'view', target: document.title || 'page' });
  document.addEventListener('click', event => {
    const element = (event.target as Element | null)?.closest('a,button');
    if (!element) return;
    const tag = element.tagName.toLowerCase();
    const label =
      element.getAttribute('aria-label') || element.textContent?.trim() || tag;
    const href = element instanceof HTMLAnchorElement ? element.pathname : '';
    trackUsageEvent({
      action: tag === 'a' ? 'navigate' : 'click',
      target: href || label || tag,
    });
  });
}
