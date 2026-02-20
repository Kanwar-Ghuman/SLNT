import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, borderRadius } from '../theme';

const SettingGroup = ({ title, children }) => (
  <View style={styles.group}>
    <Text style={styles.groupTitle}>{title}</Text>
    <View style={styles.groupCard}>{children}</View>
  </View>
);

const SettingRow = ({ icon, iconColor, label, value, onPress, destructive, last }) => (
  <TouchableOpacity
    style={[styles.row, !last && styles.rowBorder]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={[styles.rowIcon, { backgroundColor: `${iconColor}20` }]}>
      <Ionicons name={icon} size={17} color={iconColor} />
    </View>
    <Text style={[styles.rowLabel, destructive && styles.destructiveLabel]}>{label}</Text>
    <View style={styles.rowRight}>
      {value ? <Text style={styles.rowValue}>{value}</Text> : null}
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
    </View>
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const handlePress = (label) => {
    Alert.alert(label, `This would open the ${label} settings.`, [{ text: 'OK' }]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo + App Info */}
        <View style={styles.appInfo}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>SLNT</Text>
          <Text style={styles.tagline}>When words fail, help doesn't</Text>
          <View style={styles.versionTag}>
            <Text style={styles.versionText}>Version 1.0.0 · Demo Build</Text>
          </View>
        </View>

        {/* Emergency Settings */}
        <SettingGroup title="Emergency">
          <SettingRow
            icon="alert-circle"
            iconColor={colors.primary}
            label="SOS Trigger Method"
            value="1-tap"
            onPress={() => handlePress('SOS Trigger')}
          />
          <SettingRow
            icon="time"
            iconColor="#FF9500"
            label="Auto-cancel delay"
            value="30 sec"
            onPress={() => handlePress('Auto-cancel delay')}
          />
          <SettingRow
            icon="location"
            iconColor="#34C759"
            label="Location sharing"
            value="Always on"
            onPress={() => handlePress('Location sharing')}
            last
          />
        </SettingGroup>

        {/* SLNT Band */}
        <SettingGroup title="SLNT Band">
          <SettingRow
            icon="watch"
            iconColor={colors.primary}
            label="SLNT Band (SB-1)"
            value="Connected"
            onPress={() => handlePress('SLNT Band')}
          />
          <SettingRow
            icon="location"
            iconColor="#34C759"
            label="Band GPS"
            value="Always on"
            onPress={() => handlePress('Band GPS')}
          />
          <SettingRow
            icon="radio-button-on"
            iconColor="#FF9500"
            label="Haptic Alerts"
            value="Enabled"
            onPress={() => handlePress('Haptic Alerts')}
          />
          <SettingRow
            icon="alert-circle"
            iconColor={colors.primary}
            label="Physical SOS Button"
            value="Armed"
            onPress={() => handlePress('Physical SOS Button')}
          />
          <SettingRow
            icon="battery-half"
            iconColor="#34C759"
            label="Battery"
            value="78%"
            onPress={() => handlePress('Battery')}
            last
          />
        </SettingGroup>

        {/* Notifications */}
        <SettingGroup title="Notifications">
          <SettingRow
            icon="notifications"
            iconColor="#FF9500"
            label="Push Notifications"
            value="Enabled"
            onPress={() => handlePress('Push Notifications')}
          />
          <SettingRow
            icon="volume-high"
            iconColor="#5AC8FA"
            label="Alert Sound"
            value="Siren"
            onPress={() => handlePress('Alert Sound')}
            last
          />
        </SettingGroup>

        {/* Privacy */}
        <SettingGroup title="Privacy & Data">
          <SettingRow
            icon="lock-closed"
            iconColor="#34C759"
            label="Data encryption"
            value="AES-256"
            onPress={() => handlePress('Data encryption')}
          />
          <SettingRow
            icon="eye-off"
            iconColor="#5AC8FA"
            label="Profile visibility"
            value="Responders only"
            onPress={() => handlePress('Profile visibility')}
          />
          <SettingRow
            icon="cloud-upload"
            iconColor="#007AFF"
            label="Cloud backup"
            value="On"
            onPress={() => handlePress('Cloud backup')}
            last
          />
        </SettingGroup>

        {/* Support */}
        <SettingGroup title="Support">
          <SettingRow
            icon="help-circle"
            iconColor="#FF9500"
            label="Help Center"
            onPress={() => handlePress('Help Center')}
          />
          <SettingRow
            icon="chatbubble"
            iconColor="#5AC8FA"
            label="Send Feedback"
            onPress={() => handlePress('Send Feedback')}
          />
          <SettingRow
            icon="document-text"
            iconColor={colors.textSecondary}
            label="Terms of Service"
            onPress={() => handlePress('Terms')}
          />
          <SettingRow
            icon="shield"
            iconColor={colors.textSecondary}
            label="Privacy Policy"
            onPress={() => handlePress('Privacy')}
            last
          />
        </SettingGroup>

        {/* Danger Zone */}
        <SettingGroup title="Account">
          <SettingRow
            icon="log-out"
            iconColor={colors.primary}
            label="Sign Out"
            onPress={() => Alert.alert('Sign Out', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Sign Out', style: 'destructive' },
            ])}
            destructive
            last
          />
        </SettingGroup>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.md },

  appInfo: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  logo: {
    width: 72,
    height: 72,
    marginBottom: spacing.sm,
  },
  appName: {
    ...typography.h1,
    color: colors.primary,
    letterSpacing: 4,
  },
  tagline: {
    ...typography.body,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 4,
  },
  versionTag: {
    marginTop: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  versionText: { ...typography.caption, color: colors.textMuted },

  group: { marginBottom: spacing.md },
  groupTitle: {
    ...typography.small,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginLeft: 4,
  },
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  rowLabel: { flex: 1, ...typography.body, color: colors.text },
  destructiveLabel: { color: colors.primary },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowValue: { ...typography.caption, color: colors.textSecondary },
});
