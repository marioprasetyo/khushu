import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import NoorMascot from '../components/NoorMascot';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore, selectBadges } from '../store/useStore';

const ABOUT_ROWS = [
  { key: 'about',   icon: '🕊️', label: 'About Khushu' },
  { key: 'faq',     icon: '💬', label: 'FAQ' },
  { key: 'privacy', icon: '🔒', label: 'Privacy Policy' },
  { key: 'terms',   icon: '📄', label: 'Terms & Conditions' },
  { key: 'rate',    icon: '⭐', label: 'Rate us' },
];

export default function AccountScreen() {
  const { ob, streak, khushu, setSettingsOpen, setAchPage, setPremiumOpen, premium,
    setInfoPage, setRateOpen, setDeleteOpen } = useStore();

  const badges = selectBadges(streak, khushu, ob.habit);
  const topBadges = badges.sort((a, b) => (b.on ? 1 : 0) - (a.on ? 1 : 0)).slice(0, 4);
  const unlockedCount = badges.filter((b) => b.on).length;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity style={styles.settingsBtn} onPress={() => setSettingsOpen(true)}>
            <Text style={{ fontSize: 20 }}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Profile card */}
        <LinearGradient colors={['#D9F1E8', '#BCE6D9']} style={styles.profileCard}>
          <NoorMascot size={96} />
          <View style={{ flex: 1, paddingLeft: 8 }}>
            <Text style={styles.profileName}>{ob.name || 'Friend'}</Text>
            <Text style={styles.profileMember}>Member since Jun 2026</Text>
            <Text style={styles.profileNoor}>with Noor 🤍</Text>
          </View>
        </LinearGradient>

        {/* Premium */}
        {!premium && (
          <TouchableOpacity style={styles.premiumCard} onPress={() => setPremiumOpen(true)} activeOpacity={0.9}>
            <LinearGradient colors={['#15463E', '#0B2E29']} style={styles.premiumGrad}>
              <View style={styles.premiumIcon}><Text style={{ fontSize: 22 }}>✨</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.premiumTitle}>Unlock Khushu+</Text>
                <Text style={styles.premiumSub}>Focus Launcher, AI, full library & more</Text>
              </View>
              <Text style={{ color: '#F2C75B', fontSize: 20 }}>›</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Achievements */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <Text style={styles.cardTitle}>Achievements</Text>
            <TouchableOpacity onPress={() => setAchPage(true)}>
              <Text style={styles.seeAll}>{unlockedCount}/{badges.length} unlocked ›</Text>
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: 'row', gap: 9 }}>
            {topBadges.map((b) => (
              <View key={b.id} style={[styles.badgeTile, { backgroundColor: b.on ? b.tint : '#EEF3F1' }]}>
                <Text style={{ fontSize: 24 }}>{b.on ? b.icon : '🔒'}</Text>
                <Text style={[styles.badgeTitle, { color: b.on ? '#fff' : colors.textMuted }]}>{b.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Settings & info rows */}
        <View style={styles.card}>
          {ABOUT_ROWS.map((row, i) => (
            <TouchableOpacity
              key={row.key}
              style={[styles.row, i < ABOUT_ROWS.length - 1 && styles.rowBorder]}
              onPress={() => {
                if (row.key === 'rate') setRateOpen(true);
                else setInfoPage(row.key);
              }}
              activeOpacity={0.7}
            >
              <Text style={{ fontSize: 20 }}>{row.icon}</Text>
              <Text style={styles.rowLabel}>{row.label}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Danger zone */}
        <TouchableOpacity style={styles.deleteBtn} onPress={() => setDeleteOpen(true)}>
          <Text style={styles.deleteText}>Delete account</Text>
        </TouchableOpacity>
        <View style={{ height: 20 }} />
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 18 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, paddingBottom: 16, paddingHorizontal: 2 },
  title: { fontFamily: fonts.fredokaSemiBold, fontSize: 26, color: colors.textDark },
  settingsBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadows.card },
  profileCard: { borderRadius: 28, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 14, shadowColor: '#19A892', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.4, shadowRadius: 30, elevation: 8 },
  profileName: { fontFamily: fonts.fredokaSemiBold, fontSize: 24, color: colors.textDark, marginTop: 8 },
  profileMember: { fontFamily: fonts.nunitoBold, fontSize: 12, color: '#3C6359', marginTop: 2 },
  profileNoor: { fontFamily: fonts.nunitoBold, fontSize: 12, color: '#3C6359' },
  premiumCard: { borderRadius: 24, overflow: 'hidden', marginBottom: 14, shadowColor: '#0B2E29', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.5, shadowRadius: 28, elevation: 7 },
  premiumGrad: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18 },
  premiumIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: 'rgba(242,213,120,0.85)', alignItems: 'center', justifyContent: 'center' },
  premiumTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 17, color: '#fff' },
  premiumSub: { fontFamily: fonts.nunitoBold, fontSize: 12, color: '#AFD9CF', marginTop: 2 },
  card: { backgroundColor: '#fff', borderRadius: radii.xl, padding: 18, marginBottom: 14, ...shadows.card },
  cardTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  seeAll: { fontFamily: fonts.nunitoBold, fontSize: 13, color: colors.primary },
  badgeTile: { flex: 1, borderRadius: 16, padding: 12, alignItems: 'center', gap: 6 },
  badgeTitle: { fontFamily: fonts.nunitoBold, fontSize: 10, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 13 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#F0F5F2' },
  rowLabel: { flex: 1, fontFamily: fonts.nunitoSemiBold, fontSize: 15, color: colors.textDark },
  deleteBtn: { alignItems: 'center', paddingVertical: 16 },
  deleteText: { fontFamily: fonts.nunitoBold, fontSize: 14, color: '#C9512F' },
});
