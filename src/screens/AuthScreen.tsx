import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Rect, Path, Circle } from 'react-native-svg';
import NoorMascot from '../components/NoorMascot';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';
import { OB_STEPS } from '../data/constants';
import { interp } from '../store/useStore';

function AppleIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="#fff">
      <Path d="M16.4 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.5 2.2 2.6 2.1 1-.04 1.5-.7 2.7-.7s1.6.7 2.8.6c1.1-.02 1.9-1 2.6-2 .8-1.2 1.2-2.3 1.2-2.4-.03-.01-2.3-.9-2.4-3.1zM14.3 5.9c.6-.7 1-1.7.9-2.7-.8.03-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6.9.07 1.8-.5 2.5-1.2z" />
    </Svg>
  );
}

function GoogleIcon() {
  return (
    <Svg width={19} height={19} viewBox="0 0 48 48">
      <Path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-2.8-.4-4H24v7.3h12c-.2 1.9-1.5 4.8-4.4 6.7l-.04.3 6.4 5 .4.04c4.1-3.8 6.5-9.3 6.5-15.6z" />
      <Path fill="#34A853" d="M24 46c5.8 0 10.7-1.9 14.3-5.2l-6.8-5.3c-1.8 1.3-4.3 2.2-7.5 2.2-5.7 0-10.6-3.8-12.3-9.1l-.3.02-6.6 5.1-.09.3C8.3 41.1 15.6 46 24 46z" />
      <Path fill="#FBBC05" d="M11.7 28.6c-.5-1.3-.7-2.7-.7-4.1s.3-2.8.7-4.1l-.01-.3-6.7-5.2-.2.1A22 22 0 0 0 2 24.5c0 3.5.9 6.9 2.5 9.8l7.2-5.7z" />
      <Path fill="#EB4335" d="M24 11.3c4 0 6.8 1.7 8.3 3.2l6.1-5.9C34.7 5.1 29.8 3 24 3 15.6 3 8.3 7.9 4.5 14.7l7.2 5.7c1.7-5.3 6.6-9.1 12.3-9.1z" />
    </Svg>
  );
}

export default function AuthScreen() {
  const { setView, setTyping, pushChat, ob } = useStore();

  const handleSignIn = () => {
    setView('onboarding');
    setTimeout(() => {
      setTyping(true);
      setTimeout(() => {
        const step = OB_STEPS[0];
        pushChat(step.mascot.map((t) => ({ from: 'mascot' as const, text: interp(t, ob.name) })));
        setTyping(false);
      }, 450);
    }, 100);
  };

  return (
    <LinearGradient colors={['#EAF7F1', '#D7EEE6', '#C7E6DC']} locations={[0, 0.55, 1]} style={styles.bg}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <NoorMascot size={150} />
          <Text style={styles.logo}>Khushu</Text>
          <Text style={styles.sub}>Build focus & consistency in every prayer, with Noor by your side.</Text>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.appleBtn} onPress={handleSignIn} activeOpacity={0.85}>
            <AppleIcon />
            <Text style={styles.appleBtnText}>Continue with Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.googleBtn} onPress={handleSignIn} activeOpacity={0.85}>
            <GoogleIcon />
            <Text style={styles.googleBtnText}>Continue with Google</Text>
          </TouchableOpacity>

          <Text style={styles.legal}>By continuing you agree to our Terms of Service & Privacy Policy.</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 28, paddingBottom: 34 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: {
    fontFamily: fonts.fredokaSemiBold,
    fontSize: 40,
    color: colors.textDark,
    marginTop: 18,
    letterSpacing: 0.5,
  },
  sub: {
    fontFamily: fonts.nunitoSemiBold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.textLight,
    marginTop: 8,
    textAlign: 'center',
    maxWidth: 250,
  },
  buttons: { gap: 11 },
  appleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#111714',
    borderRadius: radii.lg,
    paddingVertical: 16,
    ...shadows.button,
  },
  appleBtnText: {
    fontFamily: fonts.nunitoBold,
    fontSize: 16,
    color: '#fff',
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: colors.borderLight,
    shadowColor: colors.textDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  googleBtnText: {
    fontFamily: fonts.nunitoBold,
    fontSize: 16,
    color: colors.textDark,
  },
  legal: {
    fontFamily: fonts.nunitoSemiBold,
    fontSize: 11,
    lineHeight: 16,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
});
