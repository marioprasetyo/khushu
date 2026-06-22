import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useStore } from '../store/useStore';
import { colors } from '../theme';
import BottomNav from '../components/BottomNav';

// Screens
import AuthScreen from '../screens/AuthScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import HomeScreen from '../screens/HomeScreen';
import ProgressScreen from '../screens/ProgressScreen';
import QuranScreen from '../screens/QuranScreen';
import QuranReaderScreen from '../screens/QuranReaderScreen';
import AccountScreen from '../screens/AccountScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Overlays (rendered on top of the tab content)
import SessionScreen from '../screens/SessionScreen';
import ReminderModal from '../screens/ReminderModal';
import ReflectionModal from '../screens/ReflectionModal';
import PremiumModal from '../screens/PremiumModal';
import FocusLauncherScreen from '../screens/FocusLauncherScreen';
import AIScreen from '../screens/AIScreen';
import WeeklyReportModal from '../screens/WeeklyReportModal';
import AchievementsScreen from '../screens/AchievementsScreen';
import QiblaScreen from '../screens/QiblaScreen';
import InfoScreen from '../screens/InfoScreen';
import RateModal from '../screens/RateModal';
import DeleteAccountModal from '../screens/DeleteAccountModal';
import BadgeToast from '../screens/BadgeToast';

function TabContent() {
  const { tab, surah, settingsOpen } = useStore();

  if (settingsOpen) return <SettingsScreen />;
  if (tab === 'quran' && surah !== null) return <QuranReaderScreen />;

  return (
    <>
      {tab === 'home'     && <HomeScreen />}
      {tab === 'progress' && <ProgressScreen />}
      {tab === 'quran'    && <QuranScreen />}
      {tab === 'account'  && <AccountScreen />}
    </>
  );
}

export default function RootNavigator() {
  const {
    view, session, reminder, reflect, premiumOpen, launcher,
    aiOpen, reportOpen, achPage, qibla, infoPage, rateOpen,
    deleteOpen, newBadge,
  } = useStore();

  if (view === 'auth') return <AuthScreen />;
  if (view === 'onboarding') return <OnboardingScreen />;

  return (
    <View style={styles.root}>
      <View style={styles.content}>
        <TabContent />
      </View>

      <BottomNav />

      {/* Overlays in z-order */}
      {reminder && <ReminderModal />}
      {session && <SessionScreen />}
      {reflect.open && <ReflectionModal />}
      {achPage && <AchievementsScreen />}
      {premiumOpen && <PremiumModal />}
      {launcher && <FocusLauncherScreen />}
      {aiOpen && <AIScreen />}
      {reportOpen && <WeeklyReportModal />}
      {qibla && <QiblaScreen />}
      {!!infoPage && <InfoScreen />}
      {rateOpen && <RateModal />}
      {deleteOpen && <DeleteAccountModal />}
      {!!newBadge && <BadgeToast />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
  },
});
