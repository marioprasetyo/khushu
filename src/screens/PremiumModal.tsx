import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';

const PERKS = [
  { icon: '🧘', title: 'Deep Khushu sessions', desc: 'Longer guided focus with ambient stillness' },
  { icon: '📿', title: 'Tasbih & adhkar', desc: 'Digital counter with morning & evening cycles' },
  { icon: '📖', title: "Qur'an with tajwid", desc: 'Colour-coded recitation rules' },
  { icon: '📚', title: 'Full library', desc: "Hadith, sunnah, du'a & book collection" },
  { icon: '🤲', title: 'How to pray', desc: 'Step-by-step salah guide for every prayer' },
];

export default function PremiumModal() {
  const { setPremiumOpen, setPremium, setLauncher } = useStore();

  const handleEnter = () => {
    setPremium(true);
    setPremiumOpen(false);
    setLauncher(true);
  };

  return (
    <Modal animationType="slide" presentationStyle="fullScreen">
      <LinearGradient colors={['#15463E', '#0B2E29', '#07211D']} style={styles.root}>
        <SafeAreaView style={{ flex: 1 }}>
          <TouchableOpacity style={styles.closeBtn} onPress={() => setPremiumOpen(false)}>
            <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 22 }}>✕</Text>
          </TouchableOpacity>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <Text style={styles.badge}>KHUSHU+</Text>
            <Text style={styles.title}>Your focus, deepened.</Text>
            <Text style={styles.sub}>Everything you need to pray with presence — every day.</Text>

            <View style={styles.perks}>
              {PERKS.map((p) => (
                <View key={p.title} style={styles.perk}>
                  <Text style={{ fontSize: 28 }}>{p.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.perkTitle}>{p.title}</Text>
                    <Text style={styles.perkDesc}>{p.desc}</Text>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.priceCard}>
              <Text style={styles.price}>$4.99</Text>
              <Text style={styles.priceSub}>/ month · cancel anytime</Text>
              <Text style={styles.trial}>7-day free trial</Text>
            </View>

            <TouchableOpacity style={styles.ctaBtn} onPress={handleEnter}>
              <Text style={styles.ctaBtnText}>Try Khushu+ free for 7 days ✨</Text>
            </TouchableOpacity>

            <Text style={styles.legal}>
              Billed through your App Store account. Subscription continues after trial unless cancelled.
            </Text>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  closeBtn: { alignSelf: 'flex-end', padding: 20 },
  content: { paddingHorizontal: 28, paddingBottom: 40, alignItems: 'center' },
  badge: { fontFamily: fonts.nunitoExtraBold, fontSize: 12, color: '#F2C75B', letterSpacing: 2, marginBottom: 12 },
  title: { fontFamily: fonts.fredokaBold, fontSize: 34, color: '#fff', textAlign: 'center' },
  sub: { fontFamily: fonts.nunitoSemiBold, fontSize: 16, color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginTop: 8, marginBottom: 28, lineHeight: 24 },
  perks: { width: '100%', gap: 16, marginBottom: 28 },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: 16 },
  perkTitle: { fontFamily: fonts.fredokaSemiBold, fontSize: 16, color: '#fff' },
  perkDesc: { fontFamily: fonts.nunitoBold, fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
  priceCard: { backgroundColor: 'rgba(242,199,91,0.15)', borderRadius: 20, padding: 20, width: '100%', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(242,199,91,0.3)' },
  price: { fontFamily: fonts.fredokaBold, fontSize: 40, color: '#F2C75B' },
  priceSub: { fontFamily: fonts.nunitoBold, fontSize: 14, color: 'rgba(255,255,255,0.65)' },
  trial: { fontFamily: fonts.nunitoExtraBold, fontSize: 13, color: '#7DD3C4', marginTop: 4 },
  ctaBtn: { width: '100%', backgroundColor: '#F2C75B', borderRadius: radii.lg, paddingVertical: 17, alignItems: 'center', shadowColor: '#F2B84B', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.5, shadowRadius: 24, elevation: 8 },
  ctaBtnText: { fontFamily: fonts.fredokaBold, fontSize: 18, color: '#15463E' },
  legal: { fontFamily: fonts.nunito, fontSize: 11, color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: 16, lineHeight: 16 },
});
