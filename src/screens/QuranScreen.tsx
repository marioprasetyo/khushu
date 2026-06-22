import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';
import { QURAN } from '../data/quran';

export default function QuranScreen() {
  const { setSurah } = useStore();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SafeAreaView edges={['top']}>
        <Text style={styles.title}>Read Qur'an</Text>
        <Text style={styles.sub}>A few verses a day keeps the heart soft. 📖</Text>

        {/* Continue reading */}
        <TouchableOpacity style={styles.continueCard} onPress={() => setSurah(0)} activeOpacity={0.9}>
          <LinearGradient colors={[colors.primary, '#0E7264']} style={styles.continueGrad}>
            <View style={styles.continueIcon}>
              <Text style={{ color: '#fff', fontSize: 24 }}>▶</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.continueLabel}>CONTINUE READING</Text>
              <Text style={styles.continueName}>Al-Fatihah</Text>
              <Text style={styles.continueMeta}>The Opening · ayah 1 of 7</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Surahs</Text>
        <View style={{ gap: 10 }}>
          {QURAN.map((q, i) => (
            <TouchableOpacity key={q.num} style={styles.surahRow} onPress={() => setSurah(i)} activeOpacity={0.85}>
              <View style={styles.numBox}>
                <Text style={styles.numText}>{q.num}</Text>
              </View>
              <View style={{ flex: 1, alignItems: 'flex-start' }}>
                <Text style={styles.surahName}>{q.name}</Text>
                <Text style={styles.surahMeta}>{q.place} · {q.ayahs} ayahs</Text>
              </View>
              <Text style={styles.surahAr}>{q.ar}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 20 }} />
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: 18 },
  title: { fontFamily: fonts.fredokaSemiBold, fontSize: 26, color: colors.textDark, paddingTop: 8, paddingBottom: 4, paddingHorizontal: 2 },
  sub: { fontFamily: fonts.nunitoBold, fontSize: 13, color: colors.textLight, paddingHorizontal: 2, paddingBottom: 16 },
  continueCard: { borderRadius: 24, overflow: 'hidden', marginBottom: 22, shadowColor: '#0F7C6E', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.45, shadowRadius: 26, elevation: 8 },
  continueGrad: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18 },
  continueIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center' },
  continueLabel: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: '#BFEFE5', letterSpacing: 1 },
  continueName: { fontFamily: fonts.fredokaSemiBold, fontSize: 19, color: '#fff', marginTop: 2 },
  continueMeta: { fontFamily: fonts.nunitoBold, fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  sectionTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark, marginBottom: 10, marginHorizontal: 4 },
  surahRow: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: '#fff', borderRadius: 20, padding: 13, paddingHorizontal: 15, ...shadows.card },
  numBox: { width: 42, height: 42, transform: [{ rotate: '45deg' }], borderRadius: 12, backgroundColor: '#EAF6F1', alignItems: 'center', justifyContent: 'center' },
  numText: { transform: [{ rotate: '-45deg' }], fontFamily: fonts.fredokaBold, fontSize: 14, color: '#0E8576' },
  surahName: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  surahMeta: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight },
  surahAr: { fontFamily: fonts.fredokaSemiBold, fontSize: 22, color: colors.accent },
});
