import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Modal, TextInput,
  FlatList, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NoorMascot from '../components/NoorMascot';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';

const STARTERS = [
  "How do I improve my khushu in salah?",
  "What is the best way to make du'a?",
  "How can I be more consistent with my prayers?",
  "Tell me about the importance of Fajr.",
];

const QUICK_REPLIES: Record<string, string> = {
  khushu: "Khushu means heartfelt presence in prayer. Try: come to salah with wudu made mindfully, understand the meaning of what you recite, and lower your gaze. Remind yourself you are standing before Allah.",
  consistent: "Consistency comes from intention. Set prayer alarms, pray in congregation when you can, and reflect on what you would lose by missing a salah. Start with making Fajr non-negotiable.",
  fajr: "Fajr is described in the Qur'an as witnessed by the angels (17:78). The Prophet ﷺ said two rak'ahs of Fajr are better than the world and all it contains. Sleep early and set multiple alarms.",
  "du'a": "Du'a is worship itself. Raise your hands, begin with praise of Allah and salawat on the Prophet ﷺ, ask with certainty that He will answer, and close with salawat again. The best times are the last third of the night.",
};

export default function AIScreen() {
  const { aiOpen, setAiOpen, aiMessages, pushAiMessage, ob } = useStore();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList>(null);
  const userName = ob.name;

  const send = async (text: string) => {
    const userMsg = text.trim();
    if (!userMsg) return;
    setInput('');
    pushAiMessage({ role: 'user', content: userMsg });
    setLoading(true);

    setTimeout(() => {
      const key = Object.keys(QUICK_REPLIES).find((k) => userMsg.toLowerCase().includes(k));
      const replyText = key
        ? QUICK_REPLIES[key]
        : `JazakAllah khayran for your question${userName ? `, ${userName}` : ''}. That's a deep topic. The Prophet ﷺ taught us to seek knowledge and reflect often. Consider speaking to a knowledgeable scholar for detailed guidance. In sha Allah, I can help with practical steps too — just ask!`;

      pushAiMessage({ role: 'assistant', content: replyText });
      setLoading(false);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1200);
  };

  if (!aiOpen) return null;

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setAiOpen(false)}>
            <Text style={{ color: colors.textDark, fontSize: 20 }}>‹</Text>
          </TouchableOpacity>
          <View style={{ flex: 1, alignItems: 'center', gap: 2 }}>
            <Text style={styles.headerTitle}>Khushu AI</Text>
            <Text style={styles.headerSub}>Your Islamic companion</Text>
          </View>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <FlatList
            ref={listRef}
            data={aiMessages}
            keyExtractor={(_, i) => String(i)}
            contentContainerStyle={styles.list}
            ListHeaderComponent={
              aiMessages.length === 0 ? (
                <View style={styles.emptyState}>
                  <NoorMascot size={90} />
                  <Text style={styles.emptyTitle}>Assalamu alaykum{userName ? `, ${userName}` : ''}!</Text>
                  <Text style={styles.emptySub}>Ask me anything about salah, du'a, Islamic practice, or how to build khushu.</Text>
                  <View style={styles.starters}>
                    {STARTERS.map((s) => (
                      <TouchableOpacity key={s} style={styles.starterBtn} onPress={() => send(s)}>
                        <Text style={styles.starterText}>{s}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ) : null
            }
            renderItem={({ item }) => (
              <View style={[styles.bubble, item.role === 'user' ? styles.bubbleUser : styles.bubbleAI]}>
                {item.role === 'assistant' && (
                  <View style={styles.aiBubbleIcon}>
                    <Text style={{ fontSize: 14 }}>🌿</Text>
                  </View>
                )}
                <View style={[styles.bubbleInner, item.role === 'user' ? styles.bubbleInnerUser : styles.bubbleInnerAI]}>
                  <Text style={[styles.bubbleText, item.role === 'user' && { color: '#fff' }]}>{item.content}</Text>
                </View>
              </View>
            )}
            ListFooterComponent={
              loading ? (
                <View style={[styles.bubble, styles.bubbleAI]}>
                  <View style={styles.aiBubbleIcon}><Text style={{ fontSize: 14 }}>🌿</Text></View>
                  <View style={[styles.bubbleInner, styles.bubbleInnerAI]}>
                    <ActivityIndicator size="small" color={colors.primary} />
                  </View>
                </View>
              ) : null
            }
          />

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Ask Khushu AI…"
              placeholderTextColor={colors.textMuted}
              value={input}
              onChangeText={setInput}
              multiline
              returnKeyType="send"
              onSubmitEditing={() => send(input)}
            />
            <TouchableOpacity
              style={[styles.sendBtn, !input.trim() && { opacity: 0.4 }]}
              disabled={!input.trim() || loading}
              onPress={() => send(input)}
            >
              <Text style={{ color: '#fff', fontFamily: fonts.fredokaBold, fontSize: 18 }}>↑</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', ...shadows.card },
  headerTitle: { fontFamily: fonts.fredokaBold, fontSize: 18, color: colors.textDark },
  headerSub: { fontFamily: fonts.nunitoBold, fontSize: 12, color: colors.textMuted },
  list: { padding: 16, gap: 14, paddingBottom: 8 },
  emptyState: { alignItems: 'center', paddingTop: 20, gap: 10, paddingBottom: 20 },
  emptyTitle: { fontFamily: fonts.fredokaBold, fontSize: 24, color: colors.textDark, textAlign: 'center' },
  emptySub: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 22, color: colors.textLight, textAlign: 'center', paddingHorizontal: 8 },
  starters: { width: '100%', gap: 8, marginTop: 8 },
  starterBtn: { backgroundColor: colors.surface, borderRadius: radii.md, padding: 12, borderWidth: 1, borderColor: colors.border },
  starterText: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, color: colors.textMid },
  bubble: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  bubbleUser: { justifyContent: 'flex-end' },
  bubbleAI: { justifyContent: 'flex-start' },
  aiBubbleIcon: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#E8F5F2', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  bubbleInner: { maxWidth: '78%', borderRadius: 20, padding: 14 },
  bubbleInnerUser: { backgroundColor: colors.primary, borderBottomRightRadius: 4 },
  bubbleInnerAI: { backgroundColor: '#fff', borderBottomLeftRadius: 4, ...shadows.card },
  bubbleText: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 23, color: colors.textDark },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, padding: 12, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg },
  input: { flex: 1, backgroundColor: colors.surface, borderRadius: radii.lg, paddingHorizontal: 16, paddingVertical: 12, fontFamily: fonts.nunito, fontSize: 15, color: colors.textDark, maxHeight: 120, borderWidth: 1, borderColor: colors.border },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', ...shadows.button },
});
