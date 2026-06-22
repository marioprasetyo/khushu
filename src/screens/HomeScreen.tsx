import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Rect, Path } from 'react-native-svg';
import NoorMascot from '../components/NoorMascot';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore, selectNextPrayer, selectTodayDone } from '../store/useStore';
import { PRAYER_VIS, PRAYER_SHORT, BADGES } from '../data/constants';

function chipStyle(status: string, prayerDue: boolean): { text: string; color: string; bg: string } {
  if (status === 'done') return { text: '✓ ON TIME', color: '#0E8576', bg: '#DDF2EC' };
  if (status === 'next' && prayerDue) return { text: 'PRAY NOW', color: '#fff', bg: colors.primary };
  if (status === 'next') return { text: 'UP NEXT', color: '#B07D14', bg: '#FBF0D2' };
  if (status === 'missed') return { text: 'MISSED', color: '#C0503A', bg: '#FBE3DD' };
  return { text: 'UPCOMING', color: '#7E9D95', bg: '#EDF4F1' };
}

function pillColor(status: string) {
  if (status === 'done') return colors.primary;
  if (status === 'next') return colors.gold;
  return '#D7E6E0';
}

export default function HomeScreen() {
  const { ob, prayers, streak, khushu, prayerDue, setSession, setReminder, setReflect, setAiOpen, setPremiumOpen,
    session, setElapsed } = useStore();
  const name = ob.name || 'friend';
  const next = selectNextPrayer(prayers);
  const todayDone = selectTodayDone(prayers);
  const nv = next ? PRAYER_VIS[next.name] : PRAYER_VIS['Asr'];

  const circ = 2 * Math.PI * 31;
  const khushuDash = circ * (1 - khushu / 100);

  const streakDots = prayers.map((p) => ({
    done: p.status === 'done',
    current: p.status === 'next',
  }));

  const startSession = () => {
    if (!next) return;
    const startTime = Date.now();
    setSession({ prayer: next.name, time: next.time, phase: 'active' });
    setElapsed(0);
    setReminder(null);
  };

  const todayNote = todayDone >= 5 ? "All prayers complete — masha'Allah! 🌟" : `${5 - todayDone} more to go — you've got this 💚`;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SafeAreaView edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Assalamu alaikum,</Text>
            <Text style={styles.name}>{name}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.dateText}>Thu, Jun 19</Text>
            <Text style={styles.hijriText}>23 Dhul-Hijjah</Text>
          </View>
        </View>

        {/* Noor Hero Card */}
        <LinearGradient colors={['#D9F1E8', '#BCE6D9']} style={styles.heroCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <NoorMascot size={98} />
            <View style={styles.heroBubble}>
              {prayerDue ? (
                <Text style={styles.heroBubbleText}>
                  It's <Text style={{ color: colors.primaryDark, fontFamily: fonts.nunitoExtraBold }}>{next?.name}</Text> time now 🌙 — shall we begin your Khushu session together?
                </Text>
              ) : (
                <Text style={styles.heroBubbleText}>
                  {next?.name} is in <Text style={{ color: colors.primaryDark, fontFamily: fonts.nunitoExtraBold }}>1h 12m</Text>. I'll gently remind you when it's time 🤍
                </Text>
              )}
            </View>
          </View>
        </LinearGradient>

        {/* Next prayer card */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={[styles.prayerTile, { backgroundColor: nv?.tileBg }]}>
              <Svg width={26} height={26} viewBox="0 0 26 26">
                <Circle cx="13" cy="13" r="7.5" fill={nv?.sun} />
              </Svg>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nextLabel}>NEXT PRAYER</Text>
              <Text style={styles.nextName}>{next?.name} · {next?.time}</Text>
              <Text style={styles.nextCountdown}>in 1h 12m</Text>
            </View>
          </View>
          {prayerDue ? (
            <TouchableOpacity style={styles.startBtn} onPress={startSession} activeOpacity={0.85}>
              <Text style={styles.startBtnText}>Start Khushu session →</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.lockedBtn}>
              <Text style={styles.lockedBtnText}>🔒 Khushu opens at {next?.time}</Text>
            </View>
          )}
        </View>

        {/* Streak + Khushu row */}
        <View style={styles.statsRow}>
          <View style={[styles.card, { flex: 1 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: 24 }}>🔥</Text>
              <Text style={styles.streakNum}>{streak}</Text>
            </View>
            <Text style={styles.streakLabel}>prayer streak</Text>
            <View style={{ flexDirection: 'row', gap: 4, marginTop: 11 }}>
              {streakDots.map((d, i) => (
                <View
                  key={i}
                  style={[styles.streakDot, d.current ? styles.streakDotCurrent : d.done ? styles.streakDotDone : styles.streakDotOff]}
                />
              ))}
            </View>
          </View>

          <LinearGradient colors={[colors.primary, '#0E7C6E']} style={[styles.card, { flex: 1, alignItems: 'center' }]}>
            <View style={{ width: 78, height: 78 }}>
              <Svg width={78} height={78} viewBox="0 0 78 78" style={{ transform: [{ rotate: '-90deg' }] }}>
                <Circle cx="39" cy="39" r="31" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth={8} />
                <Circle cx="39" cy="39" r="31" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round"
                  strokeDasharray={circ} strokeDashoffset={khushuDash} />
              </Svg>
              <View style={StyleSheet.absoluteFill} pointerEvents="none">
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontFamily: fonts.fredokaBold, fontSize: 26, color: '#fff' }}>{khushu}</Text>
                </View>
              </View>
            </View>
            <Text style={{ fontFamily: fonts.nunitoBold, fontSize: 12, color: 'rgba(255,255,255,0.92)', marginTop: 7 }}>Khushu score</Text>
          </LinearGradient>
        </View>

        {/* Today's prayers */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <Text style={styles.sectionTitle}>Today's prayers</Text>
            <Text style={styles.doneCount}><Text style={styles.doneNum}>{todayDone}</Text> / 5</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
            {prayers.map((p) => (
              <View key={p.name} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
                <View style={[styles.pillBar, { backgroundColor: pillColor(p.status) }]} />
                <Text style={styles.pillLabel}>{PRAYER_SHORT[p.name]}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.todayNote}>{todayNote}</Text>
        </View>

        {/* Schedule */}
        <Text style={styles.sectionHeader}>Today's schedule</Text>
        <View style={{ gap: 10 }}>
          {prayers.map((p) => {
            const vis = PRAYER_VIS[p.name];
            const chip = chipStyle(p.status, prayerDue);
            return (
              <View key={p.name} style={[styles.prayerRow, p.status === 'next' && styles.prayerRowNext]}>
                <View style={[styles.prayerRowTile, { backgroundColor: vis.tileBg }]}>
                  <Svg width={22} height={22} viewBox="0 0 22 22">
                    {vis.isMoon
                      ? <Path d="M16 4.5a7.5 7.5 0 1 0 1.5 8.5A5.8 5.8 0 0 1 16 4.5Z" fill={vis.sun} />
                      : <Circle cx="11" cy="11" r="6.5" fill={vis.sun} />}
                  </Svg>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.prayerName}>{p.name}</Text>
                  <Text style={styles.prayerTime}>{p.time}</Text>
                </View>
                <View style={[styles.chip, { backgroundColor: chip.bg }]}>
                  <Text style={[styles.chipText, { color: chip.color }]}>{chip.text}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Daily Reflection */}
        <Text style={styles.sectionHeader}>Daily reflection</Text>
        <TouchableOpacity
          style={styles.reflectCard}
          onPress={() => useStore.getState().setReflect({ open: true, index: 0, counts: {} })}
          activeOpacity={0.9}
        >
          <LinearGradient colors={['#1FB29D', '#0E7264']} style={styles.reflectGrad}>
            <View style={styles.reflectIcon}>
              <Text style={{ fontSize: 24 }}>📖</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.reflectTitle}>Today's dua & dhikr</Text>
              <Text style={styles.reflectSub}>Swipe through 6 cards</Text>
            </View>
            <Text style={{ color: '#fff', fontSize: 20 }}>›</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Ask Khushu AI */}
        <TouchableOpacity
          style={[styles.card, { flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 13 }]}
          onPress={() => { const s = useStore.getState(); if (s.premium) s.setAiOpen(true); else s.setPremiumOpen(true); }}
          activeOpacity={0.85}
        >
          <View style={styles.aiIcon}>
            <Text style={{ fontSize: 22 }}>🌙</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <Text style={styles.aiTitle}>Ask Khushu AI</Text>
              <View style={styles.premiumBadge}><Text style={styles.premiumBadgeText}>PREMIUM</Text></View>
            </View>
            <Text style={styles.aiSub}>Questions about prayer, Islam & more</Text>
          </View>
          <Text style={{ color: colors.textMuted, fontSize: 18 }}>›</Text>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 18, paddingBottom: 20 },
  header: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', paddingTop: 8, paddingBottom: 16, paddingHorizontal: 2 },
  greeting: { fontFamily: fonts.nunitoBold, fontSize: 13, color: colors.textLight, letterSpacing: 0.3 },
  name: { fontFamily: fonts.fredokaSemiBold, fontSize: 25, color: colors.textDark, marginTop: 1 },
  dateText: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight },
  hijriText: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.accent },
  heroCard: { borderRadius: 30, padding: 18, marginBottom: 14, shadowColor: '#19A892', shadowOffset: { width: 0, height: 14 }, shadowOpacity: 0.4, shadowRadius: 34, elevation: 8 },
  heroBubble: { flex: 1, backgroundColor: '#fff', borderRadius: 18, borderBottomLeftRadius: 6, padding: 13, shadowColor: '#1F3D38', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 3 },
  heroBubbleText: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, lineHeight: 20, color: '#244B45' },
  card: { backgroundColor: '#fff', borderRadius: radii.xl, padding: 16, marginBottom: 13, ...shadows.card },
  prayerTile: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  nextLabel: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: colors.accent, letterSpacing: 1 },
  nextName: { fontFamily: fonts.fredokaSemiBold, fontSize: 20, color: colors.textDark, marginTop: 1 },
  nextCountdown: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight },
  startBtn: { marginTop: 14, backgroundColor: colors.primary, borderRadius: radii.lg, paddingVertical: 15, alignItems: 'center', ...shadows.button },
  startBtnText: { fontFamily: fonts.fredokaBold, fontSize: 16, color: '#fff' },
  lockedBtn: { marginTop: 14, backgroundColor: '#EFF5F2', borderRadius: radii.lg, paddingVertical: 15, alignItems: 'center' },
  lockedBtnText: { fontFamily: fonts.fredokaBold, fontSize: 15, color: '#7E9D95' },
  statsRow: { flexDirection: 'row', gap: 13, marginBottom: 13 },
  streakNum: { fontFamily: fonts.fredokaBold, fontSize: 30, color: colors.textDark, lineHeight: 34 },
  streakLabel: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight, marginTop: 4 },
  streakDot: { flex: 1, height: 7, borderRadius: 4 },
  streakDotCurrent: { backgroundColor: '#F2B84B' },
  streakDotDone: { backgroundColor: '#F6CE78' },
  streakDotOff: { backgroundColor: '#E4EDE9' },
  sectionTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  doneCount: { fontFamily: fonts.nunitoBold, fontSize: 15, color: colors.accent },
  doneNum: { fontFamily: fonts.fredokaBold, fontSize: 18, color: colors.primaryDark },
  pillBar: { width: '100%', height: 8, borderRadius: 5 },
  pillLabel: { fontFamily: fonts.nunitoBold, fontSize: 10, color: colors.textLight },
  todayNote: { fontFamily: fonts.nunitoSemiBold, fontSize: 13, color: colors.textLight, marginTop: 14 },
  sectionHeader: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark, marginVertical: 10, marginHorizontal: 4 },
  prayerRow: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: '#fff', borderRadius: 20, padding: 13, paddingHorizontal: 15, ...shadows.card, borderWidth: 2, borderColor: 'transparent' },
  prayerRowNext: { borderColor: '#F2D98B' },
  prayerRowTile: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  prayerName: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  prayerTime: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight },
  chip: { paddingVertical: 6, paddingHorizontal: 11, borderRadius: 11 },
  chipText: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, letterSpacing: 0.3 },
  reflectCard: { borderRadius: 26, overflow: 'hidden', shadowColor: '#0F7C6E', shadowOffset: { width: 0, height: 14 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 8 },
  reflectGrad: { flexDirection: 'row', alignItems: 'center', gap: 15, padding: 20 },
  reflectIcon: { width: 54, height: 54, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  reflectTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 18, color: '#fff' },
  reflectSub: { fontFamily: fonts.nunitoBold, fontSize: 12, color: 'rgba(255,255,255,0.82)', marginTop: 2 },
  aiIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: '#15463E', alignItems: 'center', justifyContent: 'center' },
  aiTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  aiSub: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight, marginTop: 2 },
  premiumBadge: { backgroundColor: '#F2C75B', borderRadius: 6, paddingVertical: 3, paddingHorizontal: 6 },
  premiumBadgeText: { fontFamily: fonts.nunitoExtraBold, fontSize: 8, color: '#15463E', letterSpacing: 0.5 },
});
