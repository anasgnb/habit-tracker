'use strict';
/* Habit Tracker — standalone PWA. Data lives on this device (localStorage). */

/* ---------- modern consistent icons (stroke style, drawn inline) ---------- */
const P = {
  'sunrise':'<path d="M12 3v4M5.6 7.6l2 2M18.4 7.6l-2 2"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M3 21h18M3 17h2M19 17h2"/>',
  'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  'cloud-sun':'<path d="M12 3v2M5 6l1.5 1.5M19 6l-1.5 1.5"/><circle cx="12" cy="10" r="3"/><path d="M7 21h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.2 15 3.5 3.5 0 0 0 7 21z"/>',
  'sunset':'<path d="M12 7V3M5.6 9.6l2-2M18.4 9.6l-2-2"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M3 21h18M3 17h2M19 17h2"/><path d="M12 7l-2 2.5h4z"/>',
  'moon':'<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/>',
  'flame':'<path d="M12 3c1 3-1.5 4.5-2.6 6C8.2 10.6 8 12 8 13.5A4.5 4.5 0 0 0 12.5 18 4.6 4.6 0 0 0 17 13.4c0-1.9-.8-3.2-1.7-4.6-.4 1-1 1.7-2 2.2.3-2.7-.3-5.7-1.3-8z"/><path d="M12 21a6.5 6.5 0 0 1-6.5-6.5c0-2 .8-3.7 1.8-5.2"/>',
  'book-open':'<path d="M12 6c-2-1.4-4.5-2-8-2v14c3.5 0 6 .6 8 2 2-1.4 4.5-2 8-2V4c-3.5 0-6 .6-8 2z"/><path d="M12 6v14"/>',
  'book':'<path d="M5 3h13a1 1 0 0 1 1 1v17H6a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
  'graduation':'<path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>',
  'pill':'<path d="M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7z"/><path d="M7 7l7 7"/>',
  'code':'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  'users':'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6.3M18.5 14.9c1.6.8 2.5 2.4 2.5 5.1"/>',
  'sparkles':'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z"/>',
  'dumbbell':'<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
  'heart':'<path d="M12 20.5S3.5 15.5 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3c0 6.2-8.5 11.2-8.5 11.2z"/>',
  'star':'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  'timer':'<path d="M10 2h4M12 6v6l3 2"/><circle cx="12" cy="14" r="8"/>',
  'coffee':'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a3 3 0 0 1 0 6H17M7 3.5c0 1-1 1.2-1 2.2M11 3.5c0 1-1 1.2-1 2.2"/>',
  'footprints':'<path d="M7 4a2.4 3.4 0 1 1 .1 6.8A2.4 3.4 0 0 1 7 4zM17 13a2.4 3.4 0 1 1 .1 6.8A2.4 3.4 0 0 1 17 13z"/><path d="M6 14.5c1.8 0 3 1.2 3 2.8S7.8 20 6.4 20 4 18.8 4 17.3s.6-2.8 2-2.8zM16 7.5c1.8 0 3 1.2 3 2.8s-1.2 2.7-2.6 2.7S14 11.8 14 10.3s.6-2.8 2-2.8z"/>',
  'droplets':'<path d="M12 3.5s6 6.6 6 11a6 6 0 1 1-12 0c0-4.4 6-11 6-11z"/>',
  'pen':'<path d="M17 3.5a2.8 2.8 0 0 1 4 4L8 20.5l-5 1.5L4.5 17z"/>',
  'target':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/>',
  'calendar':'<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  'landmark':'<path d="M12 3l9 5H3z"/><path d="M5 21v-9M9.7 21v-9M14.3 21v-9M19 21v-9M3 21h18"/>',
  'leaf':'<path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-14 15"/><path d="M5 19c2-6 6-10 11-12"/>',
  'wallet':'<path d="M3 7a2 2 0 0 1 2-2h13v3"/><path d="M3 7v10a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14" r="1.2"/>',
  'phone-off':'<path d="M5 4h4l1.5 4.5L8 10.5a12 12 0 0 0 5.5 5.5l2-2.5L20 15v4a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 6.2 2 2 0 0 1 5 4z"/><path d="M4 4l16 16"/>',
  'music':'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  'briefcase':'<rect x="3" y="8" width="18" height="12" rx="2.5"/><path d="M9 8V6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v2M3 13.5h18"/>',
  'home':'<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  'check':'<path d="M4.5 12.5l5 5L19.5 7"/>',
  'plus':'<path d="M12 5v14M5 12h14"/>',
  'chevron-down':'<path d="M5 9.5l7 7 7-7"/>',
  'chevron-right':'<path d="M9.5 5l7 7-7 7"/>',
  'chevron-left':'<path d="M14.5 5l-7 7 7 7"/>',
  'more':'<circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/>',
  'play':'<path d="M7 4.5l13 7.5-13 7.5z"/>',
  'pause':'<path d="M7 4.5v15M17 4.5v15"/>',
  'eye-off':'<path d="M4 4l16 16"/><path d="M9.9 5.2A9.5 9.5 0 0 1 12 5c5 0 8.5 4.5 9.5 7a12.6 12.6 0 0 1-3 3.9M6 7.5A12.4 12.4 0 0 0 2.5 12c1 2.5 4.5 7 9.5 7 1.4 0 2.7-.3 3.9-.9"/>',
  'edit':'<path d="M17 3.5a2.8 2.8 0 0 1 4 4L8 20.5l-5 1.5L4.5 17z"/>',
  'trash':'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
  'move':'<path d="M12 3v18M3 12h18M12 3L8.5 6.5M12 3l3.5 3.5M12 21l-3.5-3.5M12 21l3.5-3.5M3 12l3.5-3.5M3 12l3.5 3.5M21 12l-3.5-3.5M21 12l-3.5 3.5"/>',
  'tomorrow':'<path d="M4 5h11M11 2l3.5 3L11 8"/><path d="M20 19H9M13 16l-3.5 3L13 22"/>',
  'list':'<path d="M8.5 6h12M8.5 12h12M8.5 18h12"/><circle cx="4" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.4" fill="currentColor" stroke="none"/>',
  'download':'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
  'upload':'<path d="M12 15V4M7 8l5-5 5 5M4 20h16"/>',
  'sun-mode':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  'arrow-up':'<path d="M12 19V5M6 11l6-6 6 6"/>',
  'arrow-down':'<path d="M12 5v14M6 13l6 6 6-6"/>',
  'x':'<path d="M6 6l12 12M18 6L6 18"/>',
  'grip':'<circle cx="9" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.5" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.5" fill="currentColor" stroke="none"/>'
};
const icon = (name, size) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${size?`width="${size}" height="${size}"`:''} aria-hidden="true">${P[name]||P.star}</svg>`;

const TASK_ICONS = ['sunrise','sun','cloud-sun','sunset','moon','flame','book-open','book','graduation','pill','code','users','sparkles','dumbbell','heart','star','clock','timer','coffee','footprints','droplets','pen','target','calendar','landmark','leaf','wallet','music','briefcase','home'];
const COLORS = ['#0e7a5f','#0284c7','#e8930c','#ea580c','#4f46e5','#db2777','#059669','#7c3aed','#dc2626','#0891b2'];
const SLOTS = [
  {id:'fajr', label:'بعد صلاة الفجر', icon:'sunrise'},
  {id:'dhuhr', label:'بعد صلاة الظهر', icon:'sun'},
  {id:'asr', label:'بعد صلاة العصر', icon:'cloud-sun'},
  {id:'maghrib', label:'بعد صلاة المغرب', icon:'sunset'},
  {id:'isha', label:'بعد صلاة العشاء', icon:'moon'},
  {id:'none', label:'بدون وقت محدد', icon:'clock'}
];
const PRAYERS = [
  {id:'fajr', label:'الفجر', icon:'sunrise'},
  {id:'dhuhr', label:'الظهر', icon:'sun'},
  {id:'asr', label:'العصر', icon:'cloud-sun'},
  {id:'maghrib', label:'المغرب', icon:'sunset'},
  {id:'isha', label:'العشاء', icon:'moon'}
];
const LEVELS = ['مبتدئ','مداوم','مجتهد','متقن'];
const STORE_KEY = 'habitTrackerPWA.v1';

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2,'0');
const dateStr = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today = () => dateStr(new Date());
const parseDate = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const addDays = (s, n) => { const d = parseDate(s); d.setDate(d.getDate()+n); return dateStr(d); };
const uid = () => Math.random().toString(36).slice(2,10) + Date.now().toString(36).slice(-4);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- state ----------
   One single list. The prayers are tasks in the list and act as time
   markers; there are no prayer-section headers.

   ans's rules (2026-12-29):
   - Editing in the day (remove, drag, edit) applies to that day only and
     never touches the default list; tomorrow the task is back as default.
   - Editing the default list (add, edit, delete, drag) applies to all
     days but starts tomorrow, never today.
   Default habits therefore carry dated versions: the version effective
   today drives today's list, and a version starting tomorrow carries any
   default edit made today. Day-only changes live in removed / dayOrder /
   dayEdits, keyed by date. */
/* ans's own default list, exactly as he set it (2026-12-26 screenshots). */
const DEFAULT_LIST = [
  ['صلاة الفجر','sunrise','#0e7a5f','fajr','prayer'],
  ['اذكار الصباح','heart','#e8930c','fajr','task'],
  ['نقري الاولاد','book','#0e7a5f','fajr','task'],
  ['دواء لشعري','droplets','#0284c7','fajr','task'],
  ['درس اصبهاني','book-open','#0e7a5f','fajr','task'],
  ['فيديو او اثنين vibe coding','code','#dc2626','fajr','task'],
  ['صلاة الظهر','sun','#e8930c','dhuhr','prayer'],
  ['اذكار المساء','heart','#e8930c','dhuhr','task'],
  ['صلاة العصر','cloud-sun','#0284c7','asr','prayer'],
  ['دواء لشعري','droplets','#0284c7','asr','task'],
  ['صلاة المغرب','sunset','#ea580c','maghrib','prayer'],
  ['مراجعة حزب','book-open','#0e7a5f','maghrib','task'],
  ['صلاة العشاء','moon','#4f46e5','isha','prayer'],
  ['التكرار','users','#7c3aed','isha','task']
];
const defaultDate = () => addDays(today(), 1);
function makeHabit({title, icon:ic, color, slot, kind, targetMinutes=null, subjectId=null, sortOrder=0, from}){
  const h = {id:uid(), title, icon:ic, color, slot, kind,
    prayerId: kind==='prayer' ? slot : null,
    targetMinutes, subjectId, daysMask:127, sortOrder, createdDate:from,
    versions:[{from, to:null, title, icon:ic, color, slot,
      targetMinutes, subjectId, sortOrder}]};
  return h;
}
function seedState(){
  const t = today();
  return {
    version:2, theme:'dark', flameStart:t, defaultListApplied:true,
    habits: DEFAULT_LIST.map(([title,ic,color,slot,kind],i)=>
      makeHabit({title, icon:ic, color, slot, kind, sortOrder:i*10, from:t})),
    dayTasks:[], removed:{}, dayOrder:{}, dayEdits:{},
    completions:{}, progress:{},
    subjects:[], bank:0, bankApplied:{}, finalized:{}, timer:null
  };
}
/* Migrate a v1 state (or an imported old backup) in place, keeping every
   task, completion, subject and minute exactly as it was. */
function migrateState(data){
  if (!data || !Array.isArray(data.habits)) return seedState();
  const st = data;
  st.version = 2;
  st.theme = st.theme || 'dark';
  st.flameStart = st.flameStart || today();
  st.dayTasks = st.dayTasks || [];
  st.removed = st.removed || {};
  st.dayOrder = st.dayOrder || {};
  st.dayEdits = st.dayEdits || {};
  st.completions = st.completions || {};
  st.progress = st.progress || {};
  st.subjects = st.subjects || [];
  st.bank = st.bank || 0;
  st.bankApplied = st.bankApplied || {};
  st.finalized = st.finalized || {};
  if (!('timer' in st)) st.timer = null;
  st.habits.forEach((h,i)=>{
    if (h.kind === 'prayer' && !h.prayerId) h.prayerId = h.slot;
    if (!Array.isArray(h.versions) || !h.versions.length){
      h.versions = [{from:h.createdDate || st.flameStart || '2000-01-01', to:null,
        title:h.title, icon:h.icon, color:h.color, slot:h.slot || 'none',
        targetMinutes:h.targetMinutes ?? null, subjectId:h.subjectId ?? null,
        sortOrder: typeof h.sortOrder === 'number' ? h.sortOrder : i*10}];
    }
    h.versions.sort((a,b)=> a.from < b.from ? -1 : a.from > b.from ? 1 : 0);
  });
  st.dayTasks.forEach((t,i)=>{
    if (typeof t.sortOrder !== 'number') t.sortOrder = 1000 + i*10;
  });
  return st;
}
let state;
try {
  const raw = localStorage.getItem(STORE_KEY);
  state = raw ? migrateState(JSON.parse(raw)) : seedState();
} catch(e){ state = seedState(); }
/* One-time: put ans's full default list in place, adding only the entries
   that are missing (matched by title + slot) and keeping every existing
   entry and its completions untouched. Runs once, flagged in state, so
   later deletions by ans are respected. */
(function applyDefaultList(){
  if (state.defaultListApplied) return;
  const t = today();
  DEFAULT_LIST.forEach(([title,ic,color,slot,kind],i)=>{
    const existing = state.habits.find(h=>h.title===title && h.slot===slot);
    if (existing) return;
    state.habits.push(makeHabit({title, icon:ic, color, slot, kind, sortOrder:i*10, from:t}));
  });
  state.defaultListApplied = true;
})();
const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch(e){} };
save();

/* ---------- habit versions ---------- */
function versionAt(h, date){
  let found = null;
  for (const v of h.versions){
    if (v.from <= date && (!v.to || date < v.to)) found = v;
  }
  return found;
}
const latestVersion = h => h.versions[h.versions.length-1];
/* The version a default-list edit writes to: effective tomorrow, so today
   is never changed by a default edit. */
function tomorrowVersion(h){
  const eff = defaultDate();
  const current = versionAt(h, eff);
  if (current && current.from === eff) return current;
  const base = current || latestVersion(h);
  const v = {...base, from:eff, to:null};
  if (current) current.to = eff;
  h.versions.push(v);
  h.versions.sort((a,b)=> a.from < b.from ? -1 : a.from > b.from ? 1 : 0);
  return v;
}
function syncHabitTop(h){
  const v = latestVersion(h);
  Object.assign(h, {title:v.title, icon:v.icon, color:v.color, slot:v.slot,
    targetMinutes:v.targetMinutes, subjectId:v.subjectId, sortOrder:v.sortOrder});
}
const habitGoneOn = (h, date) => !!(h.deletedFrom && date >= h.deletedFrom);

/* ---------- day model ---------- */
function taskFromHabit(h, date, {forDefault=false}={}){
  if (habitGoneOn(h, date)) return null;
  const v = versionAt(h, date);
  if (!v) return null;
  const edit = forDefault ? null : (state.dayEdits[date] || {})[h.id];
  const dayOrder = forDefault ? null : (state.dayOrder[date] || {})['h:'+h.id];
  return {key:'h:'+h.id, habitId:h.id, prayerId:h.prayerId || null,
    title: edit?.title ?? v.title, icon: edit?.icon ?? v.icon,
    color: edit?.color ?? v.color, slot: v.slot, kind: h.kind,
    targetMinutes: edit && 'targetMinutes' in edit ? edit.targetMinutes : v.targetMinutes,
    subjectId: edit && 'subjectId' in edit ? edit.subjectId : v.subjectId,
    sortOrder: typeof dayOrder === 'number' ? dayOrder : v.sortOrder,
    isPrayer: h.kind==='prayer', isDayOnly:false};
}
function sortTasks(list){
  const sorted = list.slice().sort((a,b)=>
    a.sortOrder - b.sortOrder ||
    (a.isPrayer === b.isPrayer ? 0 : a.isPrayer ? -1 : 1));
  /* A task's prayer slot is simply the last prayer above it in the list. */
  let slot = 'none';
  for (const t of sorted){
    if (t.isPrayer) slot = t.prayerId || t.slot;
    t.slot = slot;
  }
  return sorted;
}
function tasksForDate(date){
  const dow = parseDate(date).getDay(); // 0 Sun
  const removed = new Set(state.removed[date] || []);
  const list = [];
  for (const h of state.habits){
    if (!(h.daysMask & (1 << dow))) continue;
    if (removed.has(h.id)) continue;
    const t = taskFromHabit(h, date);
    if (t) list.push(t);
  }
  for (const t of state.dayTasks){
    if (t.date !== date) continue;
    list.push({key:'d:'+t.id, dayTaskId:t.id, prayerId:null, title:t.title,
      icon:t.icon, color:t.color, slot:t.slot, kind:'task',
      targetMinutes:t.targetMinutes, subjectId:t.subjectId,
      sortOrder:t.sortOrder, isPrayer:false, isDayOnly:true});
  }
  return sortTasks(list);
}
/* The default list as it will stand tomorrow: what the default-list
   section shows and edits. */
function defaultTasks(){
  const date = defaultDate();
  const list = [];
  for (const h of state.habits){
    const t = taskFromHabit(h, date, {forDefault:true});
    if (t) list.push(t);
  }
  return sortTasks(list);
}
const orderBetween = (prev, next) =>
  prev == null && next == null ? 0 :
  prev == null ? next - 10 :
  next == null ? prev + 10 :
  prev + (next - prev) / 2;
/* Order value that puts a new task directly after the chosen prayer. */
function orderAfterPrayer(list, prayerId){
  if (!prayerId || prayerId === 'end')
    return orderBetween(list.length ? list[list.length-1].sortOrder : null, null);
  const i = list.findIndex(t=>t.isPrayer && t.prayerId === prayerId);
  if (i < 0) return orderBetween(list.length ? list[list.length-1].sortOrder : null, null);
  return orderBetween(list[i].sortOrder, i+1 < list.length ? list[i+1].sortOrder : null);
}
/* Order for a future day's task: directly after the chosen prayer on
   that day, behind any day-only tasks already scheduled there, so
   tasks added one after another keep the order ans added them in. */
function orderForFutureTask(date, prayerId, excludeId=null){
  const list = tasksForDate(date).filter(x=>x.dayTaskId !== excludeId);
  if (!prayerId || prayerId === 'end')
    return orderBetween(list.length ? list[list.length-1].sortOrder : null, null);
  let i = list.findIndex(t=>t.isPrayer && t.prayerId === prayerId);
  if (i < 0) return orderBetween(list.length ? list[list.length-1].sortOrder : null, null);
  while (i+1 < list.length && list[i+1].isDayOnly) i++;
  return orderBetween(list[i].sortOrder, i+1 < list.length ? list[i+1].sortOrder : null);
}
/* Scheduled tasks: day-only tasks whose date is still ahead. They are
   listed in their own section so ans can see, edit or delete them before
   their day; they never touch any day's percentage before that day. */
function scheduledTasks(){
  const t = today();
  return state.dayTasks
    .filter(x=>x.date > t)
    .slice()
    .sort((a,b)=> a.date < b.date ? -1 : a.date > b.date ? 1 :
      (a.sortOrder||0) - (b.sortOrder||0));
}
function scheduledPlacement(task){
  if (task.slot === 'end') return 'آخر القائمة';
  const inDay = tasksForDate(task.date).find(x=>x.dayTaskId===task.id);
  const slot = inDay ? inDay.slot : task.slot;
  const prayer = PRAYERS.find(pr=>pr.id===slot);
  return prayer ? `بعد صلاة ${prayer.label}` : 'في أول القائمة';
}
function scheduledDateLabel(date){
  const rel = date === addDays(today(),1) ? 'غدًا'
    : date === addDays(today(),2) ? 'بعد غد' : null;
  const full = new Intl.DateTimeFormat('ar',
    {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(parseDate(date));
  return rel ? `${rel} — ${full}` : full;
}
const minutesDone = (date,key) => (state.progress[date] && state.progress[date][key]) || 0;
function taskFraction(task, date){
  if (task.targetMinutes) return minutesDone(date, task.key) / task.targetMinutes;
  return (state.completions[date] || []).includes(task.key) ? 1 : 0;
}
const taskDone = (task,date) => taskFraction(task,date) >= 1;
function dayRawPct(date){
  const tasks = tasksForDate(date);
  if (!tasks.length) return 0;
  const sum = tasks.reduce((a,t)=>a+taskFraction(t,date),0);
  return sum / tasks.length * 100;
}
function dayPct(date){
  const raw = dayRawPct(date);
  let pct = Math.min(100, raw);
  if (state.bankApplied[date]) pct = Math.min(100, pct + state.bankApplied[date]);
  else if (date === today() && raw < 70 && state.bank > 0)
    pct = Math.min(70, pct + Math.min(state.bank, 70 - raw)); // virtual draw, settled when the day passes
  return pct;
}
function finalizePastDays(){
  /* Recomputed from scratch every render: if ans goes back to a past day
     and records what he actually did, the points bank and that day's draw
     settle again from the corrected record, and the flame (computed from
     dayPct) revives by itself. */
  const t = today();
  let bank = 0; const applied = {}; let d = state.flameStart;
  while (d < t){
    const raw = dayRawPct(d);
    if (raw > 100) bank += raw - 100;
    else if (raw < 70 && bank > 0){
      const draw = Math.min(bank, 70 - raw);
      bank -= draw; applied[d] = draw;
    }
    state.finalized[d] = true;
    d = addDays(d,1);
  }
  if (bank !== state.bank || JSON.stringify(applied) !== JSON.stringify(state.bankApplied)){
    state.bank = bank; state.bankApplied = applied; save();
  }
}
/* Flame: 70% day qualifies; 4 levels x 7 qualifying days each (milestones
   7/14/21/28); one rest day per level freezes it ice-blue until 70% is
   reached; a short break extinguishes it but keeps the level (redo the
   level's 7 days); a full week with no qualifying day drops one level
   only, never back to the first. Recomputed from dayPct every render, so
   recording a past day revives the flame by itself and stored data needs
   no migration. */
const FLAME_DAYS_PER_LEVEL = 7;
function flameState(){
  let level = 0, progress = 0, restUsed = false, broken = false, missStreak = 0;
  let streak = 0;
  const days = {};               // date -> 'qual' | 'rest' | 'miss' | 'today'
  let d = state.flameStart; const t = today();
  while (d <= t){
    const qualifies = dayPct(d) >= 70;
    if (qualifies){
      days[d] = 'qual';
      missStreak = 0; broken = false; streak++; progress++;
      if (progress >= FLAME_DAYS_PER_LEVEL){
        if (level < 3) level++;
        progress = 0; restUsed = false;
      }
    } else if (d < t){
      if (!restUsed){
        restUsed = true;
        days[d] = streak > 0 ? 'rest' : 'miss';
      } else {
        days[d] = 'miss';
        missStreak++;
        if (missStreak >= 7){
          level = Math.max(0, level-1); progress = 0;
          restUsed = false; broken = false; missStreak = 0; streak = 0;
        } else { broken = true; progress = 0; streak = 0; }
      }
    } else {
      days[d] = 'today';
    }
    d = addDays(d,1);
  }
  const litToday = dayPct(t) >= 70;
  /* Frozen: a live streak, today not yet at 70%, and this level's rest
     day still available to freeze it. Alive: rest already spent but the
     streak still stands until a further missed day breaks it. */
  const frozen = !litToday && !broken && streak > 0 && !restUsed;
  const alive = !litToday && !broken && streak > 0 && restUsed;
  return {level, progress, restUsed, broken, streak, days, litToday, frozen, alive};
}

/* The approved game-streak flame card (2026-12-30): slate-navy card, big
   flat living flame, top counters, sliding day strip, large streak title,
   rules button at the bottom. Nothing else in the app changes. */
function flameCardHtml(fl){
  const t = today();
  const mode = fl.litToday || fl.alive ? 'lit' : fl.frozen ? 'frozen' : 'out';
  const title = fl.streak === 1 ? '1 يوم مداومة'
    : fl.streak === 2 ? 'يومان من المداومة'
    : fl.streak > 2 ? `${fl.streak} أيام مداومة`
    : fl.broken ? 'الشعلة منطفئة' : 'شعلة المداومة';
  const sub = `مستوى ${fl.level+1} · ${LEVELS[fl.level]} · ${fl.progress}/${FLAME_DAYS_PER_LEVEL} أيام فوق 70%`
    + (fl.frozen ? ' · مجمّدة اليوم، بلّغ 70% لتشعلها'
      : fl.restUsed ? ' · استُعمل يوم الراحة' : ' · يوم الراحة متاح');
  const sparks = mode === 'out' ? '' : Array.from({length:9}, (_,i)=>
    `<i style="left:${18 + (i*8.5)%64}%;animation-delay:${(i*0.37).toFixed(2)}s;animation-duration:${(1.9 + (i%4)*0.45).toFixed(2)}s"></i>`).join('');
  const shortDay = ['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
  let strip = '';
  for (let i = 13; i >= 0; i--){
    const d = addDays(t, -i);
    const st = fl.days[d] || 'before';
    const isToday = d === t;
    const mark = st === 'qual' ? icon('check')
      : st === 'rest' || (isToday && fl.frozen) ? '<span class="gs-snow">❄</span>'
      : '<span class="gs-dot"></span>';
    strip += `<button class="gs-day ${st} ${isToday?'today':''}" data-goto-day="${d}"
      aria-label="افتح يوم ${shortDay[parseDate(d).getDay()]} ${parseDate(d).getDate()}">
      <span class="gs-day-name">${shortDay[parseDate(d).getDay()]}</span>
      <span class="gs-day-mark">${mark}</span>
      <span class="gs-day-num">${parseDate(d).getDate()}</span></button>`;
  }
  return `<section class="flame-card gs-card ${mode}">
    <div class="gs-counters">
      <span class="gs-chip gs-chip-streak">${icon('flame')}<b>${fl.streak}</b></span>
      <span class="gs-chip">مستوى ${fl.level+1} · ${LEVELS[fl.level]}</span>
      <span class="gs-chip gs-chip-rest ${fl.restUsed?'used':''}">${fl.restUsed?'يوم الراحة استُعمل':'يوم الراحة متاح'}</span>
    </div>
    <div class="gs-flame-wrap" aria-hidden="true">
      <div class="gs-sparks">${sparks}</div>
      <svg class="gs-flame" viewBox="0 0 200 260">
        <path class="gs-f-outer" d="M100 6c13 42 50 72 62 116 12 44-4 92-38 114-28 18-66 10-84-20C22 186 30 146 52 116c10-14 22-26 28-44 4 20 12 32 24 40-6-36-8-70-4-106z"/>
        <path class="gs-f-mid" d="M100 78c9 28 34 46 42 76 8 32-4 66-28 82-20 13-46 7-59-14-13-21-7-49 8-70 7-10 15-18 19-30 3 13 8 21 17 26-4-24-3-46 1-70z"/>
        <path class="gs-f-core" d="M100 146c6 17 21 27 26 45 5 20-3 41-18 51-12 8-28 4-36-9-8-13-4-30 5-43 4-6 9-11 12-18 2 8 5 13 10 16-2-14-2-28 1-42z"/>
      </svg>
    </div>
    <div class="gs-title">${title}</div>
    <div class="gs-sub">${sub}</div>
    <div class="gs-segments" aria-hidden="true">${Array.from({length:FLAME_DAYS_PER_LEVEL},
      (_,i)=>`<i class="${i<fl.progress?'on':''}"></i>`).join('')}</div>
    <div class="gs-strip" id="gs-strip" dir="ltr">${strip}</div>
    <button class="gs-rules-btn" id="flame-toggle" aria-expanded="${flameOpen}">قواعد الشعلة والمستويات${icon('chevron-down')}</button>
    ${flameOpen?`<div class="flame-detail gs-detail">
      اليوم الذي يبلغ <b>70%</b> فأكثر يُشعل الشعلة ويُحسب في مداومتك ومستواك.
      كل مستوى يحتاج <b>7 أيام</b> مؤهِّلة، والمستويات الأربعة عند <b>7 و14 و21 و28</b> يومًا مؤهِّلًا.
      لك <b>يوم راحة واحد</b> في كل مستوى تُجمَّد فيه الشعلة زرقاء حتى تبلغ 70%.
      انقطاع قصير يطفئ الشعلة ويبقي مستواك، وتعيد إشعالها بإعادة أيام المستوى السبعة.
      أسبوع كامل دون يوم فوق 70% ينزّلك مستوى واحدًا فقط، ولا ترجع للمستوى الأول.
      <div class="levels-row">${LEVELS.map((l,i)=>
        `<div class="level-chip ${i===fl.level?'current':i<fl.level?'done':''}">${l}</div>`).join('')}</div>
    </div>`:''}
  </section>`;
}

/* ---------- UI shell ---------- */
let view = 'home';           // home | subjects | subject
let openSubjectId = null;
let flameOpen = false, defaultOpen = false, weekOpen = false, completedOpen = false, scheduledOpen = false;
let viewDate = null;   // null = today; another date = browsing that day
const viewedDate = () => viewDate || today();
let pillHidden = false;      // session-only hide for the timer pill
const $app = document.getElementById('app');
const $sheet = document.getElementById('sheet-root');

function toast(msg, sub, actionLabel, actionFn){
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = esc(msg) + (sub ? `<small>${esc(sub)}</small>` : '') +
    (actionLabel ? `<button class="toast-action">${esc(actionLabel)}</button>` : '');
  document.getElementById('toast-root').appendChild(el);
  const timer = setTimeout(()=>el.remove(), actionLabel ? 6000 : 4200);
  if (actionLabel) el.querySelector('.toast-action').onclick = () => {
    clearTimeout(timer); el.remove(); actionFn && actionFn();
  };
}
function confetti(){
  const box = document.createElement('div'); box.className = 'confetti';
  const colors = ['#10b981','#0284c7','#f59e0b','#f97316','#db2777','#7c3aed'];
  for (let i=0;i<70;i++){
    const p = document.createElement('i');
    p.style.left = Math.random()*100+'%';
    p.style.background = colors[i%colors.length];
    p.style.animationDuration = (1.6+Math.random()*1.6)+'s';
    p.style.animationDelay = (Math.random()*.5)+'s';
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(()=>box.remove(), 4200);
}
function openSheet(html){
  $sheet.innerHTML = `<div class="sheet-backdrop" id="backdrop"><div class="sheet" role="dialog">${html}</div></div>`;
  document.getElementById('backdrop').addEventListener('click', e=>{
    if (e.target.id === 'backdrop') closeSheet();
  });
}
const closeSheet = () => { $sheet.innerHTML = ''; };

const fmtHours = min => {
  if (!min) return '0 ساعة';
  const h = min/60;
  return (Number.isInteger(h) ? h : h.toFixed(1)) + ' ساعة';
};
const subjectName = id => { const s = state.subjects.find(x=>x.id===id); return s ? s.name : null; };

function taskCard(task, date, opts={}){
  const done = opts.noCheck ? false : taskDone(task, date);
  const frac = opts.noCheck ? 0 : taskFraction(task, date);
  let sub = '';
  if (task.targetMinutes){
    const doneMin = opts.noCheck ? 0 : minutesDone(date, task.key);
    sub = opts.noCheck ? `دراسة ${task.targetMinutes} دقيقة`
      : `${doneMin} من ${task.targetMinutes} دقيقة · ${Math.round(Math.min(frac,9)*100)}%`;
    const sn = subjectName(task.subjectId);
    if (sn) sub += ` · مادة ${esc(sn)}`;
  }
  if (task.isDayOnly) sub += (sub?' ':'') + '<span class="badge">لهذا اليوم فقط</span>';
  const progress = task.targetMinutes && !opts.noCheck
    ? `<div class="task-progress"><i style="width:${Math.min(100,frac*100)}%"></i></div>` : '';
  const context = opts.context || 'today';
  const draggable = !task.isPrayer && !done && !opts.future;
  return `<div class="task ${done?'done':''} ${opts.next?'next':''} ${task.isPrayer?'prayer':''}"
      data-key="${task.key}" data-context="${context}">
    ${draggable
      ? `<button class="drag-handle" data-drag-handle aria-label="اسحب لتغيير المكان">${icon('grip')}</button>`
      : `<span class="drag-spacer"></span>`}
    <div class="task-ico" style="background:${task.color}">${icon(task.icon)}</div>
    <button class="task-main" data-act="open" data-key="${task.key}" data-context="${context}">
      <div class="task-title">${esc(task.title)}${opts.next?'<span class="badge">التالي</span>':''}</div>
      ${sub?`<div class="task-sub">${sub}</div>`:''}${progress}
    </button>
    ${opts.noCheck?'':`<button class="check" data-act="toggle" data-key="${task.key}" data-context="${context}" aria-label="إتمام">${icon('check')}</button>`}
    ${opts.future && !task.isDayOnly ? '<span class="drag-spacer"></span>'
      : `<button class="dots-btn" data-act="menu" data-key="${task.key}" data-context="${context}" aria-label="خيارات">${icon('more')}</button>`}
  </div>`;
}

function render(){
  document.documentElement.dataset.theme = state.theme;
  finalizePastDays();
  if (view === 'home') renderHome();
  else if (view === 'subjects') renderSubjects();
  else renderSubjectDetail();
  renderTimerPill();
}

function bottomNav(){
  return `<nav class="bottom-nav"><div class="bottom-nav-inner">
    <button class="nav-btn ${view==='home'?'active':''}" data-nav="home">${icon('flame')}مهامي</button>
    <button class="nav-btn ${view!=='home'?'active':''}" data-nav="subjects">${icon('graduation')}المواد الجامعية</button>
  </div></nav>`;
}

function renderHome(){
  const t = viewedDate();
  const isToday = t === today();
  const isYesterday = t === addDays(today(), -1);
  const isTomorrow = t === addDays(today(), 1);
  const isFuture = t > today();
  const dayWord = isToday ? 'اليوم' : isYesterday ? 'البارحة'
    : isTomorrow ? 'غدًا' : isFuture ? 'يوم قادم' : 'يوم فات';
  const tasks = tasksForDate(t);
  const pct = Math.round(dayPct(t));
  const doneCount = tasks.filter(x=>taskDone(x,t)).length;
  const doneTasks = tasks.filter(x=>taskDone(x,t));
  const openTasks = tasks.filter(x=>!taskDone(x,t));
  const nextTask = openTasks[0] || null;
  const fl = flameState();
  const dateLabel = new Intl.DateTimeFormat('ar', {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(parseDate(t));
  const C = 2*Math.PI*44;
  const heroMsg = isFuture
    ? 'راك تشوف في يوم قادم: مهامك المجدولة في مكانها، والتعليم يبدأ في يومها'
    : !isToday
    ? (pct >= 70 ? 'هذا اليوم فوق 70%، يُحسب في شعلتك 🔥'
      : 'سجّل واش درت في هذا اليوم، والشعلة تتحسب من جديد')
    : pct >= 70 ? 'تجاوزت 70%، الشعلة مشتعلة 🔥 واصل!'
    : pct >= 40 ? 'تقدم جميل، اقتربت من إشعال الشعلة'
    : pct > 0 ? 'بداية موفقة، خطوة بعد خطوة'
    : 'يوم جديد، ابدأ بأول مهمة';

  /* One list: checked tasks rise to the top in a folded group, the
     not-yet-done tasks stay below in list order (prayers among them are
     the time markers). */
  let listHtml = '';
  if (doneTasks.length){
    listHtml += `<section class="completed-fold ${completedOpen?'open':''}">
      <button id="completed-toggle">${icon('check')}المنجزة (${doneTasks.length})
        <span class="chev">${icon('chevron-down')}</span></button>
      ${completedOpen ? `<div class="completed-body">${
        doneTasks.map(x=>taskCard(x,t,{future:isFuture,noCheck:isFuture})).join('')}</div>` : ''}
    </section>`;
  }
  if (!tasks.length)
    listHtml += `<div class="empty">${icon('list')}<br>${isToday?'لا مهام اليوم بعد.<br>أضف مهمة من الزر بالأعلى.':isFuture?'لا مهام في هذا اليوم القادم بعد.':'لا مهام مسجلة في هذا اليوم.'}</div>`;
  else if (!openTasks.length)
    listHtml += `<div class="empty">${icon('sparkles')}<br>${isToday?'أكملت كل مهام اليوم، أحسنت 🎉':'أكملت كل مهام هذا اليوم 🎉'}</div>`;
  listHtml += `<div class="task-list" id="today-list">${
    openTasks.map(x=>taskCard(x,t,{next:isToday && nextTask && x.key===nextTask.key,future:isFuture,noCheck:isFuture})).join('')}</div>`;

  // default list, as it will stand tomorrow
  const defaults = defaultTasks();
  const defaultHtml = `<div class="task-list" id="default-list">${
    defaults.map(h=>taskCard(h, t, {noCheck:true, context:'default'})).join('')}</div>`;

  // scheduled future tasks, soonest first
  const scheduled = scheduledTasks();
  const scheduledHtml = scheduled.length ? scheduled.map(x=>`
    <div class="task sched-task" data-sched-id="${x.id}">
      <div class="task-ico" style="background:${x.color}">${icon(x.icon)}</div>
      <div class="task-main">
        <div class="task-title">${esc(x.title)}</div>
        <div class="task-sub">${scheduledDateLabel(x.date)} · ${scheduledPlacement(x)}${x.targetMinutes?` · دراسة ${x.targetMinutes} دقيقة`:''}</div>
      </div>
      <button class="sched-btn" data-sched-edit="${x.id}" aria-label="تعديل ${esc(x.title)}">${icon('edit')}</button>
      <button class="sched-btn danger" data-sched-delete="${x.id}" aria-label="حذف ${esc(x.title)}">${icon('trash')}</button>
    </div>`).join('')
    : `<div class="empty sched-empty">${icon('calendar')}<br>لا مهام مجدولة بعد.<br>انتقل لليوم القادم بزر «اللي بعدو»، ثم اضغط «إضافة مهمة لهذا اليوم»، وستظهر هنا حتى يجي يومها.</div>`;

  // weekly evaluation Sat–Fri
  const dow = new Date().getDay();               // 0 Sun .. 6 Sat
  const realToday = today();
  const satOffset = (dow + 1) % 7;               // days since Saturday
  const weekStart = addDays(t, -satOffset);
  const dayNames = ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
  let weekHtml = '<div class="week-bars">';
  let weekSum = 0;
  for (let i=0;i<7;i++){
    const d = addDays(weekStart,i);
    const p = d > realToday ? 0 : Math.round(dayPct(d));
    if (d <= realToday) weekSum += p;
    weekHtml += `<button class="week-day ${d===t?'viewing':''}" data-goto-day="${d}" aria-label="افتح يوم ${dayNames[i]}"><b>${d>realToday?'—':p+'%'}</b>
      <div class="bar ${p>=70?'qual':''}" style="height:${Math.max(5,p)}%"><i style="height:100%"></i></div>
      <span>${dayNames[i]}</span></button>`;
  }
  weekHtml += `</div><p class="hint" style="margin-top:10px">متوسط الأسبوع حتى الآن: <b>${Math.round(weekSum/(satOffset+1))}%</b> · اليوم فوق 70% يُشعل الشعلة.</p>`;

  $app.innerHTML = `
    <div class="topbar">
      <div><h1>مهامي اليومية</h1><div class="date">${dayWord} — ${dateLabel}</div></div>
      <button class="icon-btn" id="theme-btn" aria-label="الوضع الفاتح/الداكن">${icon(state.theme==='dark'?'sun-mode':'moon')}</button>
    </div>
    <div class="day-nav">
      <button class="day-nav-btn" id="day-prev" aria-label="اليوم الذي قبله">${icon('chevron-right')}اللي قبلو</button>
      ${isToday
        ? `<span class="day-nav-label">راك في اليوم</span>`
        : `<button class="day-nav-today" id="day-today">ارجع لليوم</button>`}
      <button class="day-nav-btn" id="day-next" aria-label="اليوم الذي بعده">اللي بعدو${icon('chevron-left')}</button>
    </div>
    ${isToday?'':isFuture?`<p class="hint past-hint">راك في ${isTomorrow?'غدًا':'يوم قادم'}. هذه معاينة: التعليم والسحب ما يخدموش حتى يجي اليوم، بصح تقدر تعدّل ولا تحذف مهمة مجدولة من نقاطها، وتزيد مهمة لهذا اليوم.</p>`
      :`<p class="hint past-hint">راك تشوف في ${isYesterday?'البارحة':'يوم فات'}. علّم واش درت فعلًا، ونسبة اليوم والشعلة يتحسبو من جديد وحدهم.</p>`}
    <section class="hero">
      <div class="ring-wrap">
        <svg width="104" height="104"><circle class="ring-bg" cx="52" cy="52" r="44"/>
        <circle class="ring-fg" cx="52" cy="52" r="44" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(100,pct)/100)}"/></svg>
        <div class="ring-center"><b>${isFuture?'—':pct+'%'}</b><span>${isToday?'إنجاز اليوم':isYesterday?'إنجاز البارحة':isFuture?'يوم قادم':'إنجاز هذا اليوم'}</span></div>
      </div>
      <div class="hero-info">
        <div class="msg">${heroMsg}</div>
        <div class="sub">${isFuture?`عندك ${tasks.length} مهام في هذا اليوم، منها ${scheduled.length} مجدولة لأيام قادمة كامل`
          :`أنجزت ${doneCount} من ${tasks.length} مهام ${isToday?'اليوم':'هذا اليوم'}`}${isToday&&nextTask?`<br>التالي: ${esc(nextTask.title)}`:''}</div>
      </div>
    </section>
    ${flameCardHtml(fl)}
    <div class="section-head"><h2>${isToday?'مهام اليوم':isYesterday?'مهام البارحة':isTomorrow?'مهام غدًا':isFuture?'مهام هذا اليوم القادم':'مهام هذا اليوم'}${isFuture?'':' — '+pct+'%'}</h2>
      <div class="add-btns">
        <button class="btn btn-primary" id="add-today">${icon('plus')}إضافة مهمة لهذا اليوم</button>
      </div></div>
    ${listHtml}
    <section class="collapse ${scheduledOpen?'open':''}">
      <button id="scheduled-toggle">${icon('calendar')}المهام المجدولة (${scheduled.length})<span class="chev">${icon('chevron-down')}</span></button>
      <div class="collapse-body">
        <p class="hint">مهامك ليوم قادم. ما تظهرش في قائمة يومها قبل ما يجي، وما تنقّصش نسبة أي يوم قبلو. من هنا تقدر تعدّلها، تبدّل تاريخها، ولا تحذفها.</p>
        ${scheduledHtml}
      </div>
    </section>
    <section class="collapse ${weekOpen?'open':''}">
      <button id="week-toggle">${icon('calendar')}تقييم الأسبوع<span class="chev">${icon('chevron-down')}</span></button>
      <div class="collapse-body">${weekHtml}</div>
    </section>
    <section class="collapse ${defaultOpen?'open':''}">
      <button id="default-toggle">${icon('list')}القائمة الافتراضية<span class="chev">${icon('chevron-down')}</span></button>
      <div class="collapse-body">
        <p class="hint">هذه مهامك الدائمة كل يوم. تعديلاتك هنا تبدأ من غدٍ، واليوم لا يتغيّر.</p>
        ${defaultHtml}
        <button class="btn btn-primary" id="add-default" style="width:100%;justify-content:center">${icon('plus')}مهمة افتراضية</button>
      </div>
    </section>
    <section class="collapse open">
      <button>${icon('download')}النسخة الاحتياطية</button>
      <div class="collapse-body">
        <p class="hint">بياناتك محفوظة على هذا الجهاز فقط. صدّر نسخة احتياطية لتحفظها أو تنقلها، واستوردها عند الحاجة.</p>
        <div class="settings-row">
          <button class="btn btn-ghost" id="export-btn">${icon('download')}تصدير نسخة</button>
          <button class="btn btn-ghost" id="import-btn">${icon('upload')}استيراد نسخة</button>
        </div>
        <input type="file" id="import-file" accept="application/json,.json" hidden>
      </div>
    </section>
    ${bottomNav()}`;

  document.getElementById('theme-btn').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); render();
  };
  document.getElementById('flame-toggle').onclick = () => { flameOpen = !flameOpen; render(); };
  const gsStrip = document.getElementById('gs-strip');
  if (gsStrip) gsStrip.scrollLeft = gsStrip.scrollWidth;
  document.getElementById('scheduled-toggle').onclick = () => { scheduledOpen = !scheduledOpen; render(); };
  $app.querySelectorAll('[data-sched-edit]').forEach(b=>b.onclick=()=>{
    editScheduledTask(b.dataset.schedEdit);
  });
  $app.querySelectorAll('[data-sched-delete]').forEach(b=>b.onclick=()=>{
    const x = state.dayTasks.find(d=>d.id===b.dataset.schedDelete);
    if (x) deleteScheduledTask(x);
  });
  document.getElementById('week-toggle').onclick = () => { weekOpen = !weekOpen; render(); };
  document.getElementById('default-toggle').onclick = () => { defaultOpen = !defaultOpen; render(); };
  const completedToggle = document.getElementById('completed-toggle');
  if (completedToggle) completedToggle.onclick = () => { completedOpen = !completedOpen; render(); };
  document.getElementById('day-prev').onclick = () => { const pv = addDays(t,-1); viewDate = pv === today() ? null : pv; completedOpen = false; render(); window.scrollTo({top:0}); };
  const dayNext = document.getElementById('day-next');
  if (dayNext) dayNext.onclick = () => { const n = addDays(t,1); viewDate = n === today() ? null : n; completedOpen = false; render(); window.scrollTo({top:0}); };
  const dayToday = document.getElementById('day-today');
  if (dayToday) dayToday.onclick = () => { viewDate = null; completedOpen = false; render(); window.scrollTo({top:0}); };
  $app.querySelectorAll('[data-goto-day]').forEach(b=>b.onclick=()=>{
    viewDate = b.dataset.gotoDay === today() ? null : b.dataset.gotoDay;
    completedOpen = false; render(); window.scrollTo({top:0});
  });
  document.getElementById('add-today').onclick = () => taskForm({scope:'today', date:t});
  document.getElementById('add-default').onclick = () => taskForm({scope:'default'});
  document.getElementById('export-btn').onclick = exportBackup;
  const fileInput = document.getElementById('import-file');
  document.getElementById('import-btn').onclick = () => fileInput.click();
  fileInput.onchange = () => importBackup(fileInput.files[0]);
  bindTaskButtons(t);
  bindNav();
}

function bindNav(){
  $app.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{
    view = b.dataset.nav; openSubjectId = null; render();
    window.scrollTo({top:0});
  });
}
function findTask(key, context, date){
  if (context === 'default') return defaultTasks().find(x=>x.key===key) || null;
  return tasksForDate(date).find(x=>x.key===key) || null;
}
function bindTaskButtons(date){
  $app.querySelectorAll('[data-act]').forEach(el=>{
    el.onclick = () => {
      if (suppressClick) return;
      const context = el.dataset.context || 'today';
      const task = findTask(el.dataset.key, context, date);
      if (!task) return;
      if (context === 'today' && date > today()){
        /* Future day preview: no checking/timer/dragging before the day
           comes (that would corrupt percentages and the flame). A
           scheduled task can still be edited/deleted, exactly as in the
           scheduled section. */
        if (task.dayTaskId) scheduledTaskMenu(task.dayTaskId);
        return;
      }
      if (el.dataset.act === 'toggle') toggleTask(task, date);
      else if (el.dataset.act === 'menu') taskMenu(task, date, context);
      else if (el.dataset.act === 'open'){
        if (context === 'today' && task.targetMinutes) timerSheet(task, date);
        else taskMenu(task, date, context);
      }
    };
  });
  if (date <= today()) bindDrag(document.getElementById('today-list'), 'today', date);
  bindDrag(document.getElementById('default-list'), 'default', date);
}
function toggleTask(task, date){
  const wasLit = dayPct(date) >= 70;
  const willDone = !taskDone(task, date);
  const cardEl = $app.querySelector(`.task[data-key="${task.key}"]`);
  const fromRect = cardEl ? cardEl.getBoundingClientRect() : null;
  if (task.targetMinutes){
    state.progress[date] = state.progress[date] || {};
    state.progress[date][task.key] = taskDone(task,date) ? 0 : task.targetMinutes;
  } else {
    state.completions[date] = state.completions[date] || [];
    const i = state.completions[date].indexOf(task.key);
    if (i >= 0) state.completions[date].splice(i,1);
    else state.completions[date].push(task.key);
  }
  save(); render();
  /* Checked tasks slide up into the folded completed group; unchecking
     returns the task to its original place in the list. */
  if (willDone && fromRect){
    const head = document.getElementById('completed-toggle');
    if (head){
      const to = head.getBoundingClientRect();
      const ghost = document.createElement('div');
      ghost.className = 'task done fly-ghost';
      ghost.innerHTML = `<div class="task-ico" style="background:${task.color}">${icon(task.icon)}</div>
        <div class="task-main"><div class="task-title">${esc(task.title)}</div></div>`;
      Object.assign(ghost.style, {left:fromRect.left+'px', top:fromRect.top+'px',
        width:fromRect.width+'px', height:fromRect.height+'px'});
      document.body.appendChild(ghost);
      requestAnimationFrame(()=>{
        ghost.style.transform = `translateY(${to.top - fromRect.top}px) scale(.96)`;
        ghost.style.opacity = '0';
      });
      setTimeout(()=>ghost.remove(), 480);
    }
  } else if (!willDone){
    const back = $app.querySelector(`#today-list .task[data-key="${task.key}"]`);
    if (back){
      back.classList.add('returned');
      back.scrollIntoView({block:'center', behavior:'smooth'});
    }
  }
  if (!wasLit && dayPct(date) >= 70){
    confetti();
    if (date === today()) toast('اشتعلت الشعلة 🔥', 'بلغت 70% من مهام اليوم، واصل يا بطل');
    else toast('هذا اليوم ولى فوق 70% 🔥', 'تحسب في شعلتك من جديد');
  }
}

/* ---------- smooth dragging, TickTick-style ----------
   Long-press a task (or grab its handle) and it lifts; the other tasks
   shift to open its place, the page auto-scrolls at the edges, and it
   drops exactly where it is released, above or below a prayer alike.
   Prayers themselves never move: they are the time markers.
   Dragging in today's list is for today only; dragging in the default
   list changes the default from tomorrow. */
let suppressClick = false;
function applyDragOrder(task, context, date, order){
  if (context === 'default'){
    const h = state.habits.find(x=>x.id===task.habitId);
    if (h){ tomorrowVersion(h).sortOrder = order; syncHabitTop(h); }
  } else if (task.dayTaskId){
    const t = state.dayTasks.find(x=>x.id===task.dayTaskId);
    if (t) t.sortOrder = order;
  } else {
    state.dayOrder[date] = state.dayOrder[date] || {};
    state.dayOrder[date][task.key] = order;
  }
}
function bindDrag(container, context, date){
  if (!container) return;
  container.querySelectorAll('.task').forEach(card=>{
    const key = card.dataset.key;
    const task = findTask(key, context, date);
    if (!task || task.isPrayer || (context==='today' && taskDone(task, date))) return;
    let pressTimer = null, startX = 0, startY = 0;
    card.addEventListener('pointerdown', e=>{
      if (e.button != null && e.button !== 0) return;
      if (e.target.closest('.check,.dots-btn')) return;
      startX = e.clientX; startY = e.clientY;
      if (e.target.closest('[data-drag-handle]')){
        e.preventDefault();
        startDrag(container, card, task, context, date, e);
        return;
      }
      clearTimeout(pressTimer);
      pressTimer = setTimeout(()=> startDrag(container, card, task, context, date, e), 380);
    });
    card.addEventListener('pointermove', e=>{
      if (pressTimer && Math.hypot(e.clientX-startX, e.clientY-startY) > 12){
        clearTimeout(pressTimer); pressTimer = null;
      }
    });
    ['pointerup','pointercancel','pointerleave'].forEach(ev=>
      card.addEventListener(ev, ()=>{ clearTimeout(pressTimer); pressTimer = null; }));
    card.addEventListener('contextmenu', e=> e.preventDefault());
  });
}
function startDrag(container, card, task, context, date, startEvent){
  if (card.classList.contains('dragging')) return;
  const rect = card.getBoundingClientRect();
  const placeholder = document.createElement('div');
  placeholder.className = 'drag-placeholder';
  placeholder.style.height = rect.height + 'px';
  card.after(placeholder);
  card.classList.add('dragging');
  Object.assign(card.style, {left:rect.left+'px', top:rect.top+'px', width:rect.width+'px'});
  document.body.appendChild(card);
  if (navigator.vibrate) navigator.vibrate(12);
  let pointerY = startEvent.clientY;
  const offsetY = startEvent.clientY - rect.top;
  let raf = null, finished = false;

  const siblings = () => [...container.querySelectorAll('.task')];
  function flip(mutate){
    const els = siblings();
    const before = new Map(els.map(el=>[el, el.getBoundingClientRect().top]));
    mutate();
    for (const el of els){
      const dy = before.get(el) - el.getBoundingClientRect().top;
      if (!dy) continue;
      el.style.transition = 'none';
      el.style.transform = `translateY(${dy}px)`;
      requestAnimationFrame(()=>{
        el.style.transition = 'transform .22s cubic-bezier(.22,1,.36,1)';
        el.style.transform = '';
      });
    }
  }
  function placePlaceholder(){
    const els = siblings();
    let target = null;
    for (const el of els){
      const r = el.getBoundingClientRect();
      if (pointerY < r.top + r.height/2){ target = el; break; }
    }
    if (target === placeholder.nextElementSibling) return;
    if (!target && placeholder === container.lastElementChild) return;
    flip(()=>{ target ? container.insertBefore(placeholder, target)
                       : container.appendChild(placeholder); });
  }
  function frame(){
    if (finished) return;
    card.style.top = (pointerY - offsetY) + 'px';
    const edge = 96, bottomEdge = window.innerHeight - 120;
    if (pointerY < edge) window.scrollBy(0, -Math.ceil((edge-pointerY)/6));
    else if (pointerY > bottomEdge) window.scrollBy(0, Math.ceil((pointerY-bottomEdge)/6));
    placePlaceholder();
    raf = requestAnimationFrame(frame);
  }
  function onMove(e){ pointerY = e.clientY; e.preventDefault(); }
  function finish(commit){
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onCancel);
    const prevEl = placeholder.previousElementSibling;
    const nextEl = placeholder.nextElementSibling;
    placeholder.replaceWith(card);
    card.classList.remove('dragging');
    card.removeAttribute('style');
    suppressClick = true;
    setTimeout(()=>{ suppressClick = false; }, 350);
    if (commit){
      const list = context === 'default' ? defaultTasks() : tasksForDate(date)
        .filter(x=>!taskDone(x, date));
      const byKey = k => list.find(x=>x.key===k);
      const prev = prevEl && prevEl.dataset ? byKey(prevEl.dataset.key) : null;
      const next = nextEl && nextEl.dataset ? byKey(nextEl.dataset.key) : null;
      let order;
      if (prev && next && next.sortOrder - prev.sortOrder < 0.01){
        /* Orders have crowded together: re-space the whole visible list. */
        const seq = [...container.querySelectorAll('.task')]
          .map(el=>byKey(el.dataset.key)).filter(Boolean);
        seq.forEach((t,i)=> applyDragOrder(t, context, date, i*10));
        order = seq.findIndex(t=>t.key===task.key) * 10;
      } else {
        order = orderBetween(prev ? prev.sortOrder : null, next ? next.sortOrder : null);
      }
      applyDragOrder(task, context, date, order);
      save();
      if (navigator.vibrate) navigator.vibrate(8);
    }
    render();
  }
  const onUp = () => finish(true);
  const onCancel = () => finish(false);
  window.addEventListener('pointermove', onMove, {passive:false});
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onCancel);
  raf = requestAnimationFrame(frame);
}

/* ---------- task form & menu ---------- */
function taskForm({scope, existing=null, context=null, date=null}){
  const dayDate = date || today();
  const dayIsToday = dayDate === today();
  const dayIsFuture = dayDate > today();
  const dayIsTomorrow = dayDate === addDays(today(), 1);
  const dayIsYesterday = dayDate === addDays(today(), -1);
  const fullDayLabel = new Intl.DateTimeFormat('ar',
    {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(parseDate(dayDate));
  const targetDayLabel = dayIsToday ? 'اليوم'
    : dayIsYesterday ? `البارحة — ${fullDayLabel}`
    : scheduledDateLabel(dayDate);
  // scope: 'today' (the one add button: a day-only task for the day ans
  // is viewing — today, a past day, or a future day he navigated to; a
  // future one is scheduled, does not appear before its day, and never
  // enters the default list) | 'default' (default list add, effective
  // tomorrow) | 'future' (editing an existing scheduled task only,
  // where ans may also change its date). Editing follows the same rule:
  // edit in the day = that day only, edit in the default list = from
  // tomorrow.
  const isEdit = !!existing;
  const editContext = context || scope;
  const isScheduledEdit = isEdit && scope === 'future';
  const scheduledOrig = isScheduledEdit
    ? state.dayTasks.find(x=>x.id===existing.dayTaskId) : null;
  const origPlacement = scheduledOrig
    ? (scheduledOrig.slot === 'end' || PRAYERS.some(p=>p.id===scheduledOrig.slot)
        ? scheduledOrig.slot
        : (tasksForDate(scheduledOrig.date).find(x=>x.dayTaskId===scheduledOrig.id)?.slot || 'end'))
    : null;
  const openTasks = tasksForDate(dayDate).filter(x=>!taskDone(x, dayDate));
  const nextPrayer = openTasks.find(x=>x.isPrayer);
  const draft = {
    title: existing?.title || '',
    icon: existing?.icon || 'star',
    color: existing?.color || COLORS[0],
    afterPrayer: isScheduledEdit ? origPlacement : nextPrayer ? nextPrayer.prayerId : 'isha',
    timed: !!existing?.targetMinutes,
    target: existing?.targetMinutes || 60,
    subjectId: existing?.subjectId || ''
  };
  const heading = isScheduledEdit ? 'تعديل المهمة المجدولة' : isEdit ? 'تعديل المهمة'
    : scope === 'today' ? (dayIsToday ? 'مهمة جديدة لليوم فقط'
        : dayIsTomorrow ? `مهمة لغدًا — ${fullDayLabel}`
        : dayIsFuture ? `مهمة ليوم ${scheduledDateLabel(dayDate)}`
        : dayIsYesterday ? `مهمة للبارحة — ${fullDayLabel}`
        : `مهمة ليوم ${fullDayLabel}`)
    : 'مهمة جديدة في القائمة الافتراضية';
  const hint = isScheduledEdit
    ? 'بدّل الاسم أو اليوم أو بعد أي صلاة تتحط. تبقى ليومها فقط: ما تظهرش قبلو، وما تدخلش قائمتك الافتراضية.'
    : isEdit
    ? (editContext === 'default'
        ? 'تعديلك هنا يبدأ من غدٍ، واليوم لا يتغيّر. لتغيير مكانها اسحبها في القائمة الافتراضية.'
        : dayIsToday ? 'تعديلك هنا لليوم فقط، والقائمة الافتراضية لا تُمسّ. لتغيير مكانها اسحبها في قائمة اليوم.'
        : 'تعديلك هنا لهذا اليوم فقط، والقائمة الافتراضية لا تُمسّ.')
    : scope === 'today' ? (dayIsToday ? 'تُضاف لليوم فقط، ولن تدخل قائمتك الافتراضية.'
        : dayIsFuture ? `تُضاف ليوم ${targetDayLabel} فقط، وتدخل «المهام المجدولة». ما تظهرش في اليوم الحالي، وما تنقّصش نسبته، وما تدخلش قائمتك الافتراضية.`
        : `تُضاف ليوم ${targetDayLabel} فقط، ولن تدخل قائمتك الافتراضية.`)
    : scope === 'future' ? 'بدّل اليوم أو بعد أي صلاة تتحط. تبقى ليومها فقط: ما تظهرش قبلو، وما تدخلش قائمتك الافتراضية.'
    : 'تُضاف إلى قائمتك الافتراضية وتبدأ من غدٍ، واليوم لا يتغيّر.';
  const tomorrow = addDays(today(), 1);
  const dateField = isScheduledEdit ? `
    <div class="field"><label>في أي يوم؟</label>
      <input id="f-date" type="date" value="${scheduledOrig.date}" min="${tomorrow}"></div>` : '';
  const placement = isEdit && !isScheduledEdit ? '' : `
    <div class="field"><label>تتحط بعد أي صلاة؟</label>
      <div class="prayer-pick" id="f-after">
        ${PRAYERS.map(pr=>`<button data-v="${pr.id}" class="${draft.afterPrayer===pr.id?'on':''}">${icon(pr.icon)}بعد ${pr.label}</button>`).join('')}
        <button data-v="end" class="${draft.afterPrayer==='end'?'on':''}">${icon('list')}آخر القائمة</button>
      </div>
      <p class="hint" style="margin:6px 0 0">${dayIsFuture && !isEdit
        ? 'تتحط مباشرة بعدها في ذاك اليوم، وفي يومها تقدر تسحبها بحرية لأي مكان.'
        : 'تتحط مباشرة بعدها، ومن بعد اسحبها بحرية لأي مكان.'}</p></div>`;
  openSheet(`
    <h3>${heading}</h3><p class="hint">${hint}</p>
    <div class="field"><label>اسم المهمة</label>
      <input id="f-title" value="${esc(draft.title)}" placeholder="مثال: مراجعة حزب"></div>
    ${dateField}
    ${placement}
    ${existing?.isPrayer ? '' : `<div class="field"><label>نوع المهمة</label>
      <div class="seg" id="f-type">
        <button data-v="0" class="${draft.timed?'':'on'}">عادية</button>
        <button data-v="1" class="${draft.timed?'on':''}">دراسة بمؤقّت</button>
      </div></div>
    <div id="f-timed" style="display:${draft.timed?'block':'none'}">
      <div class="field"><label>المدة المستهدفة (دقائق)</label>
        <input id="f-target" type="number" min="5" step="5" value="${draft.target}"></div>
      <div class="field"><label>المادة الجامعية (اختياري)</label>
        <select id="f-subject">
          <option value="">بدون مادة</option>
          ${state.subjects.map(s=>`<option value="${s.id}" ${draft.subjectId===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}
        </select>
        ${state.subjects.length?'':'<p class="hint" style="margin:6px 0 0">لا مواد بعد، أضف موادك من صفحة المواد الجامعية وستظهر هنا مباشرة.</p>'}
      </div>
    </div>`}
    <div class="field"><label>الأيقونة</label>
      <div class="icon-grid" id="f-icons">${TASK_ICONS.map(n=>
        `<button class="icon-pick ${draft.icon===n?'on':''}" data-icon="${n}" aria-label="${n}">${icon(n)}</button>`).join('')}</div></div>
    <div class="field"><label>اللون</label>
      <div class="color-row" id="f-colors">${COLORS.map(c=>
        `<button class="color-pick ${draft.color===c?'on':''}" data-color="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div></div>
    <div class="sheet-actions">
      <button class="btn btn-ghost" id="f-cancel">إلغاء</button>
      <button class="btn btn-primary" id="f-save">${isEdit?'حفظ التعديل':'إضافة المهمة'}</button>
    </div>`);
  const q = s => $sheet.querySelector(s);
  if (q('#f-after')) q('#f-after').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    draft.afterPrayer = b.dataset.v;
    q('#f-after').querySelectorAll('button').forEach(x=>x.classList.toggle('on', x===b));
  });
  if (q('#f-type')) q('#f-type').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    draft.timed = b.dataset.v === '1';
    q('#f-type').querySelectorAll('button').forEach(x=>x.classList.toggle('on', x===b));
    q('#f-timed').style.display = draft.timed ? 'block' : 'none';
  });
  q('#f-icons').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    draft.icon = b.dataset.icon;
    q('#f-icons').querySelectorAll('button').forEach(x=>x.classList.toggle('on', x===b));
  });
  q('#f-colors').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    draft.color = b.dataset.color;
    q('#f-colors').querySelectorAll('button').forEach(x=>x.classList.toggle('on', x===b));
  });
  q('#f-cancel').onclick = closeSheet;
  q('#f-save').onclick = () => {
    const title = q('#f-title').value.trim();
    if (!title){ toast('اكتب اسم المهمة أولًا'); return; }
    const data = {
      title, icon:draft.icon, color:draft.color,
      targetMinutes: existing?.isPrayer ? null
        : draft.timed ? Math.max(5, parseInt(q('#f-target').value)||60) : null,
      subjectId: !existing?.isPrayer && draft.timed ? (q('#f-subject').value || null) : null
    };
    if (isScheduledEdit){
      const chosen = q('#f-date').value;
      if (!chosen || chosen <= today()){ toast('اختر يومًا قادمًا من التقويم'); return; }
      const x = state.dayTasks.find(d=>d.id===existing.dayTaskId);
      if (!x){ closeSheet(); render(); return; }
      const moved = chosen !== x.date || draft.afterPrayer !== origPlacement;
      if (chosen !== x.date){
        const key = 'd:'+x.id;
        if (state.completions[x.date]?.includes(key)){
          state.completions[x.date] = state.completions[x.date].filter(k=>k!==key);
          state.completions[chosen] = [...new Set([...(state.completions[chosen]||[]), key])];
        }
        if (state.progress[x.date]?.[key] != null){
          state.progress[chosen] = state.progress[chosen] || {};
          state.progress[chosen][key] = state.progress[x.date][key];
          delete state.progress[x.date][key];
        }
      }
      Object.assign(x, data, {date:chosen, slot:draft.afterPrayer});
      if (moved) x.sortOrder = orderForFutureTask(chosen, draft.afterPrayer, x.id);
      const prayer = PRAYERS.find(pr=>pr.id===draft.afterPrayer);
      toast('حُفظ تعديل المهمة المجدولة',
        `${scheduledDateLabel(chosen)} · ${prayer ? 'بعد صلاة '+prayer.label : 'آخر القائمة'}`);
    } else if (isEdit){
      if (existing.dayTaskId){
        Object.assign(state.dayTasks.find(x=>x.id===existing.dayTaskId), data);
        toast('حُفظ التعديل');
      } else if (editContext === 'default'){
        const h = state.habits.find(x=>x.id===existing.habitId);
        Object.assign(tomorrowVersion(h), data);
        syncHabitTop(h);
        toast('حُفظ التعديل', 'يبدأ من غدٍ، واليوم كما هو');
      } else {
        state.dayEdits[dayDate] = state.dayEdits[dayDate] || {};
        state.dayEdits[dayDate][existing.habitId] = data;
        toast(dayIsToday ? 'حُفظ التعديل لليوم فقط' : 'حُفظ التعديل لهذا اليوم فقط',
          dayIsToday ? 'غدوة ترجع كما في القائمة الافتراضية' : 'القائمة الافتراضية ما تمسّتش');
      }
    } else if (scope === 'today'){
      /* One add button for the viewed day. A future day keeps the
         scheduled ordering (behind day-only tasks already placed after
         the chosen prayer, in the order ans added them). */
      const order = dayIsFuture
        ? orderForFutureTask(dayDate, draft.afterPrayer)
        : orderAfterPrayer(tasksForDate(dayDate), draft.afterPrayer);
      state.dayTasks.push({id:uid(), date:dayDate, sortOrder:order,
        slot:draft.afterPrayer, ...data});
      const prayer = PRAYERS.find(p=>p.id===draft.afterPrayer);
      if (dayIsFuture)
        toast(dayIsTomorrow ? 'أُضيفت لغدًا' : `أُضيفت ليوم ${targetDayLabel}`,
          `${prayer ? 'بعد صلاة '+prayer.label : 'آخر القائمة'} · راهي في «المهام المجدولة»، واليوم ما تتغيّرش نسبتك`);
      else
        toast(dayIsToday ? 'أُضيفت لليوم فقط'
          : dayIsYesterday ? 'أُضيفت للبارحة فقط'
          : `أُضيفت ليوم ${targetDayLabel} فقط`);
    } else {
      const order = orderAfterPrayer(defaultTasks(), draft.afterPrayer);
      state.habits.push(makeHabit({title:data.title, icon:data.icon, color:data.color,
        slot:draft.afterPrayer === 'end' ? 'none' : draft.afterPrayer, kind:'task',
        targetMinutes:data.targetMinutes, subjectId:data.subjectId,
        sortOrder:order, from:defaultDate()}));
      toast('أُضيفت إلى قائمتك الافتراضية', 'تبدأ من غدٍ، واليوم كما هو');
    }
    save(); closeSheet(); render();
  };
}

function editScheduledTask(id){
  const x = state.dayTasks.find(d=>d.id===id);
  if (!x) return;
  taskForm({scope:'future', context:'scheduled', date:x.date,
    existing:{key:'d:'+x.id, dayTaskId:x.id, title:x.title, icon:x.icon,
      color:x.color, slot:x.slot, date:x.date, targetMinutes:x.targetMinutes,
      subjectId:x.subjectId, isDayOnly:true, isPrayer:false}});
}
function scheduledTaskMenu(id){
  const x = state.dayTasks.find(d=>d.id===id);
  if (!x) return;
  openSheet(`<h3>${esc(x.title)}</h3>
    <p class="hint">مهمة مجدولة ليوم ${scheduledDateLabel(x.date)}، ${scheduledPlacement(x)}. التعليم يبدأ في يومها.</p>
    <button class="menu-item" data-sched-menu="edit">${icon('edit')}تعديل المهمة المجدولة</button>
    <button class="menu-item danger" data-sched-menu="delete">${icon('trash')}حذف هذه المهمة</button>`);
  $sheet.querySelectorAll('[data-sched-menu]').forEach(b=>b.onclick=()=>{
    if (b.dataset.schedMenu === 'edit') editScheduledTask(id);
    else deleteScheduledTask(x);
  });
}
function deleteScheduledTask(x){
  openSheet(`<h3>حذف «${esc(x.title)}»؟</h3>
    <p class="hint">هي مجدولة ليوم ${scheduledDateLabel(x.date)}، ${scheduledPlacement(x)}. إذا حذفتها ما تظهرش في يومها.</p>
    <div class="sheet-actions"><button class="btn btn-ghost" id="sd-cancel">إلغاء</button>
    <button class="btn btn-danger" id="sd-yes">نعم، احذفها</button></div>`);
  $sheet.querySelector('#sd-cancel').onclick = closeSheet;
  $sheet.querySelector('#sd-yes').onclick = () => {
    const i = state.dayTasks.findIndex(d=>d.id===x.id);
    const removed = i >= 0 ? state.dayTasks.splice(i,1)[0] : null;
    save(); closeSheet(); render();
    toast('حُذفت المهمة المجدولة', null, 'تراجع', ()=>{
      if (removed) state.dayTasks.splice(Math.min(i, state.dayTasks.length), 0, removed);
      save(); render();
    });
  };
}
function taskMenu(task, date, context='today'){
  const items = [];
  if (context === 'today' && task.targetMinutes)
    items.push(['timer','timer','فتح مؤقّت الدراسة']);
  items.push(['edit','edit', context === 'default' ? 'تعديل (يبدأ من غدٍ)'
    : task.isDayOnly ? 'تعديل المهمة' : date === today() ? 'تعديل لليوم فقط' : 'تعديل لهذا اليوم فقط']);
  if (context === 'today' && date === today() && !task.isPrayer && !taskDone(task, date))
    items.push(['carry','tomorrow','نقلها إلى الغد']);
  if (context === 'default' && !task.isPrayer)
    items.push(['delete-default','trash','حذفها من القائمة الافتراضية']);
  else if (context === 'today' && task.isDayOnly)
    items.push(['delete','trash','حذف هذه المهمة']);
    else if (context === 'today' && !task.isPrayer)
    items.push(['remove-today','x', date === today() ? 'إزالتها من اليوم فقط' : 'إزالتها من هذا اليوم فقط']);
  const hint = task.isPrayer ? 'صلاة ثابتة في قائمتك، علامة للوقت'
    : context === 'default' ? 'مهمة من قائمتك الافتراضية، تعديلاتها تبدأ من غدٍ'
    : task.isDayOnly ? 'مهمة لهذا اليوم فقط'
    : 'مهمة من قائمتك الافتراضية، تغييرات اليوم لا تمسّها';
  openSheet(`<h3>${esc(task.title)}</h3><p class="hint">${hint}</p>
    ${items.map(([act,ic,label])=>`<button class="menu-item ${act.startsWith('delete')?'danger':''}" data-menu="${act}">${icon(ic)}${label}</button>`).join('')}`);
  $sheet.querySelectorAll('[data-menu]').forEach(b=>b.onclick=()=>{
    const act = b.dataset.menu;
    if (act === 'timer'){ timerSheet(task, date); }
    else if (act === 'edit'){
      taskForm({scope: context, existing:task, context, date});
    }
    else if (act === 'carry'){
      carryToTomorrow(task, date); closeSheet(); render();
      toast('نُقلت إلى الغد', 'اليوم بلا بها، وغدوة تظهر في مكانها');
    }
    else if (act === 'delete'){
      const removedTask = state.dayTasks.find(x=>x.id===task.dayTaskId);
      state.dayTasks = state.dayTasks.filter(x=>x.id!==task.dayTaskId);
      save(); closeSheet(); render();
      toast('حُذفت المهمة', null, 'تراجع', ()=>{
        if (removedTask) state.dayTasks.push(removedTask);
        save(); render();
      });
    }
    else if (act === 'remove-today'){
      state.removed[date] = [...new Set([...(state.removed[date]||[]), task.habitId])];
      save(); closeSheet(); render();
      toast(date === today() ? 'أُزيلت من اليوم فقط' : 'أُزيلت من هذا اليوم فقط',
        date === today() ? 'تبقى في قائمتك الافتراضية وترجع غدوة' : 'تبقى في قائمتك الافتراضية', 'تراجع', ()=>{
        state.removed[date] = (state.removed[date]||[]).filter(id=>id!==task.habitId);
        save(); render();
      });
    }
    else if (act === 'delete-default'){
      openSheet(`<h3>حذف «${esc(task.title)}» من القائمة الافتراضية؟</h3>
        <p class="hint">تختفي من غدٍ فصاعدًا. اليوم تبقى كما هي، لأن تعديلات الافتراضية تبدأ من غدٍ.</p>
        <div class="sheet-actions"><button class="btn btn-ghost" id="dd-cancel">إلغاء</button>
        <button class="btn btn-danger" id="dd-yes">نعم، احذفها من غدٍ</button></div>`);
      $sheet.querySelector('#dd-cancel').onclick = closeSheet;
      $sheet.querySelector('#dd-yes').onclick = () => {
        const h = state.habits.find(x=>x.id===task.habitId);
        if (h) h.deletedFrom = defaultDate();
        save(); closeSheet(); render();
        toast('ستُحذف من القائمة الافتراضية من غدٍ', 'اليوم تبقى في قائمتك', 'تراجع', ()=>{
          if (h) delete h.deletedFrom;
          save(); render();
        });
      };
    }
  });
}
function carryToTomorrow(task, date){
  const tomorrow = addDays(date,1);
  if (task.dayTaskId){
    const t = state.dayTasks.find(x=>x.id===task.dayTaskId);
    t.date = tomorrow;
    if (state.progress[date]?.[task.key]){
      state.progress[tomorrow] = state.progress[tomorrow] || {};
      state.progress[tomorrow][task.key] = state.progress[date][task.key];
      delete state.progress[date][task.key];
    }
  } else {
    /* Gone today, and tomorrow it appears once, as the carried copy,
       in the same place in the list. */
    state.removed[date] = [...new Set([...(state.removed[date]||[]), task.habitId])];
    state.removed[tomorrow] = [...new Set([...(state.removed[tomorrow]||[]), task.habitId])];
    const remaining = task.targetMinutes
      ? Math.max(5, task.targetMinutes - minutesDone(date, task.key)) : null;
    state.dayTasks.push({id:uid(), date:tomorrow, title:task.title, icon:task.icon,
      color:task.color, slot:task.slot, targetMinutes:remaining,
      subjectId:task.subjectId, sortOrder:task.sortOrder});
  }
  save();
}

/* ---------- subjects ---------- */
function renderSubjects(){
  const cards = state.subjects.map(s=>{
    const items = s.items || [];
    const done = items.filter(i=>i.done).length;
    const next = items.find(i=>!i.done);
    return `<button class="subject-card" data-subject="${s.id}">
      <div class="task-ico" style="background:${s.color}">${icon(s.icon||'graduation')}</div>
      <h3>${esc(s.name)}</h3>
      <p>${fmtHours(s.totalMinutes||0)} دراسة · ${done}/${items.length} عنصرًا</p>
      <div class="task-progress"><i style="width:${items.length?done/items.length*100:0}%"></i></div>
      <p style="margin-top:7px">${next?`توقفت عند: <b>${esc(next.title)}</b>`:'أكملت كل العناصر 🎉'}</p>
    </button>`;
  }).join('');
  $app.innerHTML = `
    <div class="topbar"><div><h1>المواد الجامعية</h1>
      <div class="date">موادك وعناصرها وساعات دراستها</div></div>
      <button class="icon-btn" id="theme-btn" aria-label="الوضع الفاتح/الداكن">${icon(state.theme==='dark'?'sun-mode':'moon')}</button></div>
    <div class="section-head"><h2>موادي</h2>
      <button class="btn btn-primary" id="add-subject">${icon('plus')}مادة جديدة</button></div>
    ${state.subjects.length ? `<div class="subject-grid">${cards}</div>`
      : `<div class="empty">${icon('graduation')}<br>لا مواد بعد.<br>أضف أول مادة وستظهر تلقائيًا عند إضافة مهمة دراسة.</div>`}
    ${bottomNav()}`;
  document.getElementById('theme-btn').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); render();
  };
  document.getElementById('add-subject').onclick = () => subjectForm();
  $app.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{
    openSubjectId = b.dataset.subject; view = 'subject'; render(); window.scrollTo({top:0});
  });
  bindNav();
}
function subjectForm(){
  let color = COLORS[1], ic = 'graduation', hasTD = false, hasTP = false;
  openSheet(`<h3>مادة جامعية جديدة</h3>
    <p class="hint">Chapters موجودة دائمًا. اختر إن كانت المادة فيها TD أو TP أو كلاهما.</p>
    <div class="field"><label>اسم المادة</label><input id="s-name" placeholder="مثال: Compilation"></div>
    <div class="field"><label>أقسام المادة</label>
      <div class="seg" id="s-parts">
        <button data-v="td">TD</button><button data-v="tp">TP</button>
      </div></div>
    <div class="field"><label>الأيقونة</label>
      <div class="icon-grid" id="s-icons">${['graduation','book-open','code','pen','target','flask'].filter(n=>P[n]).concat(['book','star','clock','sparkles','landmark','briefcase']).map(n=>
        `<button class="icon-pick ${ic===n?'on':''}" data-icon="${n}">${icon(n)}</button>`).join('')}</div></div>
    <div class="field"><label>اللون</label>
      <div class="color-row" id="s-colors">${COLORS.map(c=>
        `<button class="color-pick ${color===c?'on':''}" data-color="${c}" style="background:${c}"></button>`).join('')}</div></div>
    <div class="sheet-actions"><button class="btn btn-ghost" id="s-cancel">إلغاء</button>
    <button class="btn btn-primary" id="s-save">إضافة المادة</button></div>`);
  const q = s => $sheet.querySelector(s);
  q('#s-parts').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if (b.dataset.v==='td') hasTD = !hasTD; else hasTP = !hasTP;
    b.classList.toggle('on');
  });
  q('#s-icons').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    ic = b.dataset.icon;
    q('#s-icons').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  });
  q('#s-colors').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    color = b.dataset.color;
    q('#s-colors').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  });
  q('#s-cancel').onclick = closeSheet;
  q('#s-save').onclick = () => {
    const name = q('#s-name').value.trim();
    if (!name){ toast('اكتب اسم المادة أولًا'); return; }
    state.subjects.push({id:uid(), name, color, icon:ic, hasTD, hasTP, totalMinutes:0, items:[]});
    save(); closeSheet(); render(); toast(`أُضيفت مادة ${name}`);
  };
}
function renderSubjectDetail(){
  const s = state.subjects.find(x=>x.id===openSubjectId);
  if (!s){ view='subjects'; renderSubjects(); return; }
  const items = s.items || [];
  const done = items.filter(i=>i.done).length;
  const sections = [['chapter','Chapters'], ...(s.hasTD?[['td','TD']]:[]), ...(s.hasTP?[['tp','TP']]:[])];
  let html = `
    <div class="topbar"><div><h1>${esc(s.name)}</h1><div class="date">تفاصيل المادة وتقدمك فيها</div></div>
      <button class="icon-btn" id="back-btn" aria-label="رجوع">${icon('arrow-up')}</button></div>
    <section class="stat-hero"><b>${fmtHours(s.totalMinutes||0)}</b>
      <p>مجموع ساعات دراسة ${esc(s.name)} · أنجزت ${done} من ${items.length} عنصرًا (${items.length?Math.round(done/items.length*100):0}%)</p>
      <div class="task-progress" style="background:rgba(255,255,255,.3)"><i style="width:${items.length?done/items.length*100:0}%;background:#fff"></i></div>
    </section>`;
  for (const [type,label] of sections){
    const list = items.filter(i=>i.type===type);
    const nextId = (list.find(i=>!i.done)||{}).id;
    html += `<div class="section-head"><h2>${label}</h2>
      <button class="btn btn-ghost" data-add-item="${type}">${icon('plus')}عنصر</button></div>`;
    if (!list.length) html += `<p class="hint" style="color:var(--muted)">لا عناصر بعد، أضف أول عنصر.</p>`;
    html += list.map(i=>`<div class="item-row ${i.done?'done':''} ${i.id===nextId?'next':''}">
      <button class="check ${i.done?'':''}" data-item-toggle="${i.id}" style="${i.done?'background:linear-gradient(135deg,var(--green-2),var(--blue));border-color:transparent':''}" aria-label="إتمام">${icon('check')}</button>
      <div class="item-title">${esc(i.title)}${i.id===nextId?'<span class="badge">توقفت عند</span>':''}</div>
      <button class="mini-btn" data-item-up="${i.id}" aria-label="تقديم">${icon('arrow-up')}</button>
      <button class="mini-btn" data-item-down="${i.id}" aria-label="تأخير">${icon('arrow-down')}</button>
      <button class="mini-btn" data-item-del="${i.id}" aria-label="حذف">${icon('trash')}</button>
    </div>`).join('');
  }
  html += `<section class="collapse open"><button>${icon('clock')}وقت دراسة يدوي</button>
    <div class="collapse-body"><p class="hint">درست دون المؤقّت؟ أضف الدقائق بنفسك إلى مجموع ساعات المادة.</p>
    <div class="settings-row">
      <input id="manual-min" type="number" min="1" placeholder="دقائق" style="flex:1;padding:11px 14px;border-radius:12px;border:1.5px solid var(--border);background:var(--input);color:var(--text);font-size:15px">
      <button class="btn btn-primary" id="manual-add">إضافة</button>
    </div></div></section>
    <button class="btn btn-danger" id="delete-subject" style="width:100%;justify-content:center;margin-top:16px">${icon('trash')}حذف المادة نهائيًا</button>
    ${bottomNav()}`;
  $app.innerHTML = html;
  document.getElementById('back-btn').onclick = () => { view='subjects'; render(); };
  $app.querySelectorAll('[data-add-item]').forEach(b=>b.onclick=()=>itemForm(s, b.dataset.addItem));
  $app.querySelectorAll('[data-item-toggle]').forEach(b=>b.onclick=()=>{
    const it = s.items.find(i=>i.id===b.dataset.itemToggle);
    it.done = !it.done; save(); render();
  });
  const moveItem = (id,dir)=>{
    const idx = s.items.findIndex(i=>i.id===id);
    const type = s.items[idx].type;
    let j = idx + dir;
    while (j>=0 && j<s.items.length && s.items[j].type!==type) j += dir;
    if (j<0 || j>=s.items.length) return;
    [s.items[idx], s.items[j]] = [s.items[j], s.items[idx]];
    save(); render();
  };
  $app.querySelectorAll('[data-item-up]').forEach(b=>b.onclick=()=>moveItem(b.dataset.itemUp,-1));
  $app.querySelectorAll('[data-item-down]').forEach(b=>b.onclick=()=>moveItem(b.dataset.itemDown,1));
  $app.querySelectorAll('[data-item-del]').forEach(b=>b.onclick=()=>{
    s.items = s.items.filter(i=>i.id!==b.dataset.itemDel); save(); render();
  });
  document.getElementById('manual-add').onclick = () => {
    const v = parseInt(document.getElementById('manual-min').value);
    if (!v || v<1){ toast('اكتب عدد الدقائق'); return; }
    s.totalMinutes = (s.totalMinutes||0) + v; save(); render();
    toast(`أُضيفت ${v} دقيقة إلى ${s.name}`);
  };
  document.getElementById('delete-subject').onclick = () => {
    openSheet(`<h3>حذف مادة ${esc(s.name)}؟</h3>
      <p class="hint">ستُحذف عناصرها وساعاتها نهائيًا. مهام الدراسة المرتبطة بها تبقى بمددها دون مادة.</p>
      <div class="sheet-actions"><button class="btn btn-ghost" id="d-cancel">إلغاء</button>
      <button class="btn btn-danger" id="d-yes">نعم، احذفها</button></div>`);
    $sheet.querySelector('#d-cancel').onclick = closeSheet;
    $sheet.querySelector('#d-yes').onclick = () => {
      state.subjects = state.subjects.filter(x=>x.id!==s.id);
      state.habits.forEach(h=>{ if (h.subjectId===s.id) h.subjectId=null;
        h.versions.forEach(v=>{ if (v.subjectId===s.id) v.subjectId=null; }); });
      state.dayTasks.forEach(t=>{ if (t.subjectId===s.id) t.subjectId=null; });
      save(); closeSheet(); view='subjects'; render(); toast('حُذفت المادة');
    };
  };
  bindNav();
}
function itemForm(subject, type){
  const label = type==='chapter' ? 'Chapter' : type.toUpperCase();
  const count = subject.items.filter(i=>i.type===type).length;
  openSheet(`<h3>عنصر ${label} جديد</h3>
    <div class="field"><label>اسم العنصر</label>
    <input id="i-title" value="${label} ${count+1}"></div>
    <div class="sheet-actions"><button class="btn btn-ghost" id="i-cancel">إلغاء</button>
    <button class="btn btn-primary" id="i-save">إضافة العنصر</button></div>`);
  $sheet.querySelector('#i-cancel').onclick = closeSheet;
  $sheet.querySelector('#i-save').onclick = () => {
    const title = $sheet.querySelector('#i-title').value.trim();
    if (!title){ toast('اكتب اسم العنصر'); return; }
    subject.items.push({id:uid(), type, title, done:false});
    save(); closeSheet(); render();
  };
}

/* ---------- study timer 50/10 ---------- */
const STUDY_MIN = 50, BREAK_MIN = 10;
let timerTick = null;

function creditMinutes(task, date, minutes){
  if (!minutes) return;
  state.progress[date] = state.progress[date] || {};
  state.progress[date][task.key] = Math.max(0, (state.progress[date][task.key]||0) + minutes);
  if (task.subjectId){
    const s = state.subjects.find(x=>x.id===task.subjectId);
    if (s) s.totalMinutes = Math.max(0, (s.totalMinutes||0) + minutes);
  }
  save();
}
function beep(){
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [880, 1174, 880].forEach((f,i)=>{
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(.18, ctx.currentTime + i*.28);
      g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + i*.28 + .26);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + i*.28); o.stop(ctx.currentTime + i*.28 + .28);
    });
  } catch(e){}
  if (navigator.vibrate) navigator.vibrate([220,120,220]);
}
function timerTask(){
  if (!state.timer) return null;
  return tasksForDate(state.timer.date).find(t=>t.key===state.timer.key) || null;
}
function timerRemainingMs(){
  const tm = state.timer; if (!tm) return 0;
  return tm.paused ? tm.remainingMs : Math.max(0, tm.endsAt - Date.now());
}
function startTimer(task, date){
  state.timer = {key:task.key, date, phase:'study', round:1,
    endsAt: Date.now() + STUDY_MIN*60000, remainingMs: STUDY_MIN*60000, paused:false};
  pillHidden = false; save(); armTimer(); render();
}
function armTimer(){
  clearInterval(timerTick);
  if (!state.timer) return;
  timerTick = setInterval(()=>{
    if (!state.timer){ clearInterval(timerTick); return; }
    if (!state.timer.paused && timerRemainingMs() <= 0) advancePhase();
    else { updateTimerUI(); }
  }, 500);
}
function advancePhase(){
  const tm = state.timer; const task = timerTask();
  if (!tm || !task){ state.timer = null; save(); render(); return; }
  if (tm.phase === 'study'){
    creditMinutes(task, tm.date, STUDY_MIN);
    tm.phase = 'break'; tm.endsAt = Date.now() + BREAK_MIN*60000;
    tm.remainingMs = BREAK_MIN*60000; tm.paused = false;
    save(); beep();
    openSheet(`<h3>وقت الراحة ☕</h3>
      <p class="hint">أنهيت 50 دقيقة دراسة. خذ 10 دقائق راحة، وهي محسوبة ضمن ساعة الدراسة.</p>
      <p class="hint" style="font-weight:800;color:var(--amber)">الراحة لا تستعمل فيها الهاتف، بل أرِح جسدك</p>
      <div class="sheet-actions"><button class="btn btn-primary" id="br-ok">حسنًا، سأرتاح</button></div>`);
    $sheet.querySelector('#br-ok').onclick = closeSheet;
  } else {
    creditMinutes(task, tm.date, BREAK_MIN);
    tm.phase = 'study'; tm.round++;
    tm.endsAt = Date.now() + STUDY_MIN*60000;
    tm.remainingMs = STUDY_MIN*60000; tm.paused = false;
    save(); beep();
    toast('انتهت الراحة', `ابدأ الجولة ${tm.round} من الدراسة`);
  }
  render();
}
function pauseResumeTimer(){
  const tm = state.timer; if (!tm) return;
  if (tm.paused){ tm.endsAt = Date.now() + tm.remainingMs; tm.paused = false; }
  else { tm.remainingMs = timerRemainingMs(); tm.paused = true; }
  save(); render();
}
function stopTimer(){
  const tm = state.timer; const task = timerTask();
  if (tm && task){
    const phaseMin = tm.phase === 'study' ? STUDY_MIN : BREAK_MIN;
    const elapsedMin = Math.floor((phaseMin*60000 - timerRemainingMs()) / 60000);
    if (elapsedMin > 0){
      creditMinutes(task, tm.date, elapsedMin);
      toast(`سُجّلت ${elapsedMin} دقيقة في المهمة`);
    }
  }
  state.timer = null; clearInterval(timerTick); save(); closeSheet(); render();
}
const fmtClock = ms => {
  const s = Math.ceil(ms/1000);
  return `${pad(Math.floor(s/60))}:${pad(s%60)}`;
};
function renderTimerPill(){
  document.querySelectorAll('.timer-pill,.timer-chip').forEach(e=>e.remove());
  const tm = state.timer; const task = timerTask();
  if (!tm || !task) return;
  const el = document.createElement(pillHidden ? 'button' : 'div');
  if (pillHidden){
    el.className = 'timer-chip';
    el.innerHTML = `${icon(tm.phase==='break'?'coffee':'timer')}<span class="tp-time">${fmtClock(timerRemainingMs())}</span>`;
    el.onclick = () => { pillHidden = false; renderTimerPill(); };
  } else {
    el.className = 'timer-pill';
    el.innerHTML = `<span class="tp-name">${tm.phase==='break'?'راحة':esc(task.title)}</span>
      <span class="tp-time">${fmtClock(timerRemainingMs())}</span>
      <button data-tp="pause" aria-label="إيقاف مؤقت">${icon(tm.paused?'play':'pause')}</button>
      <button data-tp="open" aria-label="فتح المؤقت">${icon('timer')}</button>
      <button data-tp="hide" aria-label="إخفاء">${icon('chevron-down')}</button>`;
    el.querySelector('[data-tp="pause"]').onclick = pauseResumeTimer;
    el.querySelector('[data-tp="open"]').onclick = () => timerSheet(task, tm.date);
    el.querySelector('[data-tp="hide"]').onclick = () => { pillHidden = true; renderTimerPill(); };
  }
  document.body.appendChild(el);
}
function updateTimerUI(){
  const tm = state.timer; if (!tm) return;
  document.querySelectorAll('.tp-time').forEach(e=>e.textContent = fmtClock(timerRemainingMs()));
  const big = document.getElementById('timer-big');
  if (big){
    big.textContent = fmtClock(timerRemainingMs());
    const phaseMin = tm.phase==='study' ? STUDY_MIN : BREAK_MIN;
    const frac = 1 - timerRemainingMs()/(phaseMin*60000);
    const ring = document.getElementById('timer-ring-fg');
    if (ring){ const C = 2*Math.PI*92; ring.style.strokeDashoffset = C*(1-frac); }
  }
}
function timerSheet(task, date){
  const tm = state.timer;
  const mine = tm && tm.key === task.key && tm.date === date;
  const doneMin = minutesDone(date, task.key);
  const C = 2*Math.PI*92;
  const phaseMin = mine && tm.phase==='break' ? BREAK_MIN : STUDY_MIN;
  const frac = mine ? 1 - timerRemainingMs()/(phaseMin*60000) : 0;
  openSheet(`
    <h3>${esc(task.title)}</h3>
    <p class="hint">${doneMin} من ${task.targetMinutes} دقيقة ${date===today()?'اليوم':'في هذا اليوم'} (${Math.round(doneMin/task.targetMinutes*100)}%)
      ${subjectName(task.subjectId)?`· مادة ${esc(subjectName(task.subjectId))}`:''}<br>
      الإيقاع: 50 دقيقة دراسة + 10 دقائق راحة محسوبة ضمن الساعة.</p>
    <div class="timer-ring-wrap">
      <svg width="210" height="210"><circle cx="105" cy="105" r="92" fill="none" stroke="var(--track)" stroke-width="13"/>
      <circle id="timer-ring-fg" cx="105" cy="105" r="92" fill="none"
        stroke="${mine && tm.phase==='break' ? '#f59e0b' : '#10b981'}" stroke-width="13" stroke-linecap="round"
        stroke-dasharray="${C}" stroke-dashoffset="${C*(1-frac)}"/></svg>
      <div class="timer-center"><b id="timer-big">${mine?fmtClock(timerRemainingMs()):'50:00'}</b>
      <span>${mine ? (tm.phase==='break'?'راحة · لا هاتف، أرِح جسدك':`دراسة · الجولة ${tm.round}`) : 'جاهز للبدء'}</span></div>
    </div>
    <div class="sheet-actions">
      ${mine
        ? `<button class="btn btn-ghost" id="tm-stop">إنهاء وتسجيل</button>
           <button class="btn btn-primary" id="tm-pause">${tm.paused?'استئناف':'إيقاف مؤقت'}</button>`
        : date === today()
          ? `<button class="btn btn-primary" id="tm-start">${icon('play')}ابدأ 50 دقيقة دراسة</button>`
          : `<p class="hint" style="margin:0">يوم فات: زيد الدقائق اللي درستها يدويًا تحت.</p>`}
    </div>
    <div class="field" style="margin-top:16px"><label>إضافة وقت يدويًا (دقائق درستها دون المؤقّت)</label>
      <div class="settings-row">
        <input id="tm-manual" type="number" min="1" placeholder="دقائق" style="flex:1;padding:11px 14px;border-radius:12px;border:1.5px solid var(--border);background:var(--input);color:var(--text);font-size:15px">
        <button class="btn btn-ghost" id="tm-manual-add">إضافة</button>
      </div></div>`);
  const q = s => $sheet.querySelector(s);
  if (q('#tm-start')) q('#tm-start').onclick = () => { startTimer(task, date); timerSheet(task, date); };
  if (q('#tm-pause')) q('#tm-pause').onclick = () => { pauseResumeTimer(); timerSheet(task, date); };
  if (q('#tm-stop')) q('#tm-stop').onclick = stopTimer;
  q('#tm-manual-add').onclick = () => {
    const v = parseInt(q('#tm-manual').value);
    if (!v || v<1){ toast('اكتب عدد الدقائق'); return; }
    creditMinutes(task, date, v); closeSheet(); render();
    toast(`أُضيفت ${v} دقيقة إلى المهمة`);
  };
}

/* ---------- backup ---------- */
function exportBackup(){
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `habit-tracker-backup-${today()}.json`;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
  toast('صُدّرت النسخة الاحتياطية');
}
function importBackup(file){
  if (!file) return;
  file.text().then(text=>{
    const data = JSON.parse(text);
    if (!data || !Array.isArray(data.habits)) throw new Error('bad');
    state = migrateState(data); save(); view='home'; render();
    toast('استُوردت النسخة الاحتياطية بنجاح');
  }).catch(()=>toast('الملف ليس نسخة احتياطية صالحة'));
}

/* ---------- init ---------- */
render();
if (state.timer) armTimer();
if ('serviceWorker' in navigator){
  window.addEventListener('load', ()=> navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
/* hooks for automated testing */
window.HT = { get state(){return state;}, tasksForDate, defaultTasks, dayPct, dayRawPct,
  flameState, today, defaultDate, render, creditMinutes, migrateState, scheduledTasks };
