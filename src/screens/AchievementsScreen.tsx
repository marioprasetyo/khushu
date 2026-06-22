import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, shadows } from '../theme';
import { useStore, selectBadges } from '../store/useStore';
import { BADGES } from '../data/constants';

export default function AchievementsScreen() {
  const { achPage, setAchPage, streak, khushu, ob } = useStore();
  const badges = selectBadges(streak, khushu, ob.habit);
  const earned = badges.filter((b) => b.on);

  if (!achPage) return null;

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setAchPage(false)}>
            <Text style={{ color: colors.textDark, fontSize: 20 }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Achievements</Text>
          <Text style={styles.count}>{earned.length}/{BADGES.length}</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.heroCard}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.heroGrad}>
              <Text style={{ fontSize: 36 }}>🏆</Text>
              <View>
                <Text style={styles.heroTitle}>{earned.length} badges earned</Text>
                <Text style={styles.heroSub}>Keep praying to unlock more</Text>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.grid}>
            {badges.map((b) => (
              <View key={b.id} style={[styles.badgeCard, !b.on && styles.badgeCardLocked]}>
                <View style={[styles.badgeIcon, { backgroundColor: b.on ? b.tint + '22' : '#F0F0F0' }]}>
                  <Text style={{ fontSize: 32 }}>{b.on ? b.icon : '🔒'}</Text>
                </View>
                <Text style={[styles.badgeName, !b.on && { color: colors.textMuted }]}>{b.title}</Text>
                <Text style={styles.badgeDesc}>{b.desc}</Text>
                {!b.on && (
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${b.pct}%` as any, backgroundColor: b.tint }]} />
                  </View>
                )}
                {b.on && (
                  <View style={[styles.unlockedBadge, { backgroundColor: b.tint }]}>
                    <Text style={{ color: '#fff', fontFamily: fonts.nunitoExtraBold, fontSize: 10 }}>EARNED ✓</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingHorizontal: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', ...shadows.card },
  title: { fontFamily: fonts.fredokaBold, fontSize: 22, color: colors.textDark },
  count: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.primary, backgroundColor: colors.primary + '18', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  scroll: { padding: 16, gap: 16, paddingBottom: 40 },
  heroCard: { borderRadius: 24, overflow: 'hidden', ...shadows.card },
  heroGrad: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 20 },
  heroTitle: { fontFamily: fonts.fredokaBold, fontSize: 22, color: '#fff' },
  heroSub: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  badgeCard: { width: '47%', backgroundColor: '#fff', borderRadius: 20, padding: 16, alignItems: 'center', gap: 8, ...shadows.card },
  badgeCardLocked: { opacity: 0.7 },
  badgeIcon: { width: 70, height: 70, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  badgeName: { fontFamily: fonts.fredokaSemiBold, fontSize: 15, color: colors.textDark, textAlign: 'center' },
  badgeDesc: { fontFamily: fonts.nunitoBold, fontSize: 11, color: colors.textMuted, textAlign: 'center', lineHeight: 16 },
  progressBar: { width: '100%', height: 4, backgroundColor: '#EDF4F1', borderRadius: 2 },
  progressFill: { height: '100%', borderRadius: 2 },
  unlockedBadge: { borderRadius: 8, paddingVertical: 4, paddingHorizontal: 8 },
});
