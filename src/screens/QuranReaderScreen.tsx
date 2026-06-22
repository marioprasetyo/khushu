import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';
import { QURAN } from '../data/quran';

export default function QuranReaderScreen() {
  const { surah: surahIdx, setSurah, audio, setAudio } = useStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const surah = surahIdx !== null ? QURAN[surahIdx] : null;

  const clearAudio = () => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
  };

  const startAudio = () => {
    clearAudio();
    setAudio({ playing: true });
    intervalRef.current = setInterval(() => {
      const { audio: a, surah: si } = useStore.getState();
      const verses = si !== null ? QURAN[si].verses : [];
      const p = a.progress + 1.6;
      if (p >= 100) {
        if (a.verse + 1 >= verses.length) { clearAudio(); setAudio({ playing: false, verse: 0, progress: 0 }); return; }
        setAudio({ verse: a.verse + 1, progress: 0 });
      } else {
        setAudio({ progress: p });
      }
    }, 70);
  };

  const handleToggle = () => {
    if (audio.playing) { clearAudio(); setAudio({ playing: false }); }
    else startAudio();
  };

  useEffect(() => () => clearAudio(), []);

  if (!surah) return null;

  return (
    <View style={styles.root}>
      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => { clearAudio(); setSurah(null); }}>
          <Text style={{ fontSize: 20, color: colors.textDark }}>‹</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerName}>{surah.name}</Text>
          <Text style={styles.headerMeta}>{surah.en} · {surah.place} · {surah.ayahs} ayahs</Text>
        </View>
        <Text style={styles.headerAr}>{surah.ar}</Text>
      </SafeAreaView>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {surah.num !== 1 && surah.num !== 9 && (
          <Text style={styles.basmala}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
        )}
        {surah.verses.map((v) => {
          const active = audio.verse === v.n - 1;
          return (
            <View key={v.n} style={[styles.verseCard, active && styles.verseCardActive]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={[styles.numCircle, active && { backgroundColor: colors.primary }]}>
                  <Text style={[styles.numText, active && { color: '#fff' }]}>{v.n}</Text>
                </View>
                <View style={{ flex: 1 }} />
                <TouchableOpacity
                  style={[styles.playBtn, active && audio.playing ? { backgroundColor: colors.primary } : { backgroundColor: '#EAF6F1' }]}
                  onPress={() => { setAudio({ playing: false, verse: v.n - 1, progress: 0 }); setTimeout(startAudio, 50); }}
                >
                  <Text style={{ color: active && audio.playing ? '#fff' : colors.primary, fontSize: 14 }}>
                    {active && audio.playing ? '⏸' : '▶'}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.arabicText}>{v.ar}</Text>
              <Text style={styles.transText}>{v.en}</Text>
              {active && (
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${audio.progress}%` as any }]} />
                </View>
              )}
            </View>
          );
        })}
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Mini player */}
      <View style={styles.player}>
        <View style={styles.playerIcon}>
          <Text style={{ fontSize: 22 }}>🎧</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.playerTitle}>Mishary Rashid Alafasy</Text>
          <Text style={styles.playerVerse}>
            {surah.name} · {audio.verse + 1} of {surah.verses.length}
          </Text>
        </View>
        <TouchableOpacity style={styles.prevBtn} onPress={() => setAudio({ verse: Math.max(0, audio.verse - 1), progress: 0 })}>
          <Text style={{ fontSize: 18 }}>⏮</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.playMainBtn} onPress={handleToggle}>
          <Text style={{ color: '#fff', fontSize: 22 }}>{audio.playing ? '⏸' : '▶'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.prevBtn} onPress={() => setAudio({ verse: Math.min(surah.verses.length - 1, audio.verse + 1), progress: 0 })}>
          <Text style={{ fontSize: 18 }}>⏭</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${audio.progress}%` as any }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { backgroundColor: 'rgba(234,246,241,0.95)', flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingBottom: 12 },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadows.card },
  headerName: { fontFamily: fonts.fredokaSemiBold, fontSize: 19, color: colors.textDark },
  headerMeta: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textLight },
  headerAr: { fontFamily: fonts.fredokaSemiBold, fontSize: 24, color: colors.accent },
  scroll: { flex: 1 },
  content: { padding: 18, paddingBottom: 8 },
  basmala: { fontFamily: fonts.fredokaSemiBold, fontSize: 24, lineHeight: 48, color: '#0E5247', textAlign: 'center', paddingVertical: 14 },
  verseCard: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 11, ...shadows.card, borderWidth: 1, borderColor: 'transparent' },
  verseCardActive: { borderColor: colors.primary, backgroundColor: '#F2FBF8' },
  numCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#EAF6F1', alignItems: 'center', justifyContent: 'center' },
  numText: { fontFamily: fonts.fredokaBold, fontSize: 12, color: colors.primary },
  playBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  arabicText: { fontFamily: fonts.fredokaSemiBold, fontSize: 27, lineHeight: 54, color: colors.textDark, textAlign: 'right', marginTop: 10 },
  transText: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 22, color: '#3C6359', marginTop: 10 },
  progressBar: { height: 4, borderRadius: 4, backgroundColor: '#D7EDE5', marginTop: 12, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 4 },
  player: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 12, shadowColor: '#1F3D38', shadowOffset: { width: 0, height: -8 }, shadowOpacity: 0.1, shadowRadius: 24, elevation: 8 },
  playerIcon: { width: 42, height: 42, borderRadius: 13, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  playerTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 14, color: colors.textDark },
  playerVerse: { fontFamily: fonts.nunitoBold, fontSize: 11, color: colors.textLight },
  prevBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#EAF6F1', alignItems: 'center', justifyContent: 'center' },
  playMainBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', shadowColor: '#14968D', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.7, shadowRadius: 18, elevation: 6 },
  progressTrack: { height: 5, backgroundColor: '#EAF1EE', overflow: 'hidden' },
});
