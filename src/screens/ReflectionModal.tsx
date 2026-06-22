import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, PanResponder, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';
import { REFLECT } from '../data/constants';

const { width: SCREEN_W } = Dimensions.get('window');

export default function ReflectionModal() {
  const { reflect, setReflect } = useStore();
  const dragX = useRef(new Animated.Value(0)).current;

  const card = REFLECT[reflect.index % REFLECT.length];
  const isDone = reflect.index >= REFLECT.length;

  const advance = (dir: number) => {
    Animated.timing(dragX, { toValue: dir * SCREEN_W, duration: 250, useNativeDriver: true }).start(() => {
      dragX.setValue(0);
      setReflect({ index: reflect.index + 1 });
    });
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, gs) => dragX.setValue(gs.dx),
    onPanResponderRelease: (_, gs) => {
      if (Math.abs(gs.dx) > 80) advance(gs.dx > 0 ? 1 : -1);
      else Animated.spring(dragX, { toValue: 0, useNativeDriver: true }).start();
    },
  });

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <LinearGradient colors={[colors.bg, '#C7E6DC']} style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setReflect({ open: false })} style={styles.closeBtn}>
            <Text style={{ fontSize: 20, color: colors.textDark }}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Daily reflection</Text>
          <Text style={styles.progress}>{Math.min(reflect.index + 1, REFLECT.length)} / {REFLECT.length}</Text>
        </View>

        {isDone ? (
          <View style={styles.center}>
            <Text style={{ fontSize: 50 }}>🌟</Text>
            <Text style={styles.doneTitle}>Alhamdulillah!</Text>
            <Text style={styles.doneSub}>You've completed today's dua & dhikr.</Text>
            <TouchableOpacity style={styles.restartBtn} onPress={() => setReflect({ index: 0 })}>
              <Text style={styles.restartText}>Start again</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setReflect({ open: false })}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
            <Animated.View
              {...panResponder.panHandlers}
              style={[styles.card, { transform: [{ translateX: dragX }] }]}
            >
              <LinearGradient colors={[card.tint, card.tint2]} style={styles.cardGrad}>
                <Text style={styles.cardLabel}>{card.label}</Text>
                {card.arabic ? (
                  <Text style={styles.arabic}>{card.arabic}</Text>
                ) : null}
                {card.translit ? (
                  <Text style={styles.translit}>{card.translit}</Text>
                ) : null}
                <Text style={styles.translation}>{card.translation}</Text>
                {'source' in card && card.source ? (
                  <Text style={styles.source}>{card.source}</Text>
                ) : null}
                {'target' in card && card.target ? (
                  <View style={styles.counter}>
                    <TouchableOpacity
                      style={styles.counterBtn}
                      onPress={() => setReflect({ counts: { ...reflect.counts, [reflect.index]: (reflect.counts[reflect.index] || 0) + 1 } })}
                    >
                      <Text style={styles.counterNum}>{reflect.counts[reflect.index] || 0} / {card.target}</Text>
                      <Text style={styles.counterTap}>Tap to count</Text>
                    </TouchableOpacity>
                  </View>
                ) : null}
              </LinearGradient>
            </Animated.View>

            <Text style={styles.swipeHint}>← swipe to advance →</Text>

            <TouchableOpacity style={styles.nextBtn} onPress={() => advance(-1)}>
              <Text style={styles.nextBtnText}>Next →</Text>
            </TouchableOpacity>
          </View>
        )}
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, paddingTop: 56 },
  closeBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadows.card },
  headerTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 18, color: colors.textDark },
  progress: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textLight },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 28 },
  doneTitle: { fontFamily: fonts.fredokaBold, fontSize: 32, color: colors.textDark },
  doneSub: { fontFamily: fonts.nunitoSemiBold, fontSize: 16, color: colors.textLight, textAlign: 'center' },
  restartBtn: { backgroundColor: colors.primary, borderRadius: radii.lg, paddingVertical: 14, paddingHorizontal: 32, ...shadows.button },
  restartText: { fontFamily: fonts.fredokaBold, fontSize: 16, color: '#fff' },
  closeText: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textMuted, padding: 8 },
  card: { width: SCREEN_W - 40, borderRadius: 28, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 16 }, shadowOpacity: 0.25, shadowRadius: 32, elevation: 12 },
  cardGrad: { padding: 28, gap: 14, minHeight: 320 },
  cardLabel: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: 'rgba(255,255,255,0.8)', letterSpacing: 1 },
  arabic: { fontFamily: fonts.fredokaSemiBold, fontSize: 34, lineHeight: 52, color: '#fff', textAlign: 'right' },
  translit: { fontFamily: fonts.fredokaMedium, fontSize: 18, color: 'rgba(255,255,255,0.9)', fontStyle: 'italic' },
  translation: { fontFamily: fonts.nunitoSemiBold, fontSize: 16, lineHeight: 24, color: '#fff' },
  source: { fontFamily: fonts.nunitoBold, fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  counter: { marginTop: 8 },
  counterBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: radii.md, padding: 14, alignItems: 'center' },
  counterNum: { fontFamily: fonts.fredokaBold, fontSize: 28, color: '#fff' },
  counterTap: { fontFamily: fonts.nunitoBold, fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  swipeHint: { fontFamily: fonts.nunitoBold, fontSize: 13, color: colors.textMuted, marginTop: 16 },
  nextBtn: { marginTop: 20, backgroundColor: colors.primary, borderRadius: radii.lg, paddingVertical: 14, paddingHorizontal: 40, ...shadows.button },
  nextBtnText: { fontFamily: fonts.fredokaBold, fontSize: 16, color: '#fff' },
});
