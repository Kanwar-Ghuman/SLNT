import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius } from '../theme';
import { emergencyContacts, recentAlerts } from '../data/dummyData';

const ContactCard = ({ contact }) => {
  const initials = contact.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  const handleCall = () => {
    Alert.alert('Calling', `Connecting to ${contact.name} at ${contact.phone}`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Call', style: 'default' },
    ]);
  };

  return (
    <View style={[styles.contactCard, contact.isPrimary && styles.contactCardPrimary]}>
      {contact.isPrimary && (
        <View style={styles.primaryBadge}>
          <Text style={styles.primaryBadgeText}>PRIMARY</Text>
        </View>
      )}
      <View style={styles.contactRow}>
        <LinearGradient
          colors={contact.isPrimary ? [colors.primary, colors.primaryDark] : ['#2A2A2A', '#1E1E1E']}
          style={styles.contactAvatar}
        >
          <Text style={styles.contactInitials}>{initials}</Text>
        </LinearGradient>
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{contact.name}</Text>
          <Text style={styles.contactRelation}>{contact.relation}</Text>
          <Text style={styles.contactPhone}>{contact.phone}</Text>
        </View>
        {contact.callable && (
          <TouchableOpacity style={styles.callBtn} onPress={handleCall}>
            <LinearGradient
              colors={['#34C759', '#248A3D']}
              style={styles.callBtnInner}
            >
              <Ionicons name="call" size={18} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const AlertRow = ({ alert }) => {
  const typeColors = {
    Medical: colors.primary,
    Police: '#007AFF',
    Fire: '#FF9500',
  };
  const color = typeColors[alert.type] || colors.primary;

  return (
    <View style={styles.alertRow}>
      <View style={[styles.alertTypeTag, { backgroundColor: `${color}20`, borderColor: `${color}40` }]}>
        <Text style={[styles.alertTypeText, { color }]}>{alert.type}</Text>
      </View>
      <View style={styles.alertInfo}>
        <Text style={styles.alertLocation}>{alert.location}</Text>
        <Text style={styles.alertMeta}>{alert.timestamp} · {alert.responder}</Text>
      </View>
      <View style={[styles.resolvedBadge]}>
        <Ionicons name="checkmark-circle" size={14} color={colors.success} />
        <Text style={styles.resolvedText}>Resolved</Text>
      </View>
    </View>
  );
};

export default function ContactsScreen() {
  const handleAddContact = () => {
    Alert.alert('Add Contact', 'This would open a form to add a new emergency contact.', [
      { text: 'OK' },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.pageHeader}>
          <View>
            <Text style={styles.pageTitle}>Emergency Contacts</Text>
            <Text style={styles.pageSubtitle}>Auto-notified when SOS is triggered</Text>
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={handleAddContact}>
            <Ionicons name="add" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Contacts */}
        <View style={styles.section}>
          {emergencyContacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </View>

        {/* Notification Settings */}
        <View style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>Auto-Notification Settings</Text>
          {[
            { icon: 'location', label: 'Share live location', active: true },
            { icon: 'document-text', label: 'Share medical profile', active: true },
            { icon: 'notifications', label: 'Push notification to contacts', active: true },
            { icon: 'call', label: 'Auto-call primary contact', active: false },
          ].map((item, i) => (
            <View key={i} style={styles.settingRow}>
              <View style={[styles.settingIcon, { backgroundColor: item.active ? 'rgba(52,199,89,0.15)' : colors.surfaceElevated }]}>
                <Ionicons
                  name={item.icon}
                  size={16}
                  color={item.active ? colors.success : colors.textMuted}
                />
              </View>
              <Text style={styles.settingLabel}>{item.label}</Text>
              <View style={[styles.toggle, item.active && styles.toggleActive]}>
                <View style={[styles.toggleThumb, item.active && styles.toggleThumbActive]} />
              </View>
            </View>
          ))}
        </View>

        {/* Recent Alerts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Alert History</Text>
          {recentAlerts.map((alert) => (
            <AlertRow key={alert.id} alert={alert} />
          ))}
        </View>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.md },

  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: spacing.md,
    marginBottom: spacing.lg,
  },
  pageTitle: { ...typography.h2, color: colors.text },
  pageSubtitle: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
  },

  section: { marginBottom: spacing.lg },
  sectionTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },

  contactCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  contactCardPrimary: {
    borderColor: `${colors.primary}50`,
    backgroundColor: 'rgba(255,59,48,0.05)',
  },
  primaryBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(255,59,48,0.15)',
    borderRadius: borderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  primaryBadgeText: { color: colors.primary, fontSize: 9, fontWeight: '700', letterSpacing: 0.8 },
  contactRow: { flexDirection: 'row', alignItems: 'center' },
  contactAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  contactInitials: { color: '#fff', fontWeight: '700', fontSize: 18 },
  contactInfo: { flex: 1 },
  contactName: { ...typography.bodyBold, color: colors.text },
  contactRelation: { ...typography.caption, color: colors.textSecondary, marginTop: 1 },
  contactPhone: { ...typography.caption, color: colors.primary, marginTop: 2 },
  callBtn: { borderRadius: 22, overflow: 'hidden' },
  callBtnInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  settingsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  settingsTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  settingLabel: { flex: 1, ...typography.body, color: colors.text },
  toggle: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.border,
    justifyContent: 'center',
    padding: 2,
  },
  toggleActive: { backgroundColor: colors.success },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
  },
  toggleThumbActive: { alignSelf: 'flex-end' },

  alertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  alertTypeTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  alertTypeText: { fontSize: 11, fontWeight: '700' },
  alertInfo: { flex: 1 },
  alertLocation: { ...typography.caption, color: colors.text, fontWeight: '500' },
  alertMeta: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  resolvedBadge: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  resolvedText: { color: colors.success, fontSize: 11, fontWeight: '600' },
});
