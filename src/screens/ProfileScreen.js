import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius } from '../theme';
import { userProfile } from '../data/dummyData';

const SeverityBadge = ({ severity }) => {
  const map = {
    critical: { bg: 'rgba(255,59,48,0.15)', text: colors.primary, label: 'CRITICAL' },
    primary: { bg: 'rgba(255,149,0,0.15)', text: '#FF9500', label: 'PRIMARY' },
    secondary: { bg: 'rgba(90,200,250,0.15)', text: '#5AC8FA', label: 'SECONDARY' },
  };
  const style = map[severity] || map.secondary;
  return (
    <View style={[styles.badge, { backgroundColor: style.bg }]}>
      <Text style={[styles.badgeText, { color: style.text }]}>{style.label}</Text>
    </View>
  );
};

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <LinearGradient
          colors={['rgba(255,59,48,0.12)', 'transparent']}
          style={styles.profileHeader}
        >
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>AR</Text>
          </View>
          <Text style={styles.profileName}>{userProfile.name}</Text>
          <Text style={styles.profileAge}>Age {userProfile.age} · {userProfile.dob}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.bloodType}</Text>
              <Text style={styles.statLabel}>Blood Type</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.weight}</Text>
              <Text style={styles.statLabel}>Weight</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{userProfile.height}</Text>
              <Text style={styles.statLabel}>Height</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Medical Conditions */}
        <Section title="Medical Conditions" icon="fitness" iconColor={colors.primary}>
          {userProfile.conditions.map((c) => (
            <View key={c.id} style={styles.conditionRow}>
              <Text style={styles.conditionIcon}>{c.icon}</Text>
              <Text style={styles.conditionName}>{c.name}</Text>
              <SeverityBadge severity={c.severity} />
            </View>
          ))}
        </Section>

        {/* Allergies */}
        <Section title="Allergies" icon="warning" iconColor="#FF9500">
          <View style={styles.tagRow}>
            {userProfile.allergies.map((a, i) => (
              <View key={i} style={styles.allergyTag}>
                <Ionicons name="alert-circle" size={12} color="#FF9500" style={{ marginRight: 4 }} />
                <Text style={styles.allergyText}>{a}</Text>
              </View>
            ))}
          </View>
        </Section>

        {/* Medications */}
        <Section title="Current Medications" icon="medical" iconColor="#007AFF">
          {userProfile.medications.map((med, i) => (
            <View key={i} style={styles.medRow}>
              <View style={styles.medDot} />
              <View style={styles.medInfo}>
                <Text style={styles.medName}>{med.name}</Text>
                <Text style={styles.medDetail}>{med.dose} · {med.frequency}</Text>
              </View>
            </View>
          ))}
        </Section>

        {/* Communication Preferences */}
        <Section title="Communication Preferences" icon="chatbubble-ellipses" iconColor="#34C759">
          <Text style={styles.sectionNote}>
            These instructions are automatically sent to first responders during an emergency.
          </Text>
          {userProfile.communicationPrefs.map((pref) => (
            <View key={pref.id} style={styles.prefRow}>
              <Text style={styles.prefIcon}>{pref.icon}</Text>
              <Text style={styles.prefText}>{pref.instruction}</Text>
              <Ionicons name="checkmark-circle" size={16} color={colors.success} />
            </View>
          ))}
        </Section>

        <TouchableOpacity style={styles.editBtn} activeOpacity={0.8}>
          <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.editBtnInner}>
            <Ionicons name="create-outline" size={18} color="#fff" />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, icon, iconColor, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionIconWrap, { backgroundColor: `${iconColor}20` }]}>
          <Ionicons name={icon} size={16} color={iconColor} />
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.md },

  profileHeader: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    borderRadius: borderRadius.xl,
    marginVertical: spacing.md,
  },
  avatarLarge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatarLargeText: { color: '#fff', fontSize: 32, fontWeight: '800' },
  profileName: { ...typography.h2, color: colors.text, marginBottom: 4 },
  profileAge: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    width: '90%',
  },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: spacing.md },
  statDivider: { width: 1, backgroundColor: colors.border },
  statValue: { ...typography.h3, color: colors.text },
  statLabel: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },

  section: { marginBottom: spacing.md },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  sectionIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  sectionTitle: { ...typography.h3, color: colors.text },
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionNote: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    fontStyle: 'italic',
  },

  conditionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  conditionIcon: { fontSize: 20, marginRight: spacing.sm },
  conditionName: { flex: 1, ...typography.body, color: colors.text },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: borderRadius.full },
  badgeText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.8 },

  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  allergyTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,149,0,0.1)',
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,149,0,0.3)',
  },
  allergyText: { color: '#FF9500', fontSize: 13, fontWeight: '600' },

  medRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  medDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginRight: spacing.md,
  },
  medInfo: { flex: 1 },
  medName: { ...typography.bodyBold, color: colors.text },
  medDetail: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },

  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  prefIcon: { fontSize: 18, marginRight: spacing.sm },
  prefText: { flex: 1, ...typography.body, color: colors.text },

  editBtn: { borderRadius: borderRadius.lg, overflow: 'hidden', marginTop: spacing.md },
  editBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
