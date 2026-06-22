import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';

export default function RateModal() {
  const { rateOpen, setRateOpen } = useStore();
  const [selected, setSelected] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (!rateOpen) return null;

  const handleSubmit = () => {
    if (selected === 0) return;
    setSubmitted(true);
    setTimeout(() => { setRateOpen(false); setSubmitted(false); setSelected(0); }, 2000);
  };

  return (
    <Modal animationType="fade" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {submitted ? (
            <>
              <Text style={{ fontSize: 48 }}>🌟</Text>
              <Text style={styles.thankTitle}>JazakAllah khayran!</Text>
              <Text style={styles.thankSub}>Your feedback helps us serve the ummah better.</Text>
            </>
          ) : (
            <>
              <Text style={{ fontSize: 40 }}>🕌</Text>
              <Text style={styles.title}>Enjoying Khushu?</Text>
              <Text style={styles.sub}>Rate us on the App Store to help others discover it</Text>
              <View style={styles.stars}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <TouchableOpacity key={n} onPress={() => setSelected(n)}>
                    <Text style={[styles.star, n <= selected && styles.starFilled]}>{n <= selected ? '★' : '☆'}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity
                style={[styles.rateBtn, !selected && { opacity: 0.4 }]}
                onPress={handleSubmit}
                disabled={!selected}
              >
                <Text style={styles.rateBtnText}>Submit rating</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setRateOpen(false)}>
                <Text style={styles.skipText}>Maybe later</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 28 },
  sheet: { width: '100%', backgroundColor: '#EAF6F1', borderRadius: 28, padding: 28, alignItems: 'center', gap: 12, ...shadows.card },
  title: { fontFamily: fonts.fredokaBold, fontSize: 26, color: colors.textDark },
  sub: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 22, color: colors.textLight, textAlign: 'center' },
  stars: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  star: { fontSize: 40, color: '#CCC' },
  starFilled: { color: '#F2C75B' },
  rateBtn: { width: '100%', backgroundColor: colors.primary, borderRadius: radii.lg, paddingVertical: 15, alignItems: 'center', ...shadows.button },
  rateBtnText: { fontFamily: fonts.fredokaBold, fontSize: 16, color: '#fff' },
  skipText: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textMuted, paddingVertical: 8 },
  thankTitle: { fontFamily: fonts.fredokaBold, fontSize: 28, color: colors.textDark },
  thankSub: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 22, color: colors.textLight, textAlign: 'center' },
});
