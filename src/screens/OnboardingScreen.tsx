import React, { useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, TextInput, StyleSheet,
  SafeAreaView, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import NoorMascot from '../components/NoorMascot';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore, getObInputType, interp, selectNextPrayer } from '../store/useStore';
import { OB_STEPS, DEFAULT_PRAYERS } from '../data/constants';

export default function OnboardingScreen() {
  const {
    ob, obDraft, chat, typing, locating, manualLoc,
    setOb, setObDraft, pushChat, setTyping, setLocating, setManualLoc, setView, setPrayerDue, setReminder,
  } = useStore();
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [chat, typing]);

  const inType = getObInputType(ob, typing);
  const step = OB_STEPS[ob.step];

  const pushMascot = (stepIndex: number) => {
    const s = OB_STEPS[stepIndex];
    if (!s) { setTyping(false); return; }
    pushChat(s.mascot.map((t) => ({ from: 'mascot' as const, text: interp(t, ob.name) })));
    setTyping(false);
  };

  const advance = (value?: string, displayText?: string) => {
    const cur = OB_STEPS[ob.step];
    const updates: Partial<typeof ob> = {};
    let userText: string | null = null;

    if (cur.key === 'name') { updates.name = value || ''; userText = value || ''; }
    else if (cur.key === 'country') { updates.country = value || ''; userText = displayText || value || ''; }
    else if (cur.key === 'madhab') { updates.madhab = value || ''; userText = value || ''; }
    else if (cur.key === 'habit') { updates.habit = value || ''; userText = value || ''; }
    else if (cur.key === 'distractions') { userText = ob.distractions.length ? ob.distractions.join(', ') : 'Not sure yet'; }

    if (cur.key === 'done') { setView('app'); setTimeout(() => { setReminder({ phase: 'alert' }); setPrayerDue(true); }, 4000); return; }

    if (userText) pushChat([{ from: 'user', text: userText }]);
    const next = ob.step + 1;
    setOb({ ...updates, step: next });
    setObDraft('');
    setTyping(true);
    setTimeout(() => pushMascot(next), 550);
  };

  const handleLocationAllow = () => {
    setLocating(true);
    setTimeout(() => {
      setLocating(false);
      setManualLoc(false);
      advance('Malaysia', '📍 Kuala Lumpur, Malaysia');
    }, 1400);
  };

  const dots = OB_STEPS.map((_, i) => i <= ob.step);

  return (
    <LinearGradient colors={['#EAF7F1', '#D7EEE6']} style={styles.bg}>
      <SafeAreaView style={styles.safe}>
        {/* Mascot + dots */}
        <View style={styles.mascotRow}>
          <NoorMascot size={98} />
          <View style={styles.dots}>
            {dots.map((on, i) => (
              <View key={i} style={[styles.dot, on ? styles.dotOn : styles.dotOff]} />
            ))}
          </View>
        </View>

        {/* Chat */}
        <KeyboardAvoidingView style={styles.flex1} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            ref={scrollRef}
            style={styles.chat}
            contentContainerStyle={styles.chatContent}
            showsVerticalScrollIndicator={false}
          >
            {chat.map((m, i) =>
              m.from === 'mascot' ? (
                <View key={i} style={styles.mascotBubble}>
                  <Text style={styles.mascotText}>{m.text}</Text>
                </View>
              ) : (
                <View key={i} style={styles.userBubble}>
                  <Text style={styles.userText}>{m.text}</Text>
                </View>
              )
            )}
            {typing && (
              <View style={styles.typingBubble}>
                <ActivityIndicator size="small" color={colors.textMuted} />
              </View>
            )}
          </ScrollView>

          {/* Input area */}
          <View style={styles.inputArea}>
            {inType === 'button' && (
              <TouchableOpacity style={styles.mainBtn} onPress={() => advance()} activeOpacity={0.85}>
                <Text style={styles.mainBtnText}>{step?.input && 'label' in step.input ? step.input.label : ''}</Text>
              </TouchableOpacity>
            )}

            {(inType === 'text' || (inType === 'location' && manualLoc)) && (
              <View style={styles.textRow}>
                <TextInput
                  style={styles.input}
                  value={obDraft}
                  onChangeText={setObDraft}
                  placeholder={step?.input && 'placeholder' in step.input ? step.input.placeholder : 'Your city or country'}
                  placeholderTextColor={colors.textMuted}
                  returnKeyType="send"
                  onSubmitEditing={() => { if (obDraft.trim()) advance(obDraft.trim()); }}
                  autoFocus
                />
                <TouchableOpacity
                  style={styles.sendBtn}
                  onPress={() => { if (obDraft.trim()) advance(obDraft.trim()); }}
                  activeOpacity={0.85}
                >
                  <Text style={styles.sendIcon}>→</Text>
                </TouchableOpacity>
              </View>
            )}

            {inType === 'location' && !manualLoc && (
              <View style={{ gap: 9 }}>
                {locating ? (
                  <View style={styles.locatingRow}>
                    <ActivityIndicator size="small" color={colors.primary} />
                    <Text style={styles.locatingText}>Finding your location…</Text>
                  </View>
                ) : (
                  <>
                    <TouchableOpacity style={styles.mainBtn} onPress={handleLocationAllow} activeOpacity={0.85}>
                      <Text style={styles.mainBtnText}>📍 Allow location access</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setManualLoc(true)}>
                      <Text style={styles.skipText}>Enter location manually</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            )}

            {inType === 'choices' && (
              <View style={{ gap: 9 }}>
                {step?.input && 'options' in step.input && step.input.options?.map((opt) => (
                  <TouchableOpacity key={opt} style={styles.choiceBtn} onPress={() => advance(opt)} activeOpacity={0.8}>
                    <Text style={styles.choiceText}>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {inType === 'multi' && (
              <View>
                <View style={styles.multiWrap}>
                  {step?.input && 'options' in step.input && step.input.options?.map((opt) => {
                    const sel = ob.distractions.includes(opt);
                    return (
                      <TouchableOpacity
                        key={opt}
                        style={[styles.multiChip, sel && styles.multiChipSel]}
                        onPress={() => {
                          const set = new Set(ob.distractions);
                          if (set.has(opt)) set.delete(opt); else set.add(opt);
                          setOb({ distractions: [...set] });
                        }}
                        activeOpacity={0.8}
                      >
                        <Text style={[styles.multiChipText, sel && styles.multiChipTextSel]}>{opt}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                <TouchableOpacity style={[styles.mainBtn, { marginTop: 13 }]} onPress={() => advance()} activeOpacity={0.85}>
                  <Text style={styles.mainBtnText}>Continue</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },
  flex1: { flex: 1 },
  mascotRow: { alignItems: 'center', paddingTop: 4, paddingBottom: 6 },
  dots: { flexDirection: 'row', gap: 6, marginTop: 8 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  dotOn: { backgroundColor: colors.accent },
  dotOff: { backgroundColor: '#C4DED5' },
  chat: { flex: 1 },
  chatContent: { padding: 14, gap: 11, paddingBottom: 8 },
  mascotBubble: {
    alignSelf: 'flex-start',
    maxWidth: '82%',
    backgroundColor: '#fff',
    borderRadius: 20,
    borderBottomLeftRadius: 6,
    padding: 12,
    shadowColor: '#1F3D38',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3,
  },
  mascotText: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 22, color: '#244B45' },
  userBubble: {
    alignSelf: 'flex-end',
    maxWidth: '80%',
    backgroundColor: colors.primary,
    borderRadius: 20,
    borderBottomRightRadius: 6,
    padding: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 4,
  },
  userText: { fontFamily: fonts.nunitoBold, fontSize: 15, color: '#fff' },
  typingBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 20,
    borderBottomLeftRadius: 6,
    padding: 14,
    shadowColor: '#1F3D38',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3,
  },
  inputArea: {
    padding: 12,
    paddingBottom: 26,
    backgroundColor: 'transparent',
  },
  mainBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    paddingVertical: 17,
    alignItems: 'center',
    ...shadows.button,
  },
  mainBtnText: { fontFamily: fonts.fredokaSemiBold, fontSize: 17, color: '#fff' },
  textRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#CFE6DE',
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    paddingVertical: 15,
    paddingHorizontal: 16,
    fontFamily: fonts.nunitoSemiBold,
    fontSize: 16,
    color: '#244B45',
  },
  sendBtn: {
    width: 54,
    height: 54,
    borderRadius: radii.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.button,
  },
  sendIcon: { color: '#fff', fontSize: 22, fontWeight: '700' },
  locatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#CFE6DE',
    borderRadius: radii.lg,
    padding: 17,
  },
  locatingText: { fontFamily: fonts.nunitoBold, fontSize: 15, color: colors.primaryDark },
  skipText: {
    fontFamily: fonts.nunitoBold,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    padding: 8,
  },
  choiceBtn: {
    width: '100%',
    textAlign: 'left',
    borderWidth: 2,
    borderColor: '#D6EAE3',
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    padding: 14,
    paddingHorizontal: 18,
  },
  choiceText: { fontFamily: fonts.nunitoBold, fontSize: 15, color: '#244B45' },
  multiWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  multiChip: {
    borderWidth: 2,
    borderColor: '#D6EAE3',
    backgroundColor: '#fff',
    borderRadius: radii.md,
    paddingVertical: 11,
    paddingHorizontal: 15,
  },
  multiChipSel: { borderColor: colors.primary, backgroundColor: colors.primary },
  multiChipText: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textLight },
  multiChipTextSel: { color: '#fff' },
});
