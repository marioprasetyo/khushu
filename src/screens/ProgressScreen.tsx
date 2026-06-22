import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore, selectTodayDone } from '../store/useStore';
import { LEADERBOARD } from '../data/constants';

const WEEK_DATA = [
  ['M', 5], ['T', 5], ['W', 4], ['T', 5], ['F', 3], ['S', 5],
];

const CONSISTENCY = [
  { name: 'Fajr', pct: 71 }, { name: 'Dhuhr', pct: 95 }, { name: 'Asr', pct: 88 },
  { name: 'Maghrib', pct: 100 }, { name: 'Isha', pct: 84 },
];

function maskName(name: string) {
  const t = name.trim();
  if (t.length <= 2) return t;
  return t[0] + '•••' + t[t.length - 1];
}

export default function ProgressScreen() {
  const { streak, khushu, prayers, lbMetric, setLbMetric, setPremiumOpen, premium, setReportOpen } = useStore();
  const todayDone = selectTodayDone(prayers);

  const wkData = [...WEEK_DATA, ['S', todayDone]] as [string, number][];
  const weekPct = Math.round(wkData.reduce((a, w) => a + w[1], 0) / (wkData.length * 5) * 100) + '%';

  const youVal = lbMetric === 'prayer' ? streak : Math.floor(khushu / 5);
  const rows = [
    ...LEADERBOARD.map((u) => ({ name: maskName(u.name), val: lbMetric === 'prayer' ? u.prayer : u.khushu, you: false })),
    { name: 'You', val: youVal, you: true },
  ].sort((a, b) => b.val - a.val).map((r, i) => ({
    ...r,
    rank: i + 1,
    rankLabel: i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : String(i + 1),
  }));

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SafeAreaView edges={['top']}>
        <Text style={styles.title}>Your progress</Text>
        <Text style={styles.sub}>Every prayer counts. Keep going. 💚</Text>

        {/* Streak hero */}
        <LinearGradient colors={['#FBE6BB', '#F6CE78']} style={styles.streakHero}>
          <View style={styles.streakIcon}>
            <Text style={{ fontSize: 32 }}>🔥</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.streakNum}>{streak} <Text style={styles.streakUnit}>prayers</Text></Text>
            <Text style={styles.streakSub}>prayer streak · longest 47 prayers</Text>
          </View>
        </LinearGradient>

        {/* Weekly AI reflection */}
        <TouchableOpacity
          style={styles.aiCard}
          onPress={() => premium ? setReportOpen(true) : setPremiumOpen(true)}
          activeOpacity={0.9}
        >
          <LinearGradient colors={['#15463E', '#0B2E29']} style={styles.aiGrad}>
            <View style={styles.aiIcon}><Text style={{ fontSize: 22 }}>✨</Text></View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <Text style={styles.aiTitle}>Weekly reflection</Text>
                <View style={styles.premiumBadge}><Text style={styles.premiumText}>PREMIUM</Text></View>
              </View>
              <Text style={styles.aiSub}>AI insight on your week with Noor</Text>
            </View>
            <Text style={{ color: '#F2C75B', fontSize: 20 }}>›</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Weekly consistency */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <Text style={styles.cardTitle}>Weekly consistency</Text>
            <Text style={styles.weekPct}>{weekPct}</Text>
          </View>
          <View style={styles.chart}>
            {wkData.map(([d, n], i) => {
              const h = Math.max(8, (n / 5) * 100);
              const c = i === 6 ? '#F2B84B' : n >= 4 ? colors.primary : '#9FD8CC';
              return (
                <View key={i} style={styles.bar}>
                  <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                    <View style={{ height: `${h}%` as any, backgroundColor: c, borderRadius: 8 }} />
                  </View>
                  <Text style={styles.barLabel}>{d}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Stat tiles */}
        <View style={styles.statsRow}>
          {[
            { label: 'On time', val: 24, color: colors.accent },
            { label: 'Late',    val: 4,  color: '#E8945F' },
            { label: 'Missed',  val: 2,  color: '#DB7A66' },
          ].map((s) => (
            <View key={s.label} style={styles.statTile}>
              <Text style={[styles.statVal, { color: s.color }]}>{s.val}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* By prayer */}
        <View style={styles.card}>
          <Text style={[styles.cardTitle, { marginBottom: 6 }]}>By prayer</Text>
          {CONSISTENCY.map((c) => (
            <View key={c.name} style={styles.consistRow}>
              <Text style={styles.consistName}>{c.name}</Text>
              <View style={styles.consistBar}>
                <View style={[styles.consistFill, { width: `${c.pct}%` as any }]} />
              </View>
              <Text style={styles.consistPct}>{c.pct}%</Text>
            </View>
          ))}
        </View>

        {/* Leaderboard */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={{ fontSize: 19 }}>🏆</Text>
            <Text style={styles.cardTitle}>Kuala Lumpur leaderboard</Text>
          </View>
          <Text style={styles.lbNote}>Names are private — only you see your full name.</Text>

          <View style={styles.lbTabs}>
            {(['prayer', 'khushu'] as const).map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.lbTab, lbMetric === m && styles.lbTabActive]}
                onPress={() => setLbMetric(m)}
                activeOpacity={0.8}
              >
                <Text style={[styles.lbTabText, lbMetric === m && styles.lbTabTextActive]}>
                  {m === 'prayer' ? 'Prayer streak' : 'Khushu streak'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ gap: 8, marginTop: 13 }}>
            {rows.map((r) => (
              <View key={r.name + r.rank} style={[styles.lbRow, r.you && styles.lbRowYou]}>
                <Text style={[styles.lbRank, r.rank <= 3 ? { color: '#0E8576' } : { color: '#9DB8B1' }]}>{r.rankLabel}</Text>
                <Text style={styles.lbName}>{r.name}</Text>
                <Text style={styles.lbVal}>{r.val} <Text style={styles.lbUnit}>{lbMetric === 'prayer' ? 'prayers' : 'days'}</Text></Text>
              </View>
            ))}
          </View>
        </View>
        <View style={{ height: 20 }} />
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 18 },
  title: { fontFamily: fonts.fredokaSemiBold, fontSize: 26, color: colors.textDark, paddingTop: 8, paddingBottom: 4, paddingHorizontal: 2 },
  sub: { fontFamily: fonts.nunitoBold, fontSize: 13, color: colors.textLight, paddingHorizontal: 2, paddingBottom: 16 },
  streakHero: { borderRadius: 28, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 14, shadowColor: '#F2B84B', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.5, shadowRadius: 28, elevation: 7 },
  streakIcon: { width: 62, height: 62, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.55)', alignItems: 'center', justifyContent: 'center' },
  streakNum: { fontFamily: fonts.fredokaBold, fontSize: 38, color: '#7A4F00', lineHeight: 42 },
  streakUnit: { fontFamily: fonts.fredokaBold, fontSize: 15 },
  streakSub: { fontFamily: fonts.nunitoBold, fontSize: 13, color: '#9A6A12', marginTop: 3 },
  aiCard: { borderRadius: 24, overflow: 'hidden', marginBottom: 14, shadowColor: '#0B2E29', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.5, shadowRadius: 28, elevation: 7 },
  aiGrad: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 17 },
  aiIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: 'rgba(242,213,120,0.85)', alignItems: 'center', justifyContent: 'center' },
  aiTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 17, color: '#fff' },
  premiumBadge: { backgroundColor: '#F2C75B', borderRadius: 6, paddingVertical: 3, paddingHorizontal: 6 },
  premiumText: { fontFamily: fonts.nunitoExtraBold, fontSize: 8, color: '#15463E', letterSpacing: 0.5 },
  aiSub: { fontFamily: fonts.nunitoBold, fontSize: 12, color: '#AFD9CF', marginTop: 2 },
  card: { backgroundColor: '#fff', borderRadius: radii.xl, padding: 18, marginBottom: 14, ...shadows.card },
  cardTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  weekPct: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.accent },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, height: 110, marginTop: 16 },
  bar: { flex: 1, height: '100%', alignItems: 'center', gap: 7 },
  barLabel: { fontFamily: fonts.nunitoBold, fontSize: 11, color: colors.textLight },
  statsRow: { flexDirection: 'row', gap: 11, marginBottom: 14 },
  statTile: { flex: 1, backgroundColor: '#fff', borderRadius: 20, padding: 15, alignItems: 'center', ...shadows.card },
  statVal: { fontFamily: fonts.fredokaBold, fontSize: 26 },
  statLabel: { fontFamily: fonts.nunitoBold, fontSize: 11, color: colors.textLight, marginTop: 2 },
  consistRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 9 },
  consistName: { width: 62, fontFamily: fonts.nunitoBold, fontSize: 13, color: '#244B45' },
  consistBar: { flex: 1, height: 9, borderRadius: 6, backgroundColor: '#EDF4F1', overflow: 'hidden' },
  consistFill: { height: '100%', borderRadius: 6, backgroundColor: colors.primary },
  consistPct: { width: 40, textAlign: 'right', fontFamily: fonts.nunitoBold, fontSize: 13, color: colors.accent },
  lbNote: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textMuted, marginTop: 2 },
  lbTabs: { flexDirection: 'row', gap: 4, backgroundColor: '#EDF4F1', borderRadius: 14, padding: 4, marginTop: 13 },
  lbTab: { flex: 1, borderRadius: 11, paddingVertical: 9, alignItems: 'center' },
  lbTabActive: { backgroundColor: colors.primary },
  lbTabText: { fontFamily: fonts.nunitoBold, fontSize: 13, color: colors.textLight },
  lbTabTextActive: { color: '#fff' },
  lbRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderWidth: 2, borderColor: 'transparent', borderRadius: 16, padding: 11, paddingHorizontal: 13 },
  lbRowYou: { backgroundColor: '#E7F7F1', borderColor: colors.primary },
  lbRank: { width: 28, textAlign: 'center', fontFamily: fonts.fredokaBold, fontSize: 15 },
  lbName: { flex: 1, fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textDark },
  lbVal: { fontFamily: fonts.fredokaBold, fontSize: 15, color: '#0E8576' },
  lbUnit: { fontFamily: fonts.nunitoBold, fontSize: 11, color: colors.textMuted },
});
