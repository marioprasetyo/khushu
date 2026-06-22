import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, shadows } from '../theme';
import { useStore } from '../store/useStore';
import { INFO, FAQ } from '../data/constants';

export default function InfoScreen() {
  const { infoPage, setInfoPage } = useStore();

  if (!infoPage) return null;

  const isInfo = infoPage in INFO;
  const section = isInfo ? INFO[infoPage as keyof typeof INFO] : null;

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={styles.root}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setInfoPage(null)}>
            <Text style={{ color: colors.textDark, fontSize: 20 }}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{section?.title ?? 'FAQ'}</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {section ? (
            section.body.map((para, i) => (
              <Text key={i} style={styles.para}>{para}</Text>
            ))
          ) : (
            FAQ.map((item) => (
              <View key={item.q} style={styles.faqCard}>
                <Text style={styles.faqQ}>{item.q}</Text>
                <Text style={styles.faqA}>{item.a}</Text>
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', ...shadows.card },
  title: { fontFamily: fonts.fredokaBold, fontSize: 22, color: colors.textDark, flex: 1, textAlign: 'center' },
  scroll: { padding: 20, gap: 16, paddingBottom: 40 },
  para: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 26, color: colors.textLight },
  faqCard: { backgroundColor: '#fff', borderRadius: 18, padding: 18, gap: 8, ...shadows.card },
  faqQ: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: colors.textDark },
  faqA: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, lineHeight: 22, color: colors.textLight },
});
