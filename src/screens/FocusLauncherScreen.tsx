import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii } from '../theme';
import { useStore } from '../store/useStore';
import { LAUNCHER_TOOLS, THEMES, ADHKAR, SUNNAH, SALAH_STEPS, HADITH_LIST, LIBRARY, LAUNCHER_DUAS } from '../data/constants';
import { QURAN } from '../data/quran';

export default function FocusLauncherScreen() {
  const {
    launcherTheme, lThemeOpen, lTool, lSurah, prayers,
    setLauncher, setLauncherTheme, setLThemeOpen, setLTool, setLSurah,
    tasbihIdx, tasbihCount, setTasbih, sunnahDone, toggleSunnah,
    setAiOpen, setReportOpen, setQibla,
  } = useStore();

  const theme = THEMES.find((t) => t.id === launcherTheme) || THEMES[0];

  const handleTool = (key: string) => {
    if (key === 'ai') { setAiOpen(true); return; }
    if (key === 'report') { setReportOpen(true); return; }
    if (key === 'qibla') { setQibla(true); return; }
    setLTool(key);
  };

  const tasbih = ADHKAR[tasbihIdx] || ADHKAR[0];
  const handleTasbihTap = () => {
    if (tasbihCount + 1 >= tasbih.target) setTasbih((tasbihIdx + 1) % ADHKAR.length, 0);
    else setTasbih(tasbihIdx, tasbihCount + 1);
  };

  const ToolTitle = ({ title }: { title: string }) => (
    <View style={styles.toolHeader}>
      <TouchableOpacity style={styles.backBtn} onPress={() => setLTool(null)}>
        <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 20 }}>‹</Text>
      </TouchableOpacity>
      <Text style={styles.toolTitle}>{title}</Text>
    </View>
  );

  const renderTool = () => {
    if (lSurah !== null) {
      const s = QURAN[lSurah];
      return (
        <View style={{ flex: 1 }}>
          <View style={styles.toolHeader}>
            <TouchableOpacity style={styles.backBtn} onPress={() => setLSurah(null)}><Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 20 }}>‹</Text></TouchableOpacity>
            <Text style={styles.toolTitle}>{s.name}</Text>
          </View>
          <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
            {s.verses.map((v) => (
              <View key={v.n} style={styles.verseCard}>
                <Text style={styles.verseAr}>{v.ar}</Text>
                <Text style={styles.verseEn}>{v.en}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      );
    }

    if (lTool === 'tasbih') return (
      <View style={{ flex: 1, alignItems: 'center' }}>
        <ToolTitle title="Tasbih" />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          <Text style={styles.tasbihAr}>{tasbih.ar}</Text>
          <Text style={styles.tasbihName}>{tasbih.name}</Text>
          <TouchableOpacity style={styles.tasbihBtn} onPress={handleTasbihTap}>
            <Text style={styles.tasbihCount}>{tasbihCount}</Text>
            <Text style={styles.tasbihTarget}>/ {tasbih.target}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setTasbih(0, 0)}>
            <Text style={{ color: 'rgba(255,255,255,0.5)', fontFamily: fonts.nunitoBold, fontSize: 13 }}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>
    );

    if (lTool === 'howto') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="How to pray" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
          {SALAH_STEPS.map((s) => (
            <View key={s.n} style={styles.howtoCard}>
              <View style={styles.howtoNum}><Text style={styles.howtoNumText}>{s.n}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.howtoTitle}>{s.title}</Text>
                <Text style={styles.howtoText}>{s.text}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    );

    if (lTool === 'sunnah') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="Daily Sunnah" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 10 }}>
          {SUNNAH.map((txt, i) => (
            <TouchableOpacity key={i} style={[styles.sunnahRow, sunnahDone[i] && styles.sunnahRowDone]} onPress={() => toggleSunnah(i)}>
              <View style={[styles.sunnahCheck, sunnahDone[i] && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
                {sunnahDone[i] && <Text style={{ color: '#fff', fontSize: 14 }}>✓</Text>}
              </View>
              <Text style={[styles.sunnahText, sunnahDone[i] && { color: colors.primaryDark }]}>{txt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );

    if (lTool === 'dua') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="Du'a" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
          {LAUNCHER_DUAS.map((d) => (
            <View key={d.label} style={styles.duaCard}>
              <Text style={styles.duaLabel}>{d.label}</Text>
              <Text style={styles.duaAr}>{d.ar}</Text>
              <Text style={styles.duaTr}>{d.tr}</Text>
              <Text style={styles.duaEn}>{d.en}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    );

    if (lTool === 'hadith') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="Hadith" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
          {HADITH_LIST.map((h, i) => (
            <View key={i} style={styles.hadithCard}>
              <Text style={styles.hadithText}>"{h.text}"</Text>
              <Text style={styles.hadithSrc}>{h.src}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    );

    if (lTool === 'library') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="Library" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
          {LIBRARY.map((b) => (
            <View key={b.title} style={styles.bookCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bookTitle}>{b.title}</Text>
                <Text style={styles.bookBy}>{b.by}</Text>
              </View>
              <View style={styles.bookTag}><Text style={styles.bookTagText}>{b.tag}</Text></View>
            </View>
          ))}
        </ScrollView>
      </View>
    );

    if (lTool === 'quran') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="Qur'an" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 10 }}>
          {QURAN.map((q, i) => (
            <TouchableOpacity key={q.num} style={styles.surahRow} onPress={() => setLSurah(i)}>
              <View style={styles.surahNum}><Text style={styles.surahNumText}>{q.num}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.surahName}>{q.name}</Text>
                <Text style={styles.surahMeta}>{q.place} · {q.ayahs} ayahs</Text>
              </View>
              <Text style={styles.surahAr}>{q.ar}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );

    if (lTool === 'dhikr') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="Adhkar" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
          {ADHKAR.map((a) => (
            <TouchableOpacity key={a.name} style={styles.duaCard} onPress={() => setLTool('tasbih')}>
              <Text style={styles.duaLabel}>TAP TO COUNT</Text>
              <Text style={styles.duaAr}>{a.ar}</Text>
              <Text style={styles.duaTr}>{a.name}</Text>
              <Text style={styles.duaEn}>× {a.target}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );

    if (lTool === 'times') return (
      <View style={{ flex: 1 }}>
        <ToolTitle title="Prayer times" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 10 }}>
          {prayers.map((p) => (
            <View key={p.name} style={styles.timeRow}>
              <Text style={styles.timeName}>{p.name}</Text>
              <Text style={styles.timeVal}>{p.time}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    );

    // Home grid
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.launcherHeader}>
          <View>
            <Text style={styles.launcherTitle}>Focus Launcher</Text>
            <Text style={styles.launcherSub}>Tap a tool to begin</Text>
          </View>
          <TouchableOpacity onPress={() => setLThemeOpen(true)}>
            <Text style={{ fontSize: 22 }}>🎨</Text>
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          {LAUNCHER_TOOLS.map((t) => (
            <TouchableOpacity key={t.key} style={[styles.toolTile, { backgroundColor: t.bg }]} onPress={() => handleTool(t.key)}>
              <Text style={{ fontSize: 26 }}>{t.icon}</Text>
              <Text style={styles.toolLabel}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <LinearGradient colors={theme.colors as [string, string, ...string[]]} style={styles.root}>
        <SafeAreaView style={{ flex: 1 }}>
          <TouchableOpacity style={styles.exitBtn} onPress={() => setLauncher(false)}>
            <Text style={{ color: 'rgba(255,255,255,0.5)', fontFamily: fonts.nunitoBold, fontSize: 13 }}>✕ Exit Launcher</Text>
          </TouchableOpacity>
          {renderTool()}
        </SafeAreaView>

        {lThemeOpen && (
          <View style={styles.themeOverlay}>
            <Text style={styles.themeTitle}>Choose theme</Text>
            {THEMES.map((t) => (
              <TouchableOpacity key={t.id} style={[styles.themeRow, launcherTheme === t.id && { borderColor: t.dot }]} onPress={() => setLauncherTheme(t.id)}>
                <View style={[styles.themeDot, { backgroundColor: t.dot }]} />
                <Text style={styles.themeName}>{t.name}</Text>
                {launcherTheme === t.id && <Text style={{ color: t.dot }}>✓</Text>}
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => setLThemeOpen(false)}>
              <Text style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: 8 }}>Close</Text>
            </TouchableOpacity>
          </View>
        )}
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  exitBtn: { alignSelf: 'flex-end', padding: 16 },
  launcherHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 16 },
  launcherTitle: { fontFamily: fonts.fredokaBold, fontSize: 26, color: '#fff' },
  launcherSub: { fontFamily: fonts.nunitoBold, fontSize: 13, color: 'rgba(255,255,255,0.6)' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, padding: 20, paddingTop: 0 },
  toolTile: { width: '30%', aspectRatio: 1, borderRadius: 18, alignItems: 'center', justifyContent: 'center', gap: 6 },
  toolLabel: { fontFamily: fonts.nunitoBold, fontSize: 11, color: 'rgba(255,255,255,0.9)', textAlign: 'center' },
  toolHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, marginBottom: 8 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  toolTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 20, color: '#fff', flex: 1 },
  // tasbih
  tasbihAr: { fontFamily: fonts.fredokaBold, fontSize: 40, color: '#fff', textAlign: 'center' },
  tasbihName: { fontFamily: fonts.nunitoBold, fontSize: 18, color: 'rgba(255,255,255,0.8)' },
  tasbihBtn: { width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  tasbihCount: { fontFamily: fonts.fredokaBold, fontSize: 52, color: '#fff' },
  tasbihTarget: { fontFamily: fonts.nunitoBold, fontSize: 14, color: 'rgba(255,255,255,0.6)' },
  // howto
  howtoCard: { flexDirection: 'row', gap: 14, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 14 },
  howtoNum: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  howtoNumText: { fontFamily: fonts.fredokaBold, fontSize: 14, color: '#fff' },
  howtoTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 15, color: '#fff' },
  howtoText: { fontFamily: fonts.nunito, fontSize: 13, lineHeight: 20, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  // sunnah
  sunnahRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: 14 },
  sunnahRowDone: { backgroundColor: 'rgba(31,178,157,0.2)' },
  sunnahCheck: { width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  sunnahText: { flex: 1, fontFamily: fonts.nunitoSemiBold, fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  // dua
  duaCard: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: 18, gap: 8 },
  duaLabel: { fontFamily: fonts.nunitoExtraBold, fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1 },
  duaAr: { fontFamily: fonts.fredokaSemiBold, fontSize: 26, color: '#fff', textAlign: 'right', lineHeight: 40 },
  duaTr: { fontFamily: fonts.fredokaMedium, fontSize: 15, color: 'rgba(255,255,255,0.8)', fontStyle: 'italic' },
  duaEn: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, color: 'rgba(255,255,255,0.7)' },
  // hadith
  hadithCard: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: 18, gap: 10 },
  hadithText: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 24, color: '#fff', fontStyle: 'italic' },
  hadithSrc: { fontFamily: fonts.nunitoBold, fontSize: 12, color: 'rgba(255,255,255,0.5)' },
  // library
  bookCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 14 },
  bookTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 15, color: '#fff' },
  bookBy: { fontFamily: fonts.nunitoBold, fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  bookTag: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, paddingVertical: 4, paddingHorizontal: 10 },
  bookTagText: { fontFamily: fonts.nunitoBold, fontSize: 11, color: 'rgba(255,255,255,0.8)' },
  // quran
  surahRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 12 },
  surahNum: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  surahNumText: { fontFamily: fonts.fredokaBold, fontSize: 13, color: '#fff' },
  surahName: { fontFamily: fonts.fredokaSemiBold, fontSize: 15, color: '#fff' },
  surahMeta: { fontFamily: fonts.nunitoBold, fontSize: 11, color: 'rgba(255,255,255,0.6)' },
  surahAr: { fontFamily: fonts.fredokaSemiBold, fontSize: 18, color: 'rgba(255,255,255,0.8)' },
  // verse
  verseCard: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 16, gap: 10 },
  verseAr: { fontFamily: fonts.fredokaSemiBold, fontSize: 24, lineHeight: 44, color: '#fff', textAlign: 'right' },
  verseEn: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, lineHeight: 22, color: 'rgba(255,255,255,0.8)' },
  // times
  timeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 14, padding: 14 },
  timeName: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: '#fff' },
  timeVal: { fontFamily: fonts.nunitoBold, fontSize: 15, color: 'rgba(255,255,255,0.8)' },
  // theme picker
  themeOverlay: { position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 28, gap: 12 },
  themeTitle: { fontFamily: fonts.fredokaBold, fontSize: 22, color: '#fff', marginBottom: 8 },
  themeRow: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 14, borderWidth: 2, borderColor: 'transparent' },
  themeDot: { width: 16, height: 16, borderRadius: 8 },
  themeName: { flex: 1, fontFamily: fonts.nunitoSemiBold, fontSize: 15, color: '#fff' },
});
