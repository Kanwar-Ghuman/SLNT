import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius } from '../theme';
import { quickMessages, userProfile } from '../data/dummyData';
import SLNTBandWidget from '../components/SLNTBandWidget';

export default function HomeScreen({ navigation }) {
  const [sosActive, setSosActive] = useState(false);
  const [sentMessage, setSentMessage] = useState(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const ringAnim = useRef(new Animated.Value(1)).current;

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 600, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(ringAnim, { toValue: 1.4, duration: 900, useNativeDriver: true }),
        Animated.timing(ringAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  };

  const handleSOS = () => {
    if (sosActive) {
      setSosActive(false);
      setSentMessage(null);
      pulseAnim.stopAnimation();
      ringAnim.stopAnimation();
      Animated.timing(pulseAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      Animated.timing(ringAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    } else {
      setSosActive(true);
      startPulse();
      Alert.alert(
        'Emergency Alert Sent',
        'Your location, medical info, and communication preferences have been sent to nearby first responders.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleQuickMessage = (msg) => {
    setSentMessage(msg.id);
    Alert.alert('Message Sent', `"${msg.text}" has been sent to nearby responders.`, [
      { text: 'OK', onPress: () => setSentMessage(null) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.name}>{userProfile.name.split(' ')[0]}</Text>
          </View>
          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => navigation.navigate('Profile')}
          >
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>AR</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Status Banner */}
        <View style={styles.statusBanner}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>Profile ready — tap SOS to alert first responders</Text>
        </View>

        {/* SOS Button */}
        <View style={styles.sosContainer}>
          <Animated.View
            style={[
              styles.sosRing,
              {
                transform: [{ scale: ringAnim }],
                opacity: sosActive ? 0.25 : 0,
              },
            ]}
          />
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <TouchableOpacity onPress={handleSOS} activeOpacity={0.85}>
              <LinearGradient
                colors={sosActive ? ['#CC2E24', '#FF3B30'] : ['#FF3B30', '#CC2E24']}
                style={styles.sosButton}
              >
                <Ionicons
                  name={sosActive ? 'close' : 'alert-circle'}
                  size={52}
                  color="#FFFFFF"
                />
                <Text style={styles.sosLabel}>{sosActive ? 'CANCEL' : 'SOS'}</Text>
                <Text style={styles.sosSubLabel}>
                  {sosActive ? 'Tap to cancel alert' : 'One tap emergency'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Active Alert Banner */}
        {sosActive && (
          <LinearGradient
            colors={['rgba(255,59,48,0.15)', 'rgba(255,59,48,0.05)']}
            style={styles.alertBanner}
          >
            <View style={styles.alertBannerLeft}>
              <View style={styles.liveDot} />
              <Text style={styles.alertBannerText}>ALERT ACTIVE</Text>
            </View>
            <Text style={styles.alertBannerSub}>Responders notified · Location sharing on</Text>
          </LinearGradient>
        )}

        {/* SLNT Band Widget */}
        <SLNTBandWidget />

        {/* Quick Messages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Messages</Text>
          <Text style={styles.sectionSub}>Send instant context to responders</Text>
          <View style={styles.messagesGrid}>
            {quickMessages.map((msg) => (
              <TouchableOpacity
                key={msg.id}
                style={[
                  styles.messageCard,
                  sentMessage === msg.id && styles.messageCardActive,
                ]}
                onPress={() => handleQuickMessage(msg)}
                activeOpacity={0.7}
              >
                <Text style={styles.messageIcon}>{msg.icon}</Text>
                <Text style={styles.messageText}>{msg.text}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info Cards Row */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Info</Text>
          <View style={styles.infoRow}>
            <TouchableOpacity
              style={styles.infoCard}
              onPress={() => navigation.navigate('Profile')}
            >
              <LinearGradient
                colors={['#FF3B30', '#CC2E24']}
                style={styles.infoCardIcon}
              >
                <Ionicons name="medical" size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.infoCardLabel}>Medical</Text>
              <Text style={styles.infoCardSub}>Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.infoCard}
              onPress={() => navigation.navigate('Contacts')}
            >
              <LinearGradient colors={['#007AFF', '#0055CC']} style={styles.infoCardIcon}>
                <Ionicons name="call" size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.infoCardLabel}>Emergency</Text>
              <Text style={styles.infoCardSub}>Contacts</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.infoCard}
              onPress={() => navigation.navigate('Responder')}
            >
              <LinearGradient colors={['#34C759', '#248A3D']} style={styles.infoCardIcon}>
                <Ionicons name="shield-checkmark" size={20} color="#fff" />
              </LinearGradient>
              <Text style={styles.infoCardLabel}>Responder</Text>
              <Text style={styles.infoCardSub}>View</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: spacing.md },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  greeting: { ...typography.body, color: colors.textSecondary },
  name: { ...typography.h2, color: colors.text, marginTop: 2 },
  profileBtn: {},
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.sm + 2,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: spacing.sm,
  },
  statusText: { ...typography.caption, color: colors.textSecondary, flex: 1 },

  sosContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xl,
    height: 220,
  },
  sosRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.primary,
  },
  sosButton: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 12,
  },
  sosLabel: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 4,
  },
  sosSubLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 11, marginTop: 2 },

  alertBanner: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,59,48,0.3)',
    marginBottom: spacing.md,
  },
  alertBannerLeft: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginRight: spacing.sm,
  },
  alertBannerText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 1.5,
  },
  alertBannerSub: { color: colors.textSecondary, fontSize: 12 },

  section: { marginBottom: spacing.lg },
  sectionTitle: { ...typography.h3, color: colors.text, marginBottom: 2 },
  sectionSub: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.md },

  messagesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  messageCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    width: '47.5%',
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageCardActive: { borderColor: colors.primary, backgroundColor: 'rgba(255,59,48,0.1)' },
  messageIcon: { fontSize: 24, marginBottom: spacing.xs },
  messageText: { ...typography.caption, color: colors.text, fontWeight: '500', lineHeight: 18 },

  infoRow: { flexDirection: 'row', gap: spacing.sm },
  infoCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoCardIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  infoCardLabel: { color: colors.text, fontWeight: '600', fontSize: 12, textAlign: 'center' },
  infoCardSub: { color: colors.textSecondary, fontSize: 11, textAlign: 'center' },
});
