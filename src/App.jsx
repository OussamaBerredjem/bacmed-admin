import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { pages } from './pages/pages.js';

const API_BASE = 'http://127.0.0.1:3000';
const LOGO = 'http://127.0.0.1:3000/uploads/logo.png';
const TOKEN_KEYS = [
  'bacmed_dashboard_token', 'token', 'authToken', 'accessToken', 'adminToken',
  'walid_admin_token', 'wa_token', 'wa_ads_token', 'bacmed_ads_admin_token', 'wa_admin_token'
];
const BASE_KEYS = [
  'wa_admin_api_base', 'wa_admin_api_base_url', 'wa_base_url', 'wa_ads_base_url',
  'bacmed_ads_api_base', 'walid_api_base_url'
];
const USER_KEYS = ['wa_user', 'user', 'currentUser', 'adminUser', 'walid_user', 'authUser'];

function readToken() {
  for (const key of TOKEN_KEYS) {
    const value = localStorage.getItem(key);
    if (value) return value;
  }
  return '';
}
function saveSession(result) {
  const token = result?.token;
  if (!token) throw new Error('لم يُرجع الخادم رمز الدخول.');
  TOKEN_KEYS.forEach((key) => localStorage.setItem(key, token));
  BASE_KEYS.forEach((key) => localStorage.setItem(key, API_BASE));
  const user = result.user ?? result.admin ?? result.data?.user ?? null;
  if (user) USER_KEYS.forEach((key) => localStorage.setItem(key, JSON.stringify(user)));
  if (user?.id != null) {
    localStorage.setItem('userId', String(user.id));
    localStorage.setItem('wa_user_id', String(user.id));
  }
  if (user?.email) localStorage.setItem('wa_email', user.email);
  if (user?.role) {
    localStorage.setItem('userRole', user.role);
    localStorage.setItem('wa_role', user.role);
  }
  localStorage.setItem('bacmed-drawer-theme', localStorage.getItem('bacmed-drawer-theme') || 'light');
  return token;
}
function clearSession() {
  [...TOKEN_KEYS, ...USER_KEYS, 'userId', 'wa_user_id', 'wa_email', 'userRole', 'wa_role'].forEach((key) => localStorage.removeItem(key));
}

function Icon({ name, size = 19 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    users: <><path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20"/><circle cx="9" cy="7" r="4"/><path d="M20 20v-1.5a4 4 0 0 0-3-3.87M16 3.2a4 4 0 0 1 0 7.6"/></>,
    student: <><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20"/></>,
    package: <><path d="m12 3 9 5-9 5-9-5z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/></>,
    video: <><rect x="3" y="5" width="14" height="14" rx="2"/><path d="m17 10 4-3v10l-4-3"/></>,
    exam: <><path d="M8 3h8l4 4v14H4V3z"/><path d="M8 11h8M8 15h8M8 7h4"/></>,
    quiz: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.7 1.5c-.9 1.1-2.2 1.4-2.2 3M12 17.5h.01"/></>,
    flash: <><path d="m13 2-9 12h7l-1 8 10-13h-7z"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    megaphone: <><path d="m3 11 17-6v14L3 13zM3 11v2M8 14l2 6h4l-3-5"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></>,
    moon: <><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    category: <><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></>,
    monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
    tune: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="17" r="2" fill="currentColor"/></>,
    bookOpen: <><path d="M2 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H2zM22 4h-7a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h7z"/></>,
  };
  return <svg {...common}>{paths[name] || paths.category}</svg>;
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (event) => {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(), password, type,
          device: { deviceId: 'bacmed-ads-studio-web', platform: 'web', model: 'Browser', appVersion: '1.0.0' }
        })
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.message || result?.error || `تعذر تسجيل الدخول (${response.status})`);
      onLogin(result);
    } catch (e) { setError(e.message || 'تعذر الاتصال بالخادم.'); }
    finally { setBusy(false); }
  };
  return <main className="login-page">
    <div className="login-card">
      <div className="login-brand"><img src={LOGO} alt="شعار أكاديمية وليد" onError={(e)=>{e.currentTarget.style.visibility='hidden';}}/><div><b>BACMED</b><span>لوحة الإدارة</span></div></div>
      <div className="login-heading"><h1>تسجيل الدخول</h1><p>سجّل الدخول للمتابعة إلى لوحة التحكم.</p></div>
      <form onSubmit={submit}>
        <label>البريد الإلكتروني<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com" autoComplete="username" required dir="ltr"/></label>
        <label>كلمة المرور<div className="password-field"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" required dir="ltr"/><button type="button" onClick={()=>setShowPassword(v=>!v)}>{showPassword?'إخفاء':'إظهار'}</button></div></label>
        <label>نوع الحساب<select value={type} onChange={e=>setType(e.target.value)}><option value="admin">Admin</option><option value="owner">Owner</option></select></label>
        {error && <div className="login-error" role="alert">{error}</div>}
        <button className="login-submit" disabled={busy}>{busy?'جارٍ تسجيل الدخول…':'تسجيل الدخول'}</button>
      </form>
      <div className="login-foot">أكاديمية وليد · BACMED</div>
    </div>
  </main>;
}

const LEGACY_DASHBOARD_STYLES = `
/* BACMED shared page shell */
html, body { width:100% !important; min-width:0 !important; margin:0 !important; }
#drawer, .drawer, .drawer-backdrop, #topbar, .topbar, #app > aside { display:none !important; }
.shell { width:100% !important; min-height:100vh !important; }
.main-col { width:100% !important; min-width:0 !important; flex:1 1 100% !important; }
#app { width:100% !important; min-width:0 !important; }
#app > main { width:100% !important; max-width:none !important; margin-inline:0 !important; }

/* Shared KPI cards: same component anatomy and proportions as admin/teacher */
body.kpi-unified .kpi-grid,
body.kpi-unified .kpis {
  display:grid !important;
  grid-template-columns:repeat(4,minmax(0,1fr)) !important;
  gap:16px !important;
  align-items:stretch !important;
  margin-block:12px 16px !important;
}
body.kpi-unified .kpi-card {
  box-sizing:border-box !important;
  min-width:0 !important;
  min-height:190px !important;
  background:var(--surface,#fff) !important;
  color:var(--navy,#172b39) !important;
  border:1px solid rgba(226,232,240,.9) !important;
  border-radius:18px !important;
  padding:20px !important;
  box-shadow:0 2px 6px rgba(15,23,42,.03),0 8px 24px -14px rgba(15,23,42,.14) !important;
  display:flex !important;
  flex-direction:column !important;
  justify-content:flex-start !important;
  gap:16px !important;
  position:relative !important;
  overflow:hidden !important;
  text-align:initial !important;
  transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s cubic-bezier(.22,1,.36,1),border-color .22s ease !important;
}
body.kpi-unified .kpi-card:hover {
  transform:translateY(-2px) !important;
  border-color:#cbd5e1 !important;
  box-shadow:0 6px 14px rgba(15,23,42,.05),0 18px 34px -18px rgba(15,23,42,.2) !important;
}
body.kpi-unified .kpi-card.featured {
  background:linear-gradient(135deg,#0d2238 0%,#10454a 55%,#12715c 100%) !important;
  border-color:rgba(255,255,255,.08) !important;
  color:#fff !important;
  box-shadow:0 12px 28px -12px rgba(18,113,92,.48),0 4px 12px rgba(13,34,56,.2) !important;
}
body.kpi-unified .kpi-card.featured::after {
  width:180px !important; height:180px !important; inset-inline-start:-45px !important; top:-65px !important;
  opacity:1 !important;
  background:radial-gradient(circle,rgba(242,179,61,.22) 0%,rgba(242,179,61,0) 68%) !important;
}
body.kpi-unified .kpi-card.featured .kpi-label { color:#f8fafc !important; }
body.kpi-unified .kpi-card.featured .kpi-sub { color:rgba(226,232,240,.78) !important; }
body.kpi-unified .kpi-card.featured .kpi-value { color:#fff !important; }
body.kpi-unified .kpi-card.featured .kpi-unit { color:#fcd34d !important; }
body.kpi-unified .kpi-card.featured .kpi-meter { background:rgba(255,255,255,.14) !important; }
body.kpi-unified .kpi-card.featured .kpi-breakdown { border-top-color:rgba(255,255,255,.14) !important; gap:10px !important; flex-wrap:nowrap !important; }
body.kpi-unified .kpi-icon-badge.glass {
  background:rgba(255,255,255,.12) !important; color:#fcd34d !important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.16) !important; backdrop-filter:blur(6px) !important;
}
body.kpi-unified .kpi-trend-pill.glass {
  background:rgba(255,255,255,.12) !important; color:#fde68a !important;
  border:1px solid rgba(253,230,138,.28) !important;
}
body.kpi-unified .kpi-card.featured .kpi-split-col { display:flex !important; flex-direction:column !important; gap:2px !important; flex:1 !important; min-width:0 !important; }
body.kpi-unified .kpi-card.featured .kpi-split-col + .kpi-split-col { border-inline-start:1px solid rgba(255,255,255,.16) !important; padding-inline-start:10px !important; }
body.kpi-unified .kpi-split-lbl { display:inline-flex !important; align-items:center !important; gap:5px !important; font-size:11px !important; font-weight:600 !important; color:rgba(226,232,240,.8) !important; white-space:nowrap !important; }
body.kpi-unified .kpi-split-val { color:#fff !important; font-size:13.5px !important; font-weight:800 !important; direction:ltr !important; text-align:right !important; font-variant-numeric:tabular-nums !important; white-space:nowrap !important; }
body.kpi-unified .kpi-split-val small { color:rgba(226,232,240,.72) !important; font-size:10px !important; font-weight:700 !important; margin-inline-start:2px !important; }
body.kpi-unified .kpi-card.featured .kpi-stat-item { color:rgba(226,232,240,.78) !important; }
body.kpi-unified .kpi-card.featured .kpi-stat-item b { color:#fff !important; }
body.kpi-unified[data-dashboard-page="students"] .kpi-card.wallet::after { background:radial-gradient(circle,rgba(79,70,229,.11) 0%,transparent 70%) !important; }
body.kpi-unified[data-dashboard-page="students"] .kpi-card.spend::after { background:radial-gradient(circle,rgba(239,68,68,.10) 0%,transparent 70%) !important; }
body.kpi-unified[data-dashboard-page="students"] .kpi-card.deposit::after { background:radial-gradient(circle,rgba(2,132,199,.11) 0%,transparent 70%) !important; }
body.kpi-unified[data-dashboard-page="students"] .kpi-card::before { display:none !important; content:none !important; }
body.kpi-unified .kpi-card::after {
  content:"" !important;
  position:absolute !important;
  inset-inline-start:-36px !important;
  top:-42px !important;
  width:120px !important;
  height:120px !important;
  border-radius:50% !important;
  pointer-events:none !important;
  opacity:.45 !important;
  background:radial-gradient(circle,rgba(19,42,70,.07) 0%,transparent 70%) !important;
}
body.kpi-unified .kpi-top {
  display:flex !important;
  align-items:flex-start !important;
  justify-content:space-between !important;
  gap:10px !important;
  position:relative !important;
  z-index:1 !important;
  min-width:0 !important;
}
body.kpi-unified .kpi-meta { display:flex !important; align-items:center !important; gap:10px !important; min-width:0 !important; }
body.kpi-unified .kpi-icon-badge {
  width:42px !important; height:42px !important; min-width:42px !important; min-height:42px !important;
  border-radius:13px !important; display:grid !important; place-items:center !important;
  font-size:17px !important; flex-shrink:0 !important; box-shadow:none !important;
}
body.kpi-unified .kpi-icon-badge.navy { background:linear-gradient(135deg,#edf2f8,#dfe8f3) !important; color:#132a46 !important; box-shadow:inset 0 0 0 1px rgba(19,42,70,.08) !important; }
body.kpi-unified .kpi-icon-badge.indigo { background:linear-gradient(135deg,#eef2ff,#e0e7ff) !important; color:#4f46e5 !important; box-shadow:inset 0 0 0 1px rgba(79,70,229,.12) !important; }
body.kpi-unified .kpi-icon-badge.info { background:linear-gradient(135deg,#f0f9ff,#e0f2fe) !important; color:#0284c7 !important; box-shadow:inset 0 0 0 1px rgba(2,132,199,.12) !important; }
body.kpi-unified .kpi-icon-badge.emerald { background:linear-gradient(135deg,#ecfdf5,#d1fae5) !important; color:#059669 !important; box-shadow:inset 0 0 0 1px rgba(5,150,105,.12) !important; }
body.kpi-unified .kpi-icon-badge.amber { background:linear-gradient(135deg,#fffbeb,#fef3c7) !important; color:#b45309 !important; box-shadow:inset 0 0 0 1px rgba(180,83,9,.12) !important; }
body.kpi-unified .kpi-icon-badge.red { background:linear-gradient(135deg,#fef2f2,#fee2e2) !important; color:#dc2626 !important; box-shadow:inset 0 0 0 1px rgba(220,38,38,.12) !important; }
body.kpi-unified .kpi-label {
  display:block !important; color:var(--navy,#172b39) !important; font-size:13.5px !important;
  font-weight:800 !important; line-height:1.25 !important; white-space:nowrap !important;
  overflow:hidden !important; text-overflow:ellipsis !important;
}
body.kpi-unified .kpi-sub { color:var(--text-muted,#91a1aa) !important; font-size:11px !important; font-weight:600 !important; margin-top:2px !important; white-space:nowrap !important; }
body.kpi-unified .kpi-trend-pill {
  display:inline-flex !important; align-items:center !important; gap:4px !important; padding:3px 9px !important;
  border-radius:999px !important; font-size:11px !important; font-weight:800 !important;
  white-space:nowrap !important; flex-shrink:0 !important; font-variant-numeric:tabular-nums !important;
}
body.kpi-unified .kpi-trend-pill.emerald { background:#ecfdf5 !important; color:#047857 !important; border:1px solid #bbf7d0 !important; }
body.kpi-unified .kpi-trend-pill.indigo { background:#eef2ff !important; color:#4338ca !important; border:1px solid #c7d2fe !important; }
body.kpi-unified .kpi-trend-pill.info { background:#f0f9ff !important; color:#0369a1 !important; border:1px solid #bae6fd !important; }
body.kpi-unified .kpi-trend-pill.amber { background:#fffbeb !important; color:#a16207 !important; border:1px solid #fde68a !important; }
body.kpi-unified .kpi-trend-pill.red { background:#fef2f2 !important; color:#b91c1c !important; border:1px solid #fecaca !important; }
body.kpi-unified .kpi-value-row {
  display:flex !important; align-items:baseline !important; gap:7px !important;
  position:relative !important; z-index:1 !important; min-width:0 !important;
}
body.kpi-unified .kpi-value, body.kpi-unified .kpi-main-num {
  color:var(--navy,#172b39) !important; font-size:31px !important; font-weight:800 !important;
  line-height:1.05 !important; letter-spacing:-.025em !important; font-variant-numeric:tabular-nums !important;
  direction:ltr !important; text-align:right !important;
}
body.kpi-unified .kpi-unit { color:var(--text-muted,#647786) !important; font-size:12.5px !important; font-weight:700 !important; white-space:nowrap !important; }
body.kpi-unified .kpi-footer {
  margin-top:auto !important; display:flex !important; flex-direction:column !important; gap:10px !important;
  position:relative !important; z-index:1 !important; min-width:0 !important;
}
/* Jalsat overview: compact KPI cards without the meter line or footer caption row. */
body.kpi-unified[data-dashboard-page="jalsas"] .kpi-card {
  min-height:146px !important;
  gap:12px !important;
}
body.kpi-unified[data-dashboard-page="jalsas"] .kpi-footer {
  display:none !important;
}
body.kpi-unified .kpi-meter {
  width:100% !important; height:6px !important; border-radius:999px !important; background:#edf1f5 !important;
  display:flex !important; overflow:hidden !important; gap:2px !important;
}
body.kpi-unified .kpi-seg { height:100% !important; border-radius:999px !important; min-width:0 !important; transition:width .45s cubic-bezier(.22,1,.36,1) !important; }
body.kpi-unified .kpi-seg.emerald { background:#10b981 !important; }
body.kpi-unified .kpi-seg.amber { background:#f59e0b !important; }
body.kpi-unified .kpi-seg.red { background:#ef4444 !important; }
body.kpi-unified .kpi-seg.indigo { background:#4f46e5 !important; }
body.kpi-unified .kpi-seg.info { background:#0284c7 !important; }
body.kpi-unified .kpi-seg.navy { background:#64748b !important; }
body.kpi-unified .kpi-seg.slate { background:#94a3b8 !important; }
body.kpi-unified .kpi-seg.mint { background:#34d399 !important; }
body.kpi-unified .kpi-seg.gold { background:#fcd34d !important; }
body.kpi-unified .kpi-breakdown {
  display:flex !important; align-items:center !important; justify-content:space-between !important;
  gap:8px !important; padding-top:10px !important; border-top:1px solid #eef2f6 !important;
  flex-wrap:wrap !important; min-width:0 !important;
}
body.kpi-unified .kpi-stat-item {
  display:inline-flex !important; align-items:center !important; gap:5px !important;
  color:var(--text-muted,#647786) !important; font-size:11.5px !important; font-weight:700 !important;
  white-space:nowrap !important; font-variant-numeric:tabular-nums !important;
}
body.kpi-unified .kpi-stat-item b { color:var(--navy,#172b39) !important; font-size:12.5px !important; font-weight:800 !important; }
body.kpi-unified .kpi-dot { width:8px !important; height:8px !important; border-radius:50% !important; flex:0 0 auto !important; display:inline-block !important; }
body.kpi-unified .kpi-dot.emerald { background:#10b981 !important; }
body.kpi-unified .kpi-dot.amber { background:#f59e0b !important; }
body.kpi-unified .kpi-dot.red { background:#ef4444 !important; }
body.kpi-unified .kpi-dot.indigo { background:#4f46e5 !important; }
body.kpi-unified .kpi-dot.info { background:#0284c7 !important; }
body.kpi-unified .kpi-dot.navy { background:#64748b !important; }
body.kpi-unified .kpi-dot.slate { background:#94a3b8 !important; }
body.kpi-unified .kpi-dot.mint { background:#34d399 !important; }
body.kpi-unified .kpi-dot.gold { background:#fcd34d !important; }
html[data-theme="dark"] body.kpi-unified .kpi-card { background:#152334 !important; color:#e6edf3 !important; border-color:#293c50 !important; box-shadow:0 2px 8px rgba(0,0,0,.16) !important; }
html[data-theme="dark"] body.kpi-unified .kpi-label, html[data-theme="dark"] body.kpi-unified .kpi-value, html[data-theme="dark"] body.kpi-unified .kpi-main-num, html[data-theme="dark"] body.kpi-unified .kpi-stat-item b { color:#eef4f8 !important; }
html[data-theme="dark"] body.kpi-unified .kpi-sub, html[data-theme="dark"] body.kpi-unified .kpi-unit, html[data-theme="dark"] body.kpi-unified .kpi-stat-item { color:#aab9c5 !important; }
html[data-theme="dark"] body.kpi-unified .kpi-breakdown { border-top-color:rgba(226,232,240,.12) !important; }
html[data-theme="dark"] body.kpi-unified .kpi-card.featured { background:linear-gradient(135deg,#0d2238 0%,#10454a 55%,#12715c 100%) !important; color:#fff !important; }
html[data-theme="dark"] body.kpi-unified .kpi-card.featured .kpi-label,
html[data-theme="dark"] body.kpi-unified .kpi-card.featured .kpi-value,
html[data-theme="dark"] body.kpi-unified .kpi-card.featured .kpi-split-val { color:#fff !important; }
html[data-theme="dark"] body.kpi-unified .kpi-card.featured .kpi-unit { color:#fcd34d !important; }
html[data-theme="dark"] body.kpi-unified .kpi-card.featured .kpi-breakdown { border-top-color:rgba(255,255,255,.14) !important; }
html[data-theme="dark"] body.kpi-unified .kpi-meter { background:#26384a !important; }
@media (max-width:1100px) {
  body.kpi-unified .kpi-grid, body.kpi-unified .kpis { grid-template-columns:repeat(2,minmax(0,1fr)) !important; }
}
@media (max-width:560px) {
  body.kpi-unified .kpi-grid, body.kpi-unified .kpis { grid-template-columns:1fr !important; gap:10px !important; }
  body.kpi-unified .kpi-card { padding:15px !important; }
}
/* Jalsat overview keeps all four summary cards in one horizontal row. */
@media (max-width:1100px) {
  body.kpi-unified[data-dashboard-page="jalsas"] .kpis {
    grid-template-columns:repeat(4,minmax(0,1fr)) !important;
    gap:10px !important;
  }
  body.kpi-unified[data-dashboard-page="jalsas"] .kpi-card {
    min-height:132px !important;
    padding:14px !important;
    gap:9px !important;
  }
  body.kpi-unified[data-dashboard-page="jalsas"] .kpi-icon-badge {
    width:36px !important; height:36px !important; min-width:36px !important; min-height:36px !important;
    border-radius:11px !important; font-size:15px !important;
  }
  body.kpi-unified[data-dashboard-page="jalsas"] .kpi-label { font-size:12px !important; }
  body.kpi-unified[data-dashboard-page="jalsas"] .kpi-sub { font-size:10px !important; }
  body.kpi-unified[data-dashboard-page="jalsas"] .kpi-value { font-size:26px !important; }
  body.kpi-unified[data-dashboard-page="jalsas"] .kpi-trend-pill { font-size:10px !important; padding:2px 7px !important; }
}
@media (max-width:700px) {
  body.kpi-unified[data-dashboard-page="jalsas"] .kpis {
    grid-template-columns:repeat(4,minmax(172px,1fr)) !important;
    overflow-x:auto !important;
    overscroll-behavior-x:contain !important;
    scroll-snap-type:x proximity !important;
    padding-bottom:5px !important;
  }
  body.kpi-unified[data-dashboard-page="jalsas"] .kpi-card { scroll-snap-align:start !important; }
}

`;

function enhanceLegacyFrame(frame, pageId, theme) {
  try {
    const doc = frame.contentDocument;
    if (!doc?.head) return;
    doc.documentElement.dataset.theme = theme;
    if (doc.body) {
      doc.body.dataset.dashboardPage = pageId;
      doc.body.classList.toggle('kpi-unified', ['students', 'mowajihin', 'jalsas'].includes(pageId));
    }
    const token = readToken();
    if (token && ['jalsas', 'mowajihin'].includes(pageId)) localStorage.setItem('wa_admin_token', token);
    if (token && ['courses', 'packs'].includes(pageId)) localStorage.setItem('token', token);
    let style = doc.getElementById('bacmed-shared-dashboard-style');
    if (!style) {
      style = doc.createElement('style');
      style.id = 'bacmed-shared-dashboard-style';
      doc.head.appendChild(style);
    }
    style.textContent = LEGACY_DASHBOARD_STYLES;
  } catch (error) {
    console.warn('Could not apply shared BACMED styles to page:', pageId, error);
  }
}

function Dashboard({ page, onNavigate, onLogout }) {
  const legacyFrameRef = useRef(null);
  const [collapsed, setCollapsed] = useState(localStorage.getItem('bacmed-drawer-collapsed') === '1');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('bacmed-drawer-theme') || 'light');
  const [imageFailed, setImageFailed] = useState(false);
  // The legacy screens share this browser origin and read different historical
  // localStorage aliases. Populate the aliases before their iframe scripts boot.
  const sharedToken = readToken();
  if (sharedToken) {
    TOKEN_KEYS.forEach((key) => {
      if (localStorage.getItem(key) !== sharedToken) localStorage.setItem(key, sharedToken);
    });
  }
  BASE_KEYS.forEach((key) => {
    if (localStorage.getItem(key) !== API_BASE) localStorage.setItem(key, API_BASE);
  });
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('bacmed-drawer-theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('bacmed-drawer-collapsed', collapsed ? '1' : '0'); }, [collapsed]);
  useEffect(() => { if (legacyFrameRef.current) enhanceLegacyFrame(legacyFrameRef.current, page, theme); }, [page, theme]);
  const groups = useMemo(() => {
    const result = [];
    for (const p of pages) {
      const group = result.find(g => g.name === p.group);
      if (group) group.items.push(p); else result.push({ name:p.group, items:[p] });
    }
    return result;
  }, []);
  const current = pages.find(p=>p.id===page) || pages[0];
  const frameSrc = current.file ? `/legacy/${current.file}${current.hash ? `#${current.hash}` : ''}` : null;
  return <div className={`dashboard ${collapsed?'is-collapsed':''} ${mobileOpen?'mobile-open':''}`}>
    <aside className="sidebar">
      <div className="sidebar-inner">
        <div className="sidebar-brand">
          <img src={LOGO} alt="أكاديمية وليد" onError={()=>setImageFailed(true)} style={imageFailed?{display:'none'}:{}} />
          <div className="brand-copy"><b>BACMED</b><span>لوحة الإدارة</span></div>
        </div>
        <nav className="sidebar-nav" aria-label="القائمة الرئيسية">
          {groups.map(group=><section className="nav-group" key={group.name}>
            <div className="nav-group-title">{group.name}</div>
            {group.items.map(item=><button key={item.id} className={`nav-item ${current.id===item.id?'active':''}`} title={collapsed?item.label:undefined} onClick={()=>{onNavigate(item.id);setMobileOpen(false);}}>
              <span className="nav-icon"><Icon name={iconFor(item.id)} /></span><span className="nav-label">{item.label}</span>
            </button>)}
          </section>)}
        </nav>
        <div className="sidebar-footer"><button className="logout-button" onClick={onLogout}><Icon name="logout"/><span>تسجيل الخروج</span></button></div>
      </div>
    </aside>
    {mobileOpen && <button className="mobile-backdrop" aria-label="إغلاق القائمة" onClick={()=>setMobileOpen(false)} />}
    <div className="workspace">
      <header className="appbar">
        <div className="appbar-start">
          <button className="menu-button" onClick={()=>{if(window.matchMedia('(max-width: 1100px)').matches)setMobileOpen(v=>!v);else setCollapsed(v=>!v);}} aria-label="فتح أو تصغير القائمة"><Icon name="menu" size={21}/></button>
          <div className="appbar-title">{current.label}</div>
        </div>
        <div className="appbar-actions">
          <button className="theme-button" onClick={()=>setTheme(v=>v==='dark'?'light':'dark')} aria-label={theme==='dark'?'الوضع الفاتح':'الوضع الداكن'}><Icon name={theme==='dark'?'sun':'moon'} size={19}/></button>
          <div className="appbar-avatar"><img src={LOGO} alt="أكاديمية وليد" onError={e=>e.currentTarget.style.display='none'}/></div>
        </div>
      </header>
      <main className="workspace-content">
        {frameSrc ? <iframe ref={legacyFrameRef} key={`${current.id}:${frameSrc}`} title={current.label} src={frameSrc} className="legacy-frame" onLoad={(event) => enhanceLegacyFrame(event.currentTarget, current.id, theme)} /> : <div className="empty-page" aria-label={current.label} />}
      </main>
    </div>
  </div>;
}
function iconFor(id) {
  return ({overview:'home',admins:'users',students:'student',teachers:'users',mowajihin:'users',devices:'monitor',courses:'book',packs:'package',jalsas:'video',exams:'exam',flashcards:'flash',quizzes:'quiz',zobda:'bookOpen',khatem:'layers',motabaa:'tune',mawzoun:'category','study-with-me':'video',catalog:'category',ads:'megaphone',notifications:'bell',dates:'calendar',profile:'user',security:'shield'})[id] || 'category';
}

export default function App() {
  const [token, setToken] = useState(readToken);
  const [page, setPage] = useState(()=>location.hash.replace(/^#\/?/,'') || 'overview');
  useEffect(()=>{
    const onHash=()=>setPage(location.hash.replace(/^#\/?/,'') || 'overview');
    const onStorage=(event)=>{
      if (event.key && TOKEN_KEYS.includes(event.key) && event.newValue === null) { clearSession(); setToken(''); }
    };
    window.addEventListener('hashchange',onHash); window.addEventListener('storage',onStorage);
    return ()=>{window.removeEventListener('hashchange',onHash);window.removeEventListener('storage',onStorage);};
  },[]);
  const navigate = useCallback((id)=>{ if(page===id) return; location.hash=`/${id}`; },[page]);
  const logout = useCallback(()=>{
    const tokenNow = readToken();
    if (tokenNow) fetch(`${API_BASE}/auth/logout`, { method:'POST', headers:{ Authorization:`Bearer ${tokenNow}` } }).catch(()=>{});
    clearSession(); setToken(''); location.hash='/login';
  },[]);
  const login = useCallback((result)=>{
    try { const value=saveSession(result); setToken(value); location.hash='/overview'; }
    catch(e){window.alert(e.message);}
  },[]);
  if (!token || page==='login') return <Login onLogin={login}/>;
  return <Dashboard page={page} onNavigate={navigate} onLogout={logout}/>;
}
