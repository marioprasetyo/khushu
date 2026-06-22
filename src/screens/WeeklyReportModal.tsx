import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';

const INSIGHTS = [
  { icon: '🔥', label: 'Strongest streak', value: '5 days in a row' },
  { icon: '🕌', label: 'Best prayer', value: 'Fajr — 6/7 days' },
  { icon: '📿', label: 'Total focus time', value: '3h 42m' },
  { icon: '✨', label: 'Khushu score', value: '+8 points this week' },
];

const BAR_DATA = [
  { day: 'M', count: 5 },
  { day: 'T', count: 4 },
  { day: 'W', count: 5 },
  { day: 'T', count: 3 },
  { day: 'F', count: 5 },
  { day: 'S', count: 2 },
  { day: 'S', count: 4 },
];

const MAX = 5;

export default function WeeklyReportModal() {
  const { reportOpen, setReportOpen, ob, streak } = useStore();
  const userName = ob.name;

  if (!reportOpen) return null;

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <LinearGradient colors={['#EAF7F1', '#C7E6DC', '#EAF7F1']} style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1 }}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setReportOpen(false)}>
              <Text style={{ color: colors.textDark, fontSize: 22 }}>✕</Text>
            </TouchableOpacity>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.badge}>WEEKLY REPORT</Text>
              <Text style={styles.title}>Your week in review</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
            <View style={styles.heroCard}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.heroGrad}>
                <Text style={styles.heroEmoji}>🌿</Text>
                <Text style={styles.heroText}>
                  Masha'Allah{userName ? `, ${userName}` : ''}! You prayed {streak} prayers this week with intention and presence.
                </Text>
              </LinearGradient>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Daily prayers completed</Text>
              <View style={styles.barChart}>
                {BAR_DATA.map((d, i) => (
                  <View key={i} style={styles.barCol}>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { height: `${(d.count / MAX) * 100}%` }]} />
                    </View>
                    <Text style={styles.barDay}>{d.day}</Text>
                    <Text style={styles.barCount}>{d.count}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Key insights</Text>
              <View style={styles.insights}>
                {INSIGHTS.map((ins) => (
                  <View key={ins.label} style={styles.insightCard}>
                    <Text style={{ fontSize: 24 }}>{ins.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.insLabel}>{ins.label}</Text>
                      <Text style={styles.insValue}>{ins.value}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.aiSection}>
              <Text style={styles.aiLabel}>AI REFLECTION</Text>
              <Text style={styles.aiText}>
                "Your consistency this week shows real growth. You missed Asr twice — consider setting a dedicated reminder before work calls. Keep building on your Fajr habit. Every prayer is a new beginning."
              </Text>
              <Text style={styles.aiSig}>— Khushu AI</Text>
            </View>

            <TouchableOpacity style={styles.shareBtn}>
              <Text style={styles.shareBtnText}>Share my report 🤍</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  closeBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadows.card },
  badge: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: colors.primary, letterSpacing: 1 },
  title: { fontFamily: fonts.fredokaBold, fontSize: 26, color: colors.textDark },
  scroll: { padding: 20, gap: 20, paddingBottom: 40 },
  heroCard: { borderRadius: 24, overflow: 'hidden', ...shadows.card },
  heroGrad: { padding: 22, gap: 10, flexDirection: 'row', alignItems: 'center' },
  heroEmoji: { fontSize: 36 },
  heroText: { flex: 1, fontFamily: fonts.nunitoSemiBold, fontSize: 16, lineHeight: 24, color: '#fff' },
  section: { backgroundColor: '#fff', borderRadius: 20, padding: 18, ...shadows.card, gap: 14 },
  sectionTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 17, color: colors.textDark },
  barChart: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, height: 100 },
  barCol: { flex: 1, alignItems: 'center', gap: 4 },
  barTrack: { flex: 1, width: '70%', backgroundColor: '#EAF6F1', borderRadius: 6, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', backgroundColor: colors.primary, borderRadius: 6 },
  barDay: { fontFamily: fonts.nunitoBold, fontSize: 11, color: colors.textMuted },
  barCount: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: colors.primary },
  insights: { gap: 10 },
  insightCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.surface, borderRadius: 14, padding: 14 },
  insLabel: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textMuted, marginBottom: 2 },
  insValue: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  aiSection: { backgroundColor: '#1F3D38', borderRadius: 20, padding: 20, gap: 10 },
  aiLabel: { fontFamily: fonts.nunitoExtraBold, fontSize: 10, color: '#7DD3C4', letterSpacing: 1 },
  aiText: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 24, color: 'rgba(255,255,255,0.85)', fontStyle: 'italic' },
  aiSig: { fontFamily: fonts.nunitoBold, fontSize: 12, color: '#7DD3C4' },
  shareBtn: { backgroundColor: '#fff', borderRadius: radii.lg, paddingVertical: 15, alignItems: 'center', borderWidth: 2, borderColor: colors.border, ...shadows.card },
  shareBtnText: { fontFamily: fonts.fredokaBold, fontSize: 16, color: colors.textDark },
});
