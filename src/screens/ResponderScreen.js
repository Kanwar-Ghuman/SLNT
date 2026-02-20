import React, { useState } from 'react';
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
import { userProfile, responderCards } from '../data/dummyData';

export default function ResponderScreen() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'instructions', label: 'Instructions' },
    { id: 'medical', label: 'Medical' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Responder Alert Banner */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.alertHeader}
        >
          <View style={styles.alertHeaderTop}>
            <Ionicons name="shield-checkmark" size={22} color="#fff" />
            <Text style={styles.alertHeaderTitle}>FIRST RESPONDER VIEW</Text>
          </View>
          <Text style={styles.alertHeaderSub}>
            This person requires special communication assistance
          </Text>
        </LinearGradient>

        {/* Patient ID Card */}
        <View style={styles.patientCard}>
          <View style={styles.patientLeft}>
            <View style={styles.patientAvatar}>
              <Text style={styles.patientAvatarText}>AR</Text>
            </View>
            <View>
              <Text style={styles.patientName}>{userProfile.name}</Text>
              <Text style={styles.patientAge}>
                {userProfile.age} yrs · {userProfile.bloodType}
              </Text>
              <View style={styles.nonVerbalTag}>
                <Ionicons name="volume-mute" size={11} color={colors.primary} />
                <Text style={styles.nonVerbalText}>NON-VERBAL UNDER STRESS</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.tabActive]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <View>
            {responderCards.map((card) => (
              <View
                key={card.id}
                style={[styles.responderCard, { borderLeftColor: card.color }]}
              >
                <View style={styles.responderCardHeader}>
                  <View style={[styles.cardTitleDot, { backgroundColor: card.color }]} />
                  <Text style={[styles.cardTitle, { color: card.color }]}>{card.title}</Text>
                </View>
                {card.instructions.map((inst, i) => (
                  <View key={i} style={styles.instructionRow}>
                    <Ionicons
                      name={card.id === '3' ? 'close-circle' : 'checkmark-circle'}
                      size={16}
                      color={card.id === '3' ? colors.primary : card.color}
                      style={{ marginTop: 1 }}
                    />
                    <Text style={styles.instructionText}>{inst}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Instructions Tab */}
        {activeTab === 'instructions' && (
          <View>
            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Communication Approach</Text>
              {userProfile.communicationPrefs.map((pref) => (
                <View key={pref.id} style={styles.prefRow}>
                  <Text style={styles.prefEmoji}>{pref.icon}</Text>
                  <View style={styles.prefContent}>
                    <Text style={styles.prefText}>{pref.instruction}</Text>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Quick Communication Tips</Text>
              {[
                { q: 'Are you in pain?', a: 'Ask yes/no — look for nodding' },
                { q: 'Do you need medical help?', a: 'Show medical ID card on this screen' },
                { q: 'Can you write or type?', a: 'Offer pen and paper or phone keyboard' },
                { q: 'Do you understand me?', a: 'Use thumbs up gesture as confirmation cue' },
              ].map((tip, i) => (
                <View key={i} style={styles.tipRow}>
                  <View style={styles.tipQ}>
                    <Ionicons name="help-circle" size={14} color="#FF9500" />
                    <Text style={styles.tipQText}>{tip.q}</Text>
                  </View>
                  <Text style={styles.tipA}>→ {tip.a}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Medical Tab */}
        {activeTab === 'medical' && (
          <View>
            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Vital Information</Text>
              {[
                { label: 'Blood Type', value: userProfile.bloodType, icon: 'water', color: colors.primary },
                { label: 'Weight', value: userProfile.weight, icon: 'barbell', color: '#007AFF' },
                { label: 'Height', value: userProfile.height, icon: 'resize', color: '#34C759' },
                { label: 'DOB', value: userProfile.dob, icon: 'calendar', color: '#AF52DE' },
              ].map((item, i) => (
                <View key={i} style={styles.vitalRow}>
                  <View style={[styles.vitalIcon, { backgroundColor: `${item.color}20` }]}>
                    <Ionicons name={item.icon} size={16} color={item.color} />
                  </View>
                  <Text style={styles.vitalLabel}>{item.label}</Text>
                  <Text style={styles.vitalValue}>{item.value}</Text>
                </View>
              ))}
            </View>

            <View style={[styles.infoCard, styles.allergyWarningCard]}>
              <View style={styles.allergyWarningHeader}>
                <Ionicons name="warning" size={18} color="#FF9500" />
                <Text style={styles.allergyWarningTitle}>KNOWN ALLERGIES</Text>
              </View>
              {userProfile.allergies.map((a, i) => (
                <View key={i} style={styles.allergyRow}>
                  <Ionicons name="alert-circle" size={14} color="#FF9500" />
                  <Text style={styles.allergyRowText}>{a}</Text>
                </View>
              ))}
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Current Medications</Text>
              {userProfile.medications.map((med, i) => (
                <View key={i} style={styles.medRow}>
                  <View style={styles.medBullet} />
                  <View>
                    <Text style={styles.medName}>{med.name} — {med.dose}</Text>
                    <Text style={styles.medFreq}>{med.frequency}</Text>
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoCardTitle}>Diagnoses</Text>
              {userProfile.conditions.map((c) => (
                <View key={c.id} style={styles.diagRow}>
                  <Text style={styles.diagEmoji}>{c.icon}</Text>
                  <Text style={styles.diagText}>{c.name}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.md },

  alertHeader: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  alertHeaderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 4,
  },
  alertHeaderTitle: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 2,
  },
  alertHeaderSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },

  patientCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  patientLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  patientAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  patientAvatarText: { color: '#fff', fontSize: 20, fontWeight: '800' },
  patientName: { ...typography.h3, color: colors.text },
  patientAge: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  nonVerbalTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,59,48,0.12)',
    borderRadius: borderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  nonVerbalText: { color: colors.primary, fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },

  tabRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: 4,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tab: { flex: 1, paddingVertical: spacing.sm, alignItems: 'center', borderRadius: 8 },
  tabActive: { backgroundColor: colors.primary },
  tabText: { ...typography.caption, color: colors.textSecondary, fontWeight: '600' },
  tabTextActive: { color: '#fff' },

  responderCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
  },
  responderCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  cardTitleDot: { width: 8, height: 8, borderRadius: 4 },
  cardTitle: { fontWeight: '700', fontSize: 13, letterSpacing: 1.5 },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  instructionText: { ...typography.body, color: colors.text, flex: 1, lineHeight: 21 },

  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoCardTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },

  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  prefEmoji: { fontSize: 18 },
  prefContent: { flex: 1 },
  prefText: { ...typography.body, color: colors.text },

  tipRow: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tipQ: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 3 },
  tipQText: { color: '#FF9500', fontWeight: '600', fontSize: 13 },
  tipA: { color: colors.textSecondary, fontSize: 12, marginLeft: 18 },

  vitalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  vitalIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vitalLabel: { flex: 1, ...typography.body, color: colors.textSecondary },
  vitalValue: { ...typography.bodyBold, color: colors.text },

  allergyWarningCard: {
    borderColor: 'rgba(255,149,0,0.3)',
    backgroundColor: 'rgba(255,149,0,0.05)',
  },
  allergyWarningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  allergyWarningTitle: {
    color: '#FF9500',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1.5,
  },
  allergyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,149,0,0.15)',
  },
  allergyRowText: { color: '#FF9500', fontWeight: '600' },

  medRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  medBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginTop: 6,
  },
  medName: { ...typography.bodyBold, color: colors.text },
  medFreq: { ...typography.caption, color: colors.textSecondary },

  diagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  diagEmoji: { fontSize: 18 },
  diagText: { ...typography.body, color: colors.text, flex: 1 },
});
