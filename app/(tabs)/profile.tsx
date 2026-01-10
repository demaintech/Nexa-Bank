import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../context/LanguageContext';

const ProfileScreen = () => {
  const { i18n } = useLanguage();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.profileInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AW</Text>
              <View style={styles.badgeContainer}>
                <MaterialCommunityIcons name="medal" size={14} color="#FFD700" />
              </View>
            </View>
            <View>
              <Text style={styles.name}>Alex Williams</Text>
              <Text style={styles.email}>alex.williams@example.com</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editButton} onPress={() => router.push('/EditProfileInformation')}>
            <Ionicons name="pencil" size={24} color="#3A2639" />
          </TouchableOpacity>
        </View>

        {/* Tier Status */}
        <View style={styles.tierCard}>
          <Text style={styles.tierTitle}>{i18n('tier')}: {i18n('basic')}</Text>
          <Text style={styles.tierDescription}>
            {i18n('upgradeDescription')}
          </Text>
          <TouchableOpacity style={styles.upgradeButton} onPress={() => router.push('/Tiers')}>
            <Text style={styles.upgradeButtonText}>{i18n('upgradeTier')}</Text>
          </TouchableOpacity>
        </View>

        {/* KYC Status */}
        <View style={styles.kycCard}>
          <View style={styles.kycHeader}>
            <Text style={styles.kycTitle}>{i18n('kycVerification')}</Text>
            <View style={styles.kycStatus}>
              <Ionicons name="warning" size={16} color="#F44336" />
              <Text style={styles.kycStatusText}>{i18n('notVerified')}</Text>
            </View>
          </View>
          <Text style={styles.kycDescription}>
            {i18n('verifyDescription')}
          </Text>
          <TouchableOpacity style={styles.verifyButton}>
            <Text style={styles.verifyButtonText}>{i18n('verifyIdentity')}</Text>
          </TouchableOpacity>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{i18n('settings')}</Text>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/')}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>{i18n('notifications')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/Security')}>
            <View style={styles.settingLeft}>
              <Ionicons name="lock-closed-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>{i18n('security')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/paymentMethods')}>
            <View style={styles.settingLeft}>
              <Ionicons name="card-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>{i18n('paymentMethods')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/language')}>
            <View style={styles.settingLeft}>
              <Ionicons name="language-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>{i18n('language')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/referrals')}>
            <View style={styles.settingLeft}>
              <Ionicons name="gift-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>Refer & Earn</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{i18n('support')}</Text>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/helpCenter')}>
            <View style={styles.settingLeft}>
              <Ionicons name="help-circle-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>{i18n('helpCenter')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/support')}>
            <View style={styles.settingLeft}>
              <Ionicons name="chatbubble-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>{i18n('contactSupport')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/TermsOfService')}>
            <View style={styles.settingLeft}>
              <Ionicons name="document-text-outline" size={24} color="#3A2639" />
              <Text style={styles.settingText}>{i18n('termsOfService')}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={() => router.replace('/login')}>
          <Ionicons name="log-out-outline" size={24} color="#F44336" />
          <Text style={styles.logoutText}>{i18n('logout')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3A2639',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    position: 'relative',
  },
  badgeContainer: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#3A2639',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarText: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3A2639',
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  editButton: {
    padding: 10,
    borderRadius: 8,
  },
  tierCard: {
    backgroundColor: '#F7F9F9',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  tierTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3A2639',
    marginBottom: 8,
  },
  tierDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  upgradeButton: {
    backgroundColor: '#3A2639',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  kycCard: {
    backgroundColor: '#F7F9F9',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  kycHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  kycTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3A2639',
  },
  kycStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  kycStatusText: {
    color: '#F44336',
    marginLeft: 4,
  },
  kycDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  verifyButton: {
    backgroundColor: '#3A2639',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  verifyButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3A2639',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 16,
    color: '#3A2639',
    marginLeft: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#F7F9F9',
    borderRadius: 10,
  },
  logoutText: {
    color: '#F44336',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default ProfileScreen;