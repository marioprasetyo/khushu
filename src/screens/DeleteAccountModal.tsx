import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { colors, fonts, radii, shadows } from '../theme';
import { useStore } from '../store/useStore';

const CONFIRM_WORD = 'DELETE';

export default function DeleteAccountModal() {
  const { deleteOpen, setDeleteOpen, resetApp } = useStore();
  const [input, setInput] = useState('');

  if (!deleteOpen) return null;

  const matched = input.trim() === CONFIRM_WORD;

  const handleDelete = () => {
    if (!matched) return;
    resetApp();
    setDeleteOpen(false);
  };

  return (
    <Modal animationType="fade" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={{ fontSize: 40 }}>⚠️</Text>
          <Text style={styles.title}>Delete account</Text>
          <Text style={styles.body}>
            This will permanently delete your account, prayer history, streak, and all data. This action cannot be undone.
          </Text>
          <View style={styles.warning}>
            <Text style={styles.warningText}>Type <Text style={{ fontFamily: fonts.nunitoExtraBold }}>DELETE</Text> to confirm</Text>
          </View>
          <TextInput
            style={[styles.input, matched && { borderColor: '#E55' }]}
            value={input}
            onChangeText={setInput}
            placeholder="Type DELETE here"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="characters"
          />
          <TouchableOpacity
            style={[styles.deleteBtn, !matched && { opacity: 0.4 }]}
            onPress={handleDelete}
            disabled={!matched}
          >
            <Text style={styles.deleteBtnText}>Delete my account</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setInput(''); setDeleteOpen(false); }}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', padding: 28 },
  sheet: { width: '100%', backgroundColor: '#fff', borderRadius: 28, padding: 24, alignItems: 'center', gap: 14, ...shadows.card },
  title: { fontFamily: fonts.fredokaBold, fontSize: 24, color: '#C0392B' },
  body: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, lineHeight: 22, color: colors.textLight, textAlign: 'center' },
  warning: { backgroundColor: '#FFF0EF', borderRadius: 12, padding: 12, width: '100%' },
  warningText: { fontFamily: fonts.nunitoSemiBold, fontSize: 14, color: '#C0392B', textAlign: 'center' },
  input: { width: '100%', borderWidth: 2, borderColor: colors.border, borderRadius: radii.md, paddingVertical: 12, paddingHorizontal: 16, fontFamily: fonts.nunitoExtraBold, fontSize: 16, color: colors.textDark, textAlign: 'center', letterSpacing: 2 },
  deleteBtn: { width: '100%', backgroundColor: '#E55', borderRadius: radii.lg, paddingVertical: 15, alignItems: 'center' },
  deleteBtnText: { fontFamily: fonts.fredokaBold, fontSize: 16, color: '#fff' },
  cancelText: { fontFamily: fonts.nunitoBold, fontSize: 14, color: colors.textMuted, paddingVertical: 8 },
});
