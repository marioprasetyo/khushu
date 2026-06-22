import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';

function Toggle({ on, onPress }: { on: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.track, { backgroundColor: on ? colors.primary : '#D2E2DC', justifyContent: on ? 'flex-end' : 'flex-start' }]}
    >
      <View style={styles.knob} />
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const { settings, toggleSetting, setSnooze, setSettingsOpen, ob } = useStore();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setSettingsOpen(false)}>
            <Text style={{ fontSize: 20, color: colors.textDark }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Settings</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Notifications</Text>
          {[
            { key: 'reminders' as const, label: 'Prayer reminders', sub: 'Alert when each prayer time arrives' },
            { key: 'daily' as const,     label: 'Daily reflection', sub: 'Morning push for dua & dhikr' },
            { key: 'sound' as const,     label: 'Sound',            sub: 'Play adhan tone on reminder' },
            { key: 'vibrate' as const,   label: 'Vibrate',          sub: 'Vibrate with notification' },
          ].map((item, i, arr) => (
            <View key={item.key} style={[styles.row, i < arr.length - 1 && styles.rowBorder]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowLabel}>{item.label}</Text>
                <Text style={styles.rowSub}>{item.sub}</Text>
              </View>
              <Toggle on={settings[item.key]} onPress={() => toggleSetting(item.key)} />
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Prayer</Text>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowLabel}>Calculation method</Text>
              <Text style={styles.rowSub}>{settings.method}</Text>
            </View>
          </View>
          <View style={[styles.row, styles.rowBorder, { borderTopWidth: 1, borderTopColor: '#F0F5F2' }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowLabel}>Madhab (Asr)</Text>
              <Text style={styles.rowSub}>{ob.madhab || "Shafi'i"}</Text>
            </View>
          </View>
          <View style={[styles.row, { borderTopWidth: 1, borderTopColor: '#F0F5F2' }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowLabel}>Snooze reminder</Text>
              <Text style={styles.rowSub}>{settings.snooze} min</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity style={styles.snoozeBtn} onPress={() => setSnooze(-5)}>
                <Text style={styles.snoozeBtnText}>−</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.snoozeBtn} onPress={() => setSnooze(5)}>
                <Text style={styles.snoozeBtnText}>+</Text>
              </TouchableOpacity>
            </View>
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
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 8, paddingBottom: 16, paddingHorizontal: 2 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadows.card },
  title: { fontFamily: fonts.fredokaSemiBold, fontSize: 22, color: colors.textDark },
  card: { backgroundColor: '#fff', borderRadius: radii.xl, padding: 18, marginBottom: 14, ...shadows.card },
  section: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: colors.textMuted, letterSpacing: 1, marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#F0F5F2' },
  rowLabel: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, color: colors.textDark },
  rowSub: { fontFamily: fonts.nunito, fontSize: 12, color: colors.textLight, marginTop: 2 },
  track: { width: 48, height: 28, borderRadius: 14, padding: 3, flexDirection: 'row', alignItems: 'center' },
  knob: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 2 },
  snoozeBtn: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#EAF6F1', alignItems: 'center', justifyContent: 'center' },
  snoozeBtnText: { fontFamily: fonts.nunitoBold, fontSize: 18, color: colors.textDark },
});
