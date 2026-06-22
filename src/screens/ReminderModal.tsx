import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import NoorMascot from '../components/NoorMascot';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore, selectNextPrayer } from '../store/useStore';

export default function ReminderModal() {
  const { reminder, prayers, setReminder, setSession, setElapsed, setPrayerDue } = useStore();
  const next = selectNextPrayer(prayers);

  if (!reminder) return null;

  const handlePray = () => {
    setReminder(null);
    if (!next) return;
    setSession({ prayer: next.name, time: next.time, phase: 'active' });
    setElapsed(0);
  };

  const handleLater = () => {
    setReminder({ phase: 'snoozed' });
    setTimeout(() => setReminder(null), 2600);
  };

  const handleDismiss = () => {
    setReminder(null);
    setPrayerDue(false);
  };

  return (
    <Modal animationType="fade" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <NoorMascot size={90} />
          <Text style={styles.title}>{next?.name} time 🌙</Text>
          <Text style={styles.body}>
            {reminder.phase === 'snoozed'
              ? "I'll remind you again soon, in sha Allah 🤍"
              : `It's ${next?.time} — time for ${next?.name}. Let's begin with full presence.`}
          </Text>
          {reminder.phase !== 'snoozed' && (
            <>
              <TouchableOpacity style={styles.prayBtn} onPress={handlePray}>
                <Text style={styles.prayBtnText}>Start Khushu session 🕌</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.laterBtn} onPress={handleLater}>
                <Text style={styles.laterText}>Remind me in 10 min</Text>
              </TouchableOpacity>
            </>
          )}
          <TouchableOpacity onPress={handleDismiss}>
            <Text style={styles.dismissText}>Dismiss</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'flex-end' },
  sheet: { width: '100%', backgroundColor: '#EAF6F1', borderTopLeftRadius: 36, borderTopRightRadius: 36, padding: 28, paddingBottom: 40, alignItems: 'center', gap: 12 },
  title: { fontFamily: fonts.fredokaBold, fontSize: 28, color: colors.textDark },
  body: { fontFamily: fonts.nunitoSemiBold, fontSize: 15, lineHeight: 22, color: colors.textLight, textAlign: 'center' },
  prayBtn: { width: '100%', backgroundColor: colors.primary, borderRadius: radii.lg, paddingVertical: 16, alignItems: 'center', ...shadows.button },
  prayBtnText: { fontFamily: fonts.fredokaBold, fontSize: 17, color: '#fff' },
  laterBtn: { width: '100%', backgroundColor: '#fff', borderRadius: radii.lg, paddingVertical: 14, alignItems: 'center', borderWidth: 2, borderColor: colors.border },
  laterText: { fontFamily: fonts.nunitoBold, fontSize: 15, color: colors.textMid },
  dismissText: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textMuted, paddingVertical: 8 },
});
