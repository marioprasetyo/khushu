import { create } from 'zustand';
import { DEFAULT_PRAYERS, BADGES, ADHKAR, OB_STEPS } from '../data/constants';

export type PrayerStatus = 'done' | 'next' | 'upcoming' | 'missed';

export interface Prayer {
  name: string;
  time: string;
  status: PrayerStatus;
  note: string;
}

export interface OnboardingState {
  step: number;
  name: string;
  country: string;
  madhab: string;
  habit: string;
  distractions: string[];
}

export interface ChatMessage {
  from: 'mascot' | 'user';
  text: string;
}

export interface SessionState {
  prayer: string;
  time: string;
  phase: 'active' | 'done';
}

export interface ReflectState {
  open: boolean;
  index: number;
  counts: Record<number, number>;
}

export interface Settings {
  reminders: boolean;
  daily: boolean;
  sound: boolean;
  vibrate: boolean;
  method: string;
  snooze: number;
}

interface AppState {
  // view
  view: 'auth' | 'onboarding' | 'app';
  tab: 'home' | 'progress' | 'quran' | 'account';

  // onboarding
  ob: OnboardingState;
  obDraft: string;
  chat: ChatMessage[];
  typing: boolean;
  locating: boolean;
  manualLoc: boolean;

  // app data
  prayers: Prayer[];
  streak: number;
  khushu: number;
  prayerDue: boolean;

  // session
  session: SessionState | null;
  elapsed: number;

  // overlays
  reminder: { phase: 'alert' | 'snoozed' } | null;
  surah: number | null;
  settingsOpen: boolean;
  qibla: boolean;
  mosques: boolean;
  achPage: boolean;
  premium: boolean;
  premiumOpen: boolean;
  launcher: boolean;
  launcherTheme: string;
  lThemeOpen: boolean;
  lTool: string | null;
  lSurah: number | null;
  aiOpen: boolean;
  aiMessages: { role: 'user' | 'assistant'; content: string }[];
  aiInput: string;
  aiLoading: boolean;
  reportOpen: boolean;
  reportInsight: string;
  reportLoading: boolean;
  newBadge: typeof BADGES[0] | null;
  reflect: ReflectState;
  lbMetric: 'prayer' | 'khushu';
  tasbihIdx: number;
  tasbihCount: number;
  sunnahDone: Record<number, boolean>;
  deleteOpen: boolean;
  deleteConfirm: string;
  infoPage: string | null;
  rateOpen: boolean;
  rateStars: number;
  audio: { playing: boolean; verse: number; progress: number };

  // settings
  settings: Settings;

  // actions
  setView: (view: AppState['view']) => void;
  setTab: (tab: AppState['tab']) => void;
  setOb: (ob: Partial<OnboardingState>) => void;
  setObDraft: (draft: string) => void;
  pushChat: (msgs: ChatMessage[]) => void;
  setTyping: (v: boolean) => void;
  setLocating: (v: boolean) => void;
  setManualLoc: (v: boolean) => void;
  setPrayers: (prayers: Prayer[]) => void;
  setStreak: (n: number) => void;
  setKhushu: (n: number) => void;
  setPrayerDue: (v: boolean) => void;
  setSession: (s: SessionState | null) => void;
  setElapsed: (n: number) => void;
  setReminder: (r: AppState['reminder']) => void;
  setSurah: (i: number | null) => void;
  setSettingsOpen: (v: boolean) => void;
  setQibla: (v: boolean) => void;
  setMosques: (v: boolean) => void;
  setAchPage: (v: boolean) => void;
  setPremium: (v: boolean) => void;
  setPremiumOpen: (v: boolean) => void;
  setLauncher: (v: boolean) => void;
  setLauncherTheme: (id: string) => void;
  setLThemeOpen: (v: boolean) => void;
  setLTool: (k: string | null) => void;
  setLSurah: (i: number | null) => void;
  setAiOpen: (v: boolean) => void;
  pushAiMessage: (msg: { role: 'user' | 'assistant'; content: string }) => void;
  setAiInput: (s: string) => void;
  setAiLoading: (v: boolean) => void;
  setReportOpen: (v: boolean) => void;
  setReportInsight: (s: string) => void;
  setReportLoading: (v: boolean) => void;
  setNewBadge: (b: typeof BADGES[0] | null) => void;
  setReflect: (r: Partial<ReflectState>) => void;
  setLbMetric: (m: 'prayer' | 'khushu') => void;
  setTasbih: (idx: number, count: number) => void;
  toggleSunnah: (i: number) => void;
  setDeleteOpen: (v: boolean) => void;
  setDeleteConfirm: (s: string) => void;
  setInfoPage: (k: string | null) => void;
  setRateOpen: (v: boolean) => void;
  setRateStars: (n: number) => void;
  setAudio: (a: Partial<AppState['audio']>) => void;
  toggleSetting: (k: keyof Omit<Settings, 'method' | 'snooze'>) => void;
  setSnooze: (delta: number) => void;
  resetApp: () => void;
}

const initState = {
  view: 'auth' as const,
  tab: 'home' as const,
  ob: { step: 0, name: '', country: '', madhab: '', habit: '', distractions: [] },
  obDraft: '',
  chat: [] as ChatMessage[],
  typing: false,
  locating: false,
  manualLoc: false,
  prayers: DEFAULT_PRAYERS as Prayer[],
  streak: 23,
  khushu: 82,
  prayerDue: false,
  session: null,
  elapsed: 0,
  reminder: null,
  surah: null,
  settingsOpen: false,
  qibla: false,
  mosques: false,
  achPage: false,
  premium: false,
  premiumOpen: false,
  launcher: false,
  launcherTheme: 'forest',
  lThemeOpen: false,
  lTool: null,
  lSurah: null,
  aiOpen: false,
  aiMessages: [] as { role: 'user' | 'assistant'; content: string }[],
  aiInput: '',
  aiLoading: false,
  reportOpen: false,
  reportInsight: '',
  reportLoading: false,
  newBadge: null,
  reflect: { open: false, index: 0, counts: {} },
  lbMetric: 'prayer' as const,
  tasbihIdx: 0,
  tasbihCount: 0,
  sunnahDone: {} as Record<number, boolean>,
  deleteOpen: false,
  deleteConfirm: '',
  infoPage: null,
  rateOpen: false,
  rateStars: 0,
  audio: { playing: false, verse: 0, progress: 0 },
  settings: { reminders: true, daily: true, sound: true, vibrate: false, method: 'Umm al-Qura', snooze: 10 },
};

export const useStore = create<AppState>((set, get) => ({
  ...initState,

  setView: (view) => set({ view }),
  setTab: (tab) => set({ tab, surah: null, settingsOpen: false, audio: { playing: false, verse: 0, progress: 0 } }),
  setOb: (ob) => set((s) => ({ ob: { ...s.ob, ...ob } })),
  setObDraft: (obDraft) => set({ obDraft }),
  pushChat: (msgs) => set((s) => ({ chat: [...s.chat, ...msgs] })),
  setTyping: (typing) => set({ typing }),
  setLocating: (locating) => set({ locating }),
  setManualLoc: (manualLoc) => set({ manualLoc }),
  setPrayers: (prayers) => set({ prayers }),
  setStreak: (streak) => set({ streak }),
  setKhushu: (khushu) => set({ khushu }),
  setPrayerDue: (prayerDue) => set({ prayerDue }),
  setSession: (session) => set({ session }),
  setElapsed: (elapsed) => set({ elapsed }),
  setReminder: (reminder) => set({ reminder }),
  setSurah: (surah) => set({ surah, audio: { playing: false, verse: 0, progress: 0 } }),
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
  setQibla: (qibla) => set({ qibla }),
  setMosques: (mosques) => set({ mosques }),
  setAchPage: (achPage) => set({ achPage }),
  setPremium: (premium) => set({ premium }),
  setPremiumOpen: (premiumOpen) => set({ premiumOpen }),
  setLauncher: (launcher) => set({ launcher, lTool: null, lSurah: null }),
  setLauncherTheme: (launcherTheme) => set({ launcherTheme, lThemeOpen: false }),
  setLThemeOpen: (lThemeOpen) => set({ lThemeOpen }),
  setLTool: (lTool) => set({ lTool, lSurah: null }),
  setLSurah: (lSurah) => set({ lSurah }),
  setAiOpen: (aiOpen) => set({ aiOpen }),
  pushAiMessage: (msg) => set((s) => ({ aiMessages: [...s.aiMessages, msg] })),
  setAiInput: (aiInput) => set({ aiInput }),
  setAiLoading: (aiLoading) => set({ aiLoading }),
  setReportOpen: (reportOpen) => set({ reportOpen }),
  setReportInsight: (reportInsight) => set({ reportInsight }),
  setReportLoading: (reportLoading) => set({ reportLoading }),
  setNewBadge: (newBadge) => set({ newBadge }),
  setReflect: (r) => set((s) => ({ reflect: { ...s.reflect, ...r } })),
  setLbMetric: (lbMetric) => set({ lbMetric }),
  setTasbih: (tasbihIdx, tasbihCount) => set({ tasbihIdx, tasbihCount }),
  toggleSunnah: (i) => set((s) => ({ sunnahDone: { ...s.sunnahDone, [i]: !s.sunnahDone[i] } })),
  setDeleteOpen: (deleteOpen) => set({ deleteOpen, deleteConfirm: '' }),
  setDeleteConfirm: (deleteConfirm) => set({ deleteConfirm }),
  setInfoPage: (infoPage) => set({ infoPage }),
  setRateOpen: (rateOpen) => set({ rateOpen, rateStars: 0 }),
  setRateStars: (rateStars) => set({ rateStars }),
  setAudio: (a) => set((s) => ({ audio: { ...s.audio, ...a } })),
  toggleSetting: (k) => set((s) => ({ settings: { ...s.settings, [k]: !s.settings[k] } })),
  setSnooze: (delta) => set((s) => ({ settings: { ...s.settings, snooze: Math.max(5, Math.min(30, s.settings.snooze + delta)) } })),
  resetApp: () => set({ ...initState, chat: [], typing: false }),
}));

// Derived selectors
export const selectNextPrayer = (prayers: Prayer[]) =>
  prayers.find((p) => p.status === 'next') ||
  prayers.find((p) => p.status === 'upcoming') ||
  prayers[2];

export const selectTodayDone = (prayers: Prayer[]) =>
  prayers.filter((p) => p.status === 'done').length;

export const selectBadges = (streak: number, khushu: number, habit: string) => {
  const khushuDays = Math.floor(khushu / 5);
  const habitLevel = habit ? (/All 5|Most days/.test(habit) ? 2 : 1) : 0;
  return BADGES.map((badge) => {
    const cur = badge.metric === 'streak' ? streak : badge.metric === 'khushu' ? khushuDays : habitLevel;
    const on = cur >= badge.threshold;
    const pct = Math.max(0, Math.min(100, Math.round((cur / badge.threshold) * 100)));
    return { ...badge, on, pct, progressLabel: on ? 'Unlocked' : `${Math.min(cur, badge.threshold)} / ${badge.threshold}` };
  });
};

export const interp = (text: string, name: string) => text.replace('{name}', name || 'friend');

export const getObInputType = (ob: OnboardingState, typing: boolean): string | null => {
  if (typing) return null;
  const step = OB_STEPS[ob.step];
  return step?.input?.type ?? null;
};
