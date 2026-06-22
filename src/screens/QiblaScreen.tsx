import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Modal, Animated, Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';

const MOSQUES = [
  { name: 'Islamic Center of SF', dist: '0.4 mi', time: 'Jumu\'ah: 1:15 PM' },
  { name: 'Masjid Warith Deen Mohammed', dist: '1.1 mi', time: 'Jumu\'ah: 1:00 PM' },
  { name: 'IMAN Center', dist: '2.3 mi', time: 'Jumu\'ah: 12:30 PM' },
];

export default function QiblaScreen() {
  const { qibla: qiblaOpen, setQibla } = useStore();
  const rotation = useRef(new Animated.Value(0)).current;
  const [bearing] = useState(58.3);

  useEffect(() => {
    if (!qiblaOpen) return;
    Animated.timing(rotation, {
      toValue: bearing,
      duration: 1200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [qiblaOpen]);

  if (!qiblaOpen) return null;

  const rotate = rotation.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] });

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setQibla(false)}>
            <Text style={{ color: colors.textDark, fontSize: 20 }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Qibla & Mosques</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.compassSection}>
          <View style={styles.compassOuter}>
            <View style={styles.compassRing}>
              {['N', 'E', 'S', 'W'].map((dir, i) => (
                <Text key={dir} style={[styles.compassDir, { transform: [{ rotate: `${i * 90}deg` }, { translateY: -72 }] }]}>{dir}</Text>
              ))}
              <Animated.View style={[styles.needle, { transform: [{ rotate }] }]}>
                <View style={styles.needleTop} />
                <View style={styles.needleBottom} />
              </Animated.View>
              <View style={styles.compassCenter}>
                <Text style={{ fontSize: 18 }}>🕋</Text>
              </View>
            </View>
          </View>
          <Text style={styles.bearing}>{bearing.toFixed(1)}° NE</Text>
          <Text style={styles.bearingLabel}>Direction to Makkah</Text>
        </View>

        <View style={styles.mosqueSection}>
          <Text style={styles.mosqueTitle}>Nearby Mosques</Text>
          {MOSQUES.map((m) => (
            <View key={m.name} style={styles.mosqueCard}>
              <View style={styles.mosqueIcon}>
                <Text style={{ fontSize: 22 }}>🕌</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.mosqueName}>{m.name}</Text>
                <Text style={styles.mosqueInfo}>{m.dist} · {m.time}</Text>
              </View>
              <TouchableOpacity style={styles.directionsBtn}>
                <Text style={styles.directionsBtnText}>Directions</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', ...shadows.card },
  title: { fontFamily: fonts.fredokaBold, fontSize: 22, color: colors.textDark },
  compassSection: { alignItems: 'center', paddingVertical: 28, gap: 10 },
  compassOuter: { width: 200, height: 200, borderRadius: 100, backgroundColor: '#EAF6F1', alignItems: 'center', justifyContent: 'center', ...shadows.card },
  compassRing: { width: 160, height: 160, borderRadius: 80, borderWidth: 3, borderColor: colors.primary + '44', alignItems: 'center', justifyContent: 'center' },
  compassDir: { position: 'absolute', fontFamily: fonts.fredokaBold, fontSize: 15, color: colors.textDark },
  needle: { position: 'absolute', alignItems: 'center', height: 100, width: 6, top: 30 },
  needleTop: { flex: 1, width: 6, backgroundColor: colors.primary, borderRadius: 3, borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  needleBottom: { flex: 1, width: 6, backgroundColor: '#E07070', borderRadius: 3 },
  compassCenter: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadows.card },
  bearing: { fontFamily: fonts.fredokaBold, fontSize: 28, color: colors.textDark },
  bearingLabel: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textMuted },
  mosqueSection: { flex: 1, padding: 20, gap: 12 },
  mosqueTitle: { fontFamily: fonts.fredokaBold, fontSize: 18, color: colors.textDark, marginBottom: 4 },
  mosqueCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 18, padding: 14, ...shadows.card },
  mosqueIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#EAF6F1', alignItems: 'center', justifyContent: 'center' },
  mosqueName: { fontFamily: fonts.fredokaSemiBold, fontSize: 15, color: colors.textDark },
  mosqueInfo: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textMuted, marginTop: 2 },
  directionsBtn: { backgroundColor: colors.primary + '18', borderRadius: 10, paddingVertical: 6, paddingHorizontal: 12 },
  directionsBtnText: { fontFamily: fonts.nunitoExtraBold, fontSize: 12, color: colors.primary },
});
