import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, typography } from '../theme';

const BATTERY = 78;
const SIGNAL = 3; // out of 4

function BatteryIcon({ percent }) {
  const color = percent > 40 ? colors.success : percent > 20 ? '#FF9500' : colors.primary;
  return (
    <View style={batteryStyles.wrap}>
      <View style={batteryStyles.body}>
        <View style={[batteryStyles.fill, { width: `${percent}%`, backgroundColor: color }]} />
      </View>
      <View style={batteryStyles.nub} />
    </View>
  );
}

function SignalBars({ bars }) {
  return (
    <View style={signalStyles.wrap}>
      {[1, 2, 3, 4].map((b) => (
        <View
          key={b}
          style={[
            signalStyles.bar,
            { height: 4 + b * 3 },
            b <= bars ? signalStyles.barActive : signalStyles.barInactive,
          ]}
        />
      ))}
    </View>
  );
}

export default function SLNTBandWidget() {
  const [connected, setConnected] = useState(true);
  const [sosArmed, setSosArmed] = useState(true);
  const [vibrating, setVibrating] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0.6, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const handleTestVibrate = () => {
    setVibrating(true);
    Animated.sequence([
      Animated.timing(pulseAnim, { toValue: 1.05, duration: 80, useNativeDriver: true }),
      Animated.timing(pulseAnim, { toValue: 0.97, duration: 80, useNativeDriver: true }),
      Animated.timing(pulseAnim, { toValue: 1.04, duration: 80, useNativeDriver: true }),
      Animated.timing(pulseAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start(() => setVibrating(false));
    Alert.alert('Vibration Test', 'SLNT Band vibration triggered successfully.', [{ text: 'OK' }]);
  };

  const handleToggleConnect = () => {
    setConnected((prev) => !prev);
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: pulseAnim }] }]}>
      <LinearGradient
        colors={connected ? ['#1C1C1C', '#141414'] : ['#1A1A1A', '#121212']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Top Row */}
        <View style={styles.topRow}>
          <View style={styles.deviceNameRow}>
            {/* Band Icon */}
            <View style={styles.bandIconWrap}>
              <View style={styles.bandBody}>
                <View style={styles.bandScreen}>
                  <Animated.View style={[styles.bandDot, { opacity: glowAnim }]} />
                </View>
              </View>
            </View>
            <View>
              <Text style={styles.deviceName}>SLNT Band</Text>
              <Text style={styles.deviceModel}>Model SB-1 · Paired</Text>
            </View>
          </View>

          {/* Connection Status */}
          <TouchableOpacity onPress={handleToggleConnect} style={styles.statusPill}>
            <Animated.View
              style={[
                styles.statusDot,
                {
                  backgroundColor: connected ? colors.success : colors.textMuted,
                  opacity: connected ? glowAnim : 1,
                },
              ]}
            />
            <Text style={[styles.statusText, !connected && styles.statusTextOff]}>
              {connected ? 'Connected' : 'Offline'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {/* Battery */}
          <View style={styles.statBlock}>
            <View style={styles.statTopRow}>
              <BatteryIcon percent={BATTERY} />
              <Text style={styles.statValue}>{BATTERY}%</Text>
            </View>
            <Text style={styles.statLabel}>Battery</Text>
          </View>

          <View style={styles.statDivider} />

          {/* GPS */}
          <View style={styles.statBlock}>
            <View style={styles.statTopRow}>
              <Ionicons name="location" size={14} color={connected ? '#34C759' : colors.textMuted} />
              <Text style={[styles.statValue, !connected && styles.statValueOff]}>
                {connected ? 'Active' : 'Off'}
              </Text>
            </View>
            <Text style={styles.statLabel}>GPS</Text>
          </View>

          <View style={styles.statDivider} />

          {/* Signal */}
          <View style={styles.statBlock}>
            <View style={styles.statTopRow}>
              <SignalBars bars={connected ? SIGNAL : 0} />
            </View>
            <Text style={styles.statLabel}>Signal</Text>
          </View>

          <View style={styles.statDivider} />

          {/* SOS Armed */}
          <View style={styles.statBlock}>
            <View style={styles.statTopRow}>
              <Ionicons
                name={sosArmed ? 'shield-checkmark' : 'shield-outline'}
                size={14}
                color={sosArmed && connected ? colors.primary : colors.textMuted}
              />
              <Text style={[styles.statValue, (!sosArmed || !connected) && styles.statValueOff]}>
                {sosArmed && connected ? 'Armed' : 'Off'}
              </Text>
            </View>
            <Text style={styles.statLabel}>SOS Btn</Text>
          </View>
        </View>

        {/* Bottom Action Row */}
        <View style={styles.bottomRow}>
          <View style={styles.featureTags}>
            {[
              { icon: 'radio', label: 'BLE 5.2' },
              { icon: 'navigate', label: 'GPS Lock' },
              { icon: 'pulse', label: 'Haptic' },
            ].map((f, i) => (
              <View key={i} style={styles.featureTag}>
                <Ionicons name={f.icon} size={10} color={colors.textMuted} />
                <Text style={styles.featureTagText}>{f.label}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.testBtn, vibrating && styles.testBtnActive]}
            onPress={handleTestVibrate}
            disabled={!connected}
            activeOpacity={0.7}
          >
            <Ionicons name="radio-button-on" size={13} color={connected ? colors.primary : colors.textMuted} />
            <Text style={[styles.testBtnText, !connected && styles.testBtnTextOff]}>Test</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const batteryStyles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', marginRight: 4 },
  body: {
    width: 18,
    height: 9,
    borderRadius: 2,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  fill: { height: '100%', borderRadius: 1 },
  nub: {
    width: 2,
    height: 4,
    backgroundColor: colors.textSecondary,
    borderRadius: 1,
    marginLeft: 1,
  },
});

const signalStyles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, marginRight: 4, height: 16 },
  bar: { width: 3, borderRadius: 1 },
  barActive: { backgroundColor: colors.success },
  barInactive: { backgroundColor: colors.border },
});

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2C2C2C',
    marginBottom: spacing.lg,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  gradient: { padding: spacing.md },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  deviceNameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },

  bandIconWrap: { justifyContent: 'center', alignItems: 'center' },
  bandBody: {
    width: 28,
    height: 36,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bandScreen: {
    width: 16,
    height: 16,
    borderRadius: 3,
    backgroundColor: '#0D0D0D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },

  deviceName: { color: colors.text, fontWeight: '700', fontSize: 15 },
  deviceModel: { color: colors.textMuted, fontSize: 11, marginTop: 1 },

  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    gap: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusDot: { width: 7, height: 7, borderRadius: 3.5 },
  statusText: { color: colors.success, fontSize: 12, fontWeight: '600' },
  statusTextOff: { color: colors.textMuted },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm + 2,
    marginBottom: spacing.md,
  },
  statBlock: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, backgroundColor: colors.border },
  statTopRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 3 },
  statValue: { color: colors.text, fontSize: 12, fontWeight: '700' },
  statValueOff: { color: colors.textMuted },
  statLabel: { color: colors.textMuted, fontSize: 10, fontWeight: '500' },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featureTags: { flexDirection: 'row', gap: spacing.xs },
  featureTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: borderRadius.full,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  featureTagText: { color: colors.textMuted, fontSize: 9, fontWeight: '600' },

  testBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: `${colors.primary}50`,
    backgroundColor: 'rgba(255,59,48,0.08)',
  },
  testBtnActive: { backgroundColor: 'rgba(255,59,48,0.2)' },
  testBtnText: { color: colors.primary, fontSize: 12, fontWeight: '600' },
  testBtnTextOff: { color: colors.textMuted },
});
