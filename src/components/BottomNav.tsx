import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../theme';
import { useStore } from '../store/useStore';

const TABS = [
  { key: 'home',     icon: '🏠', label: 'Home' },
  { key: 'progress', icon: '📈', label: 'Progress' },
  { key: 'quran',    icon: '📖', label: "Qur'an" },
  { key: 'account',  icon: '👤', label: 'Profile' },
] as const;

export default function BottomNav() {
  const { tab, setTab } = useStore();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.nav, { paddingBottom: insets.bottom + 4 }]}>
      {TABS.map((t) => {
        const active = tab === t.key;
        return (
          <TouchableOpacity key={t.key} style={styles.item} onPress={() => setTab(t.key)} activeOpacity={0.7}>
            <Text style={styles.icon}>{t.icon}</Text>
            <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
            {active && <View style={styles.dot} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#EDF4F1',
    paddingTop: 10,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  icon: {
    fontSize: 22,
  },
  label: {
    fontFamily: fonts.nunitoBold,
    fontSize: 10,
    color: colors.textMuted,
    letterSpacing: 0.2,
  },
  labelActive: {
    color: colors.primary,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 1,
  },
});
