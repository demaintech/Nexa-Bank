import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Security = () => {
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [hideBalance, setHideBalance] = useState(false);

  const toggleBiometrics = () => setBiometricsEnabled(previousState => !previousState);
  const toggleTwoFactor = () => {
    if (!twoFactorEnabled) {
      Alert.alert('Enable 2FA', 'Are you sure you want to enable Two-Factor Authentication? You will need to verify your email.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Enable', onPress: () => setTwoFactorEnabled(true) }
      ]);
    } else {
      setTwoFactorEnabled(false);
    }
  };
  const toggleHideBalance = () => setHideBalance(prev => !prev);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Security Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Access Security */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Access Security</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <Ionicons name="finger-print" size={22} color="#3A2639" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Biometric Login</Text>
                <Text style={styles.settingDescription}>Unlock app with FaceID/Fingerprint</Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#E0E0E0', true: '#3A2639' }}
              thumbColor={'#fff'}
              onValueChange={toggleBiometrics}
              value={biometricsEnabled}
            />
          </View>

          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/(auth)/forgotpassword')}>
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <Ionicons name="key-outline" size={22} color="#3A2639" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Change Password</Text>
                <Text style={styles.settingDescription}>Update your login password</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={() => Alert.alert('Change PIN', 'Navigate to Change PIN Screen')}>
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="numeric" size={22} color="#3A2639" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Change Transaction PIN</Text>
                <Text style={styles.settingDescription}>Update your 4-digit PIN</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Account Security */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Security</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <Ionicons name="shield-checkmark-outline" size={22} color="#3A2639" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Two-Factor Authentication</Text>
                <Text style={styles.settingDescription}>Extra layer of security for withdrawals</Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#E0E0E0', true: '#3A2639' }}
              thumbColor={'#fff'}
              onValueChange={toggleTwoFactor}
              value={twoFactorEnabled}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <View style={styles.iconContainer}>
                <Ionicons name="eye-off-outline" size={22} color="#3A2639" />
              </View>
              <View>
                <Text style={styles.settingLabel}>Hide Balance</Text>
                <Text style={styles.settingDescription}>Hide balance on dashboard launch</Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: '#E0E0E0', true: '#3A2639' }}
              thumbColor={'#fff'}
              onValueChange={toggleHideBalance}
              value={hideBalance}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.deleteAccountButton} onPress={() => Alert.alert('Delete Account', 'This action is irreversible. Contact support to proceed.')}>
          <Text style={styles.deleteAccountText}>Delete Account</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

export default Security;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#999', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 },
  settingItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  settingInfo: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 16 },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F7F9F9', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  settingLabel: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 4 },
  settingDescription: { fontSize: 13, color: '#666' },
  deleteAccountButton: { alignItems: 'center', padding: 16, marginTop: 20 },
  deleteAccountText: { color: '#F44336', fontWeight: '600', fontSize: 16 },
});