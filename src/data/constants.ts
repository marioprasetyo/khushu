export const OB_STEPS = [
  { key: 'welcome', mascot: ["Assalamu alaikum 🌿", "I'm Noor, your little prayer companion."], input: { type: 'button', label: "Let's get started" } },
  { key: 'name', mascot: ["First — what should I call you?"], input: { type: 'text', placeholder: 'Your name' } },
  { key: 'country', mascot: ["Lovely to meet you, {name}!", "To set your prayer times precisely, may I use your location?"], input: { type: 'location' } },
  { key: 'madhab', mascot: ["Which madhab do you follow? This sets how I calculate your Asr time."], input: { type: 'choices', options: ['Hanafi', 'Maliki', "Shafi'i", 'Hanbali', 'Not sure yet'] } },
  { key: 'habit', mascot: ["How have your prayers been lately? Be honest — no judgment here 💚"], input: { type: 'choices', options: ['All 5, alhamdulillah', 'Most days', 'A few prayers', 'Just starting out'] } },
  { key: 'distractions', mascot: ["What pulls you away from focus the most?", "Pick any that feel true for you."], input: { type: 'multi', options: ['📱 My phone', '😴 Tiredness', '💼 Work & busyness', '🤔 Forgetting times', '⏳ Putting it off'] } },
  { key: 'done', mascot: ["Thank you for trusting me, {name}. 🤍", "We'll build khushu together — one prayer, one breath at a time."], input: { type: 'button', label: 'Enter Khushu' } },
];

export const HADITH = {
  text: 'The most beloved of deeds to Allah are those done consistently, even if they are few.',
  source: 'Prophet Muhammad ﷺ · Bukhari & Muslim',
};

export const DUA = {
  arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ',
  translit: "Rabbi-j'alni muqimas-salah",
  translation: 'My Lord, make me an establisher of prayer.',
  source: 'Surah Ibrahim · 14:40',
};

export const LEADERBOARD = [
  { name: 'Yusuf Rahman', prayer: 61, khushu: 42 },
  { name: 'Maryam Hakim', prayer: 55, khushu: 48 },
  { name: 'Bilal Tan', prayer: 48, khushu: 31 },
  { name: 'Khadijah Omar', prayer: 43, khushu: 39 },
  { name: 'Idris Faisal', prayer: 38, khushu: 22 },
  { name: 'Sumayyah Lee', prayer: 29, khushu: 34 },
  { name: 'Hamza Aziz', prayer: 21, khushu: 18 },
];

export const BADGES = [
  { id: 'first',     metric: 'streak', threshold: 1,  icon: '🌱', tint: '#1FB29D', title: 'First Step',   desc: 'Completed your first prayer with Noor' },
  { id: 'fullday',   metric: 'streak', threshold: 5,  icon: '🔥', tint: '#F2B84B', title: 'Full Day',     desc: 'All 5 prayers in a row' },
  { id: 'steadfast', metric: 'streak', threshold: 25, icon: '⭐', tint: '#F2A03D', title: 'Steadfast',    desc: '25-prayer streak' },
  { id: 'devoted',   metric: 'streak', threshold: 50, icon: '🏆', tint: '#E8893D', title: 'Devoted',      desc: '50-prayer streak' },
  { id: 'calm',      metric: 'khushu', threshold: 7,  icon: '🕊️', tint: '#3A8DD8', title: 'Calm Heart',   desc: '7 days of khushu' },
  { id: 'focus',     metric: 'khushu', threshold: 30, icon: '💎', tint: '#1E6FB8', title: 'Deep Focus',   desc: '30 days of khushu' },
  { id: 'intention', metric: 'habit',  threshold: 1,  icon: '🤲', tint: '#0E8576', title: 'New Intention', desc: 'Set your prayer intention' },
  { id: 'rising',    metric: 'habit',  threshold: 2,  icon: '📈', tint: '#19A892', title: 'Rising',       desc: 'Praying most days or better' },
];

export const SALAH_STEPS = [
  { n: 1, title: 'Niyyah · Intention', text: 'Settle your heart and intend the prayer you are about to offer.' },
  { n: 2, title: 'Takbiratul-Ihram',   text: 'Raise your hands and say "Allahu Akbar" to enter the prayer.' },
  { n: 3, title: 'Qiyam',             text: 'Standing, recite Al-Fatihah then a short surah.' },
  { n: 4, title: 'Ruku',              text: 'Bow with hands on knees: "Subhana Rabbiyal Adheem" ×3.' },
  { n: 5, title: 'Iʿtidal',           text: 'Rise: "Sami Allahu liman hamidah, Rabbana lakal hamd."' },
  { n: 6, title: 'Sujood',            text: 'Prostrate: "Subhana Rabbiyal A\'la" ×3.' },
  { n: 7, title: 'Jalsa',             text: 'Sit calmly between the two prostrations.' },
  { n: 8, title: 'Tashahhud',         text: 'In the final sitting recite the Tashahhud and salawat.' },
  { n: 9, title: 'Taslim',            text: 'Turn right then left: "Assalamu alaikum wa rahmatullah."' },
];

export const SUNNAH = [
  'Use the miswak before prayer',
  'Pray the rawatib (sunnah) units',
  'Recite Ayatul Kursi after each salah',
  'Make dhikr morning & evening',
  'Sleep upon wudu, on your right side',
  'Give a small sadaqah today',
];

export const LIBRARY = [
  { title: 'Riyad as-Salihin',          by: 'Imam an-Nawawi',    tag: 'Hadith' },
  { title: 'The Sealed Nectar',          by: 'al-Mubarakpuri',    tag: 'Seerah' },
  { title: 'Fortress of the Muslim',     by: 'al-Qahtani',        tag: "Du'a" },
  { title: 'Purification of the Heart',  by: 'Hamza Yusuf',       tag: 'Tazkiyah' },
  { title: 'The Book of Assistance',     by: 'Imam al-Haddad',    tag: 'Spirituality' },
];

export const ADHKAR = [
  { name: 'SubhanAllah',  ar: 'سُبْحَانَ اللَّهِ', target: 33 },
  { name: 'Alhamdulillah', ar: 'الْحَمْدُ لِلَّهِ', target: 33 },
  { name: 'Allahu Akbar',  ar: 'اللَّهُ أَكْبَرُ',  target: 34 },
];

export const HADITH_LIST = [
  { text: 'The most beloved deeds to Allah are those done consistently, even if few.',                          src: 'Bukhari & Muslim' },
  { text: 'None of you truly believes until he loves for his brother what he loves for himself.',               src: 'Bukhari' },
  { text: 'Make things easy and do not make them difficult; give glad tidings and do not repel.',               src: 'Bukhari' },
  { text: 'The strong believer is more beloved to Allah than the weak believer, though both are good.',         src: 'Muslim' },
];

export const LAUNCHER_DUAS = [
  { label: 'Entering the home',     ar: 'بِسْمِ اللَّهِ وَلَجْنَا',             tr: 'Bismillahi walajna',          en: 'In the name of Allah we enter.' },
  { label: 'Ease & focus',          ar: 'رَبِّ اشْرَحْ لِي صَدْرِي',           tr: 'Rabbi-shrah li sadri',        en: 'My Lord, expand my chest for me.' },
  { label: 'Seeking forgiveness',   ar: 'أَسْتَغْفِرُ اللَّهَ',                  tr: 'Astaghfirullah',              en: 'I seek the forgiveness of Allah.' },
  { label: 'Steadfast in prayer',   ar: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ', tr: "Rabbi-j'alni muqimas-salah",  en: 'My Lord, make me an establisher of prayer.' },
];

export const MOSQUES = [
  { name: 'Masjid Negara',                   addr: 'Jln Perdana, Tasik Perdana, KL',    km: 1.2, open: true,  tint: '#1FB29D' },
  { name: 'Masjid Jamek Sultan Abdul Samad', addr: 'Jln Tun Perak, City Centre, KL',    km: 1.8, open: true,  tint: '#3FA796' },
  { name: 'Masjid As-Syakirin (KLCC)',       addr: 'Kuala Lumpur City Centre, KL',       km: 2.1, open: true,  tint: '#5E7CE2' },
  { name: 'Masjid Wilayah Persekutuan',      addr: 'Jln Tuanku Abdul Halim, KL',        km: 3.4, open: false, tint: '#C9A24B' },
  { name: 'Masjid India',                    addr: 'Jln Masjid India, City Centre, KL', km: 1.6, open: true,  tint: '#C079C9' },
];

export const THEMES = [
  { id: 'forest',   name: 'Forest',   dot: '#1FB29D', colors: ['#14463E', '#0C322C', '#07211D'] },
  { id: 'midnight', name: 'Midnight', dot: '#5E7CE2', colors: ['#1E2A52', '#141C3A', '#0C1226'] },
  { id: 'onyx',     name: 'Onyx',     dot: '#C9A24B', colors: ['#232323', '#161616', '#0B0B0B'] },
  { id: 'plum',     name: 'Plum',     dot: '#C079C9', colors: ['#3C2647', '#2A1A33', '#1A0F22'] },
];

export const AI_SUGGESTIONS = [
  'How do I make wudu correctly?',
  'What breaks my fast?',
  'How can I focus better in salah?',
  'What do I say in sujood?',
];

export const INFO = {
  about: {
    title: 'About Khushu',
    body: [
      'Khushu helps Muslims build consistency in prayer through focus and gentle, positive reinforcement.',
      "Your companion Noor reminds you when each prayer arrives, guides a calm focus session, and celebrates every step of your journey — never shaming, always encouraging.",
      "Beyond reminders, Khushu offers a distraction-free Focus Launcher, Qur'an with tajwid, daily dua & dhikr, and Khushu AI to answer your questions.",
      'Our mission: a softer, more present heart in every salah, in sha Allah.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      "Your trust is an amanah. Khushu collects only what's needed to serve you: your name, location (for prayer times), and prayer activity.",
      'Your location is used solely to calculate accurate prayer times and qibla direction. It is never sold or shared with advertisers.',
      'Prayer history and Khushu scores are stored to power your streaks, progress and insights. You can delete your account and all associated data at any time from Settings.',
      'Khushu AI conversations are processed to generate responses and are not used to identify you.',
      'Questions? Reach us at privacy@khushu.app',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'By using Khushu you agree to use the app for lawful, personal, non-commercial purposes.',
      'Khushu AI and prayer-time calculations are provided for guidance and convenience. For religious rulings, always consult a qualified local scholar.',
      'Khushu+ is billed through your app store account. A free trial converts to a paid subscription unless cancelled before it ends; manage or cancel anytime in your store settings.',
      'We may update features and these terms over time; continued use means acceptance of the latest version.',
      'Contact: support@khushu.app',
    ],
  },
};

export const FAQ = [
  { q: 'How are prayer times calculated?',  a: 'From your location, timezone and chosen calculation method & madhab. You can adjust the method and Asr (madhab) basis in Settings.' },
  { q: 'What is the Khushu score?',         a: 'A gentle measure of your focus and consistency — it rises as you pray on time and complete focus sessions, and dips softly when prayers are missed.' },
  { q: 'Why did my streak reset?',          a: 'The streak counts consecutive prayers. Missing a prayer resets it to 0 — but every new prayer is a fresh start, and Noor is with you.' },
  { q: 'What does Khushu+ include?',        a: 'The Focus Launcher with themes, deep Khushu sessions, Qur\'an with tajwid, the full library, weekly AI reflections and Khushu AI.' },
  { q: 'How do I cancel Khushu+?',          a: 'Manage your subscription anytime through your app store account settings. Your data stays yours.' },
];

export const REFLECT = [
  { kind: 'dhikr',  label: 'MORNING DHIKR',  arabic: 'سُبْحَانَ اللَّهِ',              translit: 'SubhanAllah',        translation: 'Glory be to Allah',                                          target: 33, tint: '#1FB29D', tint2: '#0E7264' },
  { kind: 'dua',    label: 'DUA FOR FOCUS',   arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي',    translit: 'Rabbi-shrah li sadri', translation: 'My Lord, expand for me my chest [with assurance].',         source: 'Surah Ta-Ha · 20:25', tint: '#3A8DD8', tint2: '#1E6FB8' },
  { kind: 'dhikr',  label: 'DHIKR',           arabic: 'الْحَمْدُ لِلَّهِ',              translit: 'Alhamdulillah',      translation: 'All praise is for Allah',                                    target: 33, tint: '#1FB29D', tint2: '#0E7264' },
  { kind: 'dua',    label: 'DUA OF THE DAY',  arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ', translit: "Rabbi-j'alni muqimas-salah", translation: 'My Lord, make me an establisher of prayer.', source: 'Surah Ibrahim · 14:40', tint: '#3A8DD8', tint2: '#1E6FB8' },
  { kind: 'dhikr',  label: 'DHIKR',           arabic: 'اللَّهُ أَكْبَرُ',               translit: 'Allahu Akbar',       translation: 'Allah is the Greatest',                                      target: 34, tint: '#1FB29D', tint2: '#0E7264' },
  { kind: 'hadith', label: 'HADITH OF THE DAY', arabic: '', translit: '', translation: 'The most beloved of deeds to Allah are those done consistently, even if they are few.', source: 'Prophet Muhammad ﷺ · Bukhari & Muslim', tint: '#C98A2B', tint2: '#A86E18' },
];

export const PRAYER_VIS: Record<string, { tileBg: string; sun: string; isMoon: boolean }> = {
  Fajr:    { tileBg: '#FBE3D2', sun: '#F4A06A', isMoon: false },
  Dhuhr:   { tileBg: '#FBEFC9', sun: '#F2C144', isMoon: false },
  Asr:     { tileBg: '#FCE6C4', sun: '#F0AE4A', isMoon: false },
  Maghrib: { tileBg: '#F9D9CE', sun: '#EE8A6B', isMoon: false },
  Isha:    { tileBg: '#DCE7F2', sun: '#6E89B8', isMoon: true },
};

export const PRAYER_SHORT: Record<string, string> = {
  Fajr: 'Fajr', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Mgrb', Isha: 'Isha',
};

export const DEFAULT_PRAYERS = [
  { name: 'Fajr',    time: '4:42 AM', status: 'done',     note: 'On time' },
  { name: 'Dhuhr',   time: '1:08 PM', status: 'done',     note: 'On time' },
  { name: 'Asr',     time: '4:55 PM', status: 'next',     note: '' },
  { name: 'Maghrib', time: '8:21 PM', status: 'upcoming', note: '' },
  { name: 'Isha',    time: '9:48 PM', status: 'upcoming', note: '' },
];

export const LAUNCHER_TOOLS = [
  { key: 'ai',      icon: '🌙', label: 'Khushu AI',     bg: 'rgba(242,199,91,0.22)' },
  { key: 'times',   icon: '🕐', label: 'Prayer times',  bg: 'rgba(242,199,91,0.2)' },
  { key: 'tasbih',  icon: '📿', label: 'Tasbih',        bg: 'rgba(127,211,194,0.2)' },
  { key: 'dua',     icon: '🤲', label: "Du'a",           bg: 'rgba(127,211,194,0.2)' },
  { key: 'dhikr',   icon: '💫', label: 'Adhkar',         bg: 'rgba(127,211,194,0.2)' },
  { key: 'quran',   icon: '📖', label: "Qur'an",         bg: 'rgba(242,199,91,0.2)' },
  { key: 'howto',   icon: '🕋', label: 'How to pray',   bg: 'rgba(242,199,91,0.2)' },
  { key: 'report',  icon: '📊', label: 'Weekly report', bg: 'rgba(127,211,194,0.2)' },
  { key: 'hadith',  icon: '📜', label: 'Hadith',         bg: 'rgba(127,211,194,0.2)' },
  { key: 'sunnah',  icon: '🌙', label: 'Sunnah',         bg: 'rgba(127,211,194,0.2)' },
  { key: 'qibla',   icon: '🧭', label: 'Qibla',          bg: 'rgba(242,199,91,0.2)' },
  { key: 'library', icon: '📚', label: 'Library',        bg: 'rgba(127,211,194,0.2)' },
];
