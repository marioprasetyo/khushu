import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, fonts, shadows } from '../theme';
import { useStore } from '../store/useStore';

export default function BadgeToast() {
  const { newBadge, setNewBadge } = useStore();
  const translateY = useRef(new Animated.Value(-120)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!newBadge) return;
    Animated.sequence([
      Animated.parallel([
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true, damping: 14 }),
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]),
      Animated.delay(2800),
      Animated.parallel([
        Animated.timing(translateY, { toValue: -120, duration: 300, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]),
    ]).start(() => setNewBadge(null));
  }, [newBadge]);

  if (!newBadge) return null;

  return (
    <Animated.View style={[styles.toast, { transform: [{ translateY }], opacity }]}>
      <View style={[styles.iconBg, { backgroundColor: newBadge.tint + '22' }]}>
        <Text style={{ fontSize: 28 }}>{newBadge.icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>Badge unlocked!</Text>
        <Text style={styles.name}>{newBadge.title}</Text>
      </View>
      <Text style={{ fontSize: 22 }}>🎉</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: 56,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 14,
    zIndex: 999,
    ...shadows.card,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  iconBg: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  label: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: colors.primary, letterSpacing: 0.5 },
  name: { fontFamily: fonts.fredokaBold, fontSize: 17, color: colors.textDark },
});
