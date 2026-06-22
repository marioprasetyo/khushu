import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import NoorMascot from '../components/NoorMascot';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';
import { SALAH_STEPS, BADGES } from '../data/constants';

export default function SessionScreen() {
  const { session, elapsed, setElapsed, setSession, prayers, setPrayers, setStreak, setKhushu,
    streak, khushu, setNewBadge, setReminder, setPrayerDue, setTab } = useStore();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef(Date.now() - (elapsed * 1000));

  useEffect(() => {
    if (session?.phase !== 'active') return;
    startRef.current = Date.now() - elapsed * 1000;
    timerRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [session?.phase]);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const handleFinish = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    const name = session?.prayer;
    const updated = prayers.map((p) => p.name === name ? { ...p, status: 'done' as const, note: 'On time' } : p);
    const idx = updated.findIndex((p) => p.name === name);
    if (idx > -1 && updated[idx + 1]?.status === 'upcoming') updated[idx + 1] = { ...updated[idx + 1], status: 'next' as const };
    const newStreak = streak + 1;
    const newKhushu = Math.min(100, khushu + 1);
    const unlocked = (BADGES as any[]).find((b: any) =>
      (b.metric === 'streak' && streak < b.threshold && newStreak >= b.threshold) ||
      (b.metric === 'khushu' && Math.floor(khushu / 5) < b.threshold && Math.floor(newKhushu / 5) >= b.threshold)
    ) || null;
    setPrayers(updated);
    setStreak(newStreak);
    setKhushu(newKhushu);
    if (unlocked) setNewBadge(unlocked);
    setSession({ ...session!, phase: 'done' });
    setPrayerDue(false);
  };

  const handleClose = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setSession(null);
    setTab('home');
  };

  if (!session) return null;

  const stepIdx = Math.min(Math.floor(elapsed / 20), SALAH_STEPS.length - 1);
  const currentStep = SALAH_STEPS[stepIdx];

  if (session.phase === 'done') {
    return (
      <Modal animationType="slide" presentationStyle="fullScreen">
        <LinearGradient colors={['#EAF7F1', '#C7E6DC']} style={styles.done}>
          <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 }}>
            <NoorMascot size={130} />
            <Text style={styles.doneTitle}>Alhamdulillah! 🌟</Text>
            <Text style={styles.doneSub}>You completed {session.prayer}. That was {formatTime(elapsed)} of pure focus, in sha Allah.</Text>
            <View style={styles.doneMeta}>
              <View style={styles.doneMetaItem}>
                <Text style={styles.doneMetaVal}>{formatTime(elapsed)}</Text>
                <Text style={styles.doneMetaLabel}>Focus time</Text>
              </View>
              <View style={styles.doneMetaDivider} />
              <View style={styles.doneMetaItem}>
                <Text style={styles.doneMetaVal}>{useStore.getState().streak}🔥</Text>
                <Text style={styles.doneMetaLabel}>Streak</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.doneBtn} onPress={handleClose}>
              <Text style={styles.doneBtnText}>Return home</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </LinearGradient>
      </Modal>
    );
  }

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <LinearGradient colors={['#14463E', '#0C322C', '#07211D']} style={styles.root}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.topBar}>
            <TouchableOpacity onPress={handleClose}>
              <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, fontFamily: fonts.nunitoBold }}>✕ End</Text>
            </TouchableOpacity>
            <Text style={styles.timerText}>{formatTime(elapsed)}</Text>
            <View style={{ width: 60 }} />
          </View>

          <View style={styles.center}>
            <NoorMascot size={110} />
            <Text style={styles.prayerName}>{session.prayer}</Text>
            <Text style={styles.prayerTime}>{session.time}</Text>
          </View>

          {currentStep && (
            <View style={styles.stepCard}>
              <Text style={styles.stepNum}>Step {currentStep.n} of {SALAH_STEPS.length}</Text>
              <Text style={styles.stepTitle}>{currentStep.title}</Text>
              <Text style={styles.stepText}>{currentStep.text}</Text>
            </View>
          )}

          <View style={styles.steps}>
            {SALAH_STEPS.map((_, i) => (
              <View key={i} style={[styles.stepDot, i <= stepIdx && styles.stepDotActive]} />
            ))}
          </View>

          <TouchableOpacity style={styles.finishBtn} onPress={handleFinish}>
            <Text style={styles.finishBtnText}>Complete prayer ✓</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, padding: 24 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  timerText: { fontFamily: fonts.fredokaBold, fontSize: 28, color: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  prayerName: { fontFamily: fonts.fredokaBold, fontSize: 32, color: '#fff', marginTop: 12 },
  prayerTime: { fontFamily: fonts.nunitoBold, fontSize: 16, color: 'rgba(255,255,255,0.7)' },
  stepCard: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, padding: 20, marginBottom: 20 },
  stepNum: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: '#7DD3C4', letterSpacing: 1, marginBottom: 6 },
  stepTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 19, color: '#fff', marginBottom: 8 },
  stepText: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, lineHeight: 22, color: 'rgba(255,255,255,0.82)' },
  steps: { flexDirection: 'row', gap: 6, justifyContent: 'center', marginBottom: 20 },
  stepDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.2)' },
  stepDotActive: { backgroundColor: '#7DD3C4' },
  finishBtn: { backgroundColor: colors.primary, borderRadius: 20, paddingVertical: 17, alignItems: 'center', ...shadows.button },
  finishBtnText: { fontFamily: fonts.fredokaBold, fontSize: 17, color: '#fff' },
  done: { flex: 1 },
  doneTitle: { fontFamily: fonts.fredokaBold, fontSize: 34, color: colors.textDark, marginTop: 20 },
  doneSub: { fontFamily: fonts.nunitoSemiBold, fontSize: 16, lineHeight: 24, color: colors.textLight, textAlign: 'center', marginTop: 12 },
  doneMeta: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 20, padding: 20, marginTop: 28, gap: 20, ...shadows.card },
  doneMetaItem: { flex: 1, alignItems: 'center' },
  doneMetaVal: { fontFamily: fonts.fredokaBold, fontSize: 28, color: colors.textDark },
  doneMetaLabel: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight, marginTop: 4 },
  doneMetaDivider: { width: 1, height: 40, backgroundColor: '#EDF4F1' },
  doneBtn: { marginTop: 28, backgroundColor: colors.primary, borderRadius: radii.lg, paddingVertical: 17, paddingHorizontal: 40, ...shadows.button },
  doneBtnText: { fontFamily: fonts.fredokaBold, fontSize: 17, color: '#fff' },
});
