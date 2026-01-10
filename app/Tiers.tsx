import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TIERS = [
  {
    level: 1,
    name: 'Tier 1',
    dailyLimit: '50,000',
    balanceLimit: '300,000',
    requirements: ['Phone Number Verified', 'Selfie'],
    status: 'Current',
    icon: 'shield-check-outline',
  },
  {
    level: 2,
    name: 'Tier 2',
    dailyLimit: '200,000',
    balanceLimit: '1,000,000',
    requirements: ['BVN Verification', 'Residential Address'],
    status: 'Locked',
    icon: 'shield-star-outline',
  },
  {
    level: 3,
    name: 'Tier 3',
    dailyLimit: '5,000,000',
    balanceLimit: 'Unlimited',
    requirements: ['Valid ID Card', 'Utility Bill'],
    status: 'Locked',
    icon: 'crown-outline',
  },
];

const TiersScreen = () => {
  const handleUpgrade = (tierLevel: number) => {
    // Logic to handle upgrade flow would go here
    console.log(`Upgrading to Tier ${tierLevel}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Limits</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.introSection}>
          <Text style={styles.introTitle}>Upgrade Your Limits</Text>
          <Text style={styles.introSubtitle}>
            Provide more information to increase your transaction limits and account capabilities.
          </Text>
        </View>

        {TIERS.map((tier, index) => {
          const isCurrent = tier.status === 'Current';
          // Logic: Next tier is unlockable if the previous one is current or unlocked (simplified here)
          const isNext = index > 0 && TIERS[index - 1].status === 'Current';

          return (
            <View key={tier.level} style={[styles.tierCard, isCurrent && styles.currentTierCard]}>
              <View style={styles.tierHeader}>
                <View style={[styles.iconContainer, isCurrent ? styles.activeIcon : styles.inactiveIcon]}>
                  <MaterialCommunityIcons
                    name={tier.icon as any}
                    size={24}
                    color={isCurrent ? '#fff' : '#666'}
                  />
                </View>
                <View style={styles.tierTitleContainer}>
                  <Text style={styles.tierName}>{tier.name}</Text>
                  {isCurrent && (
                    <View style={styles.currentBadge}>
                      <Text style={styles.currentBadgeText}>Current</Text>
                    </View>
                  )}
                </View>
              </View>

              <View style={styles.limitsContainer}>
                <View style={styles.limitItem}>
                  <Text style={styles.limitLabel}>Daily Transaction Limit</Text>
                  <Text style={styles.limitValue}>₦{tier.dailyLimit}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.limitItem}>
                  <Text style={styles.limitLabel}>Maximum Balance</Text>
                  <Text style={styles.limitValue}>
                    {tier.balanceLimit === 'Unlimited' ? 'Unlimited' : `₦${tier.balanceLimit}`}
                  </Text>
                </View>
              </View>

              <View style={styles.requirementsContainer}>
                <Text style={styles.reqTitle}>Requirements:</Text>
                {tier.requirements.map((req, i) => (
                  <View key={i} style={styles.reqItem}>
                    <Ionicons
                      name={isCurrent ? 'checkmark-circle' : 'ellipse-outline'}
                      size={16}
                      color={isCurrent ? '#27AE60' : '#666'}
                    />
                    <Text style={styles.reqText}>{req}</Text>
                  </View>
                ))}
              </View>

              {!isCurrent && (
                <TouchableOpacity
                  style={[styles.upgradeButton, !isNext && styles.disabledButton]}
                  disabled={!isNext}
                  onPress={() => handleUpgrade(tier.level)}
                >
                  <Text style={[styles.upgradeButtonText, !isNext && styles.disabledButtonText]}>
                    {isNext ? 'Upgrade to ' + tier.name : 'Complete Previous Tier'}
                  </Text>
                  {isNext && <Ionicons name="arrow-forward" size={16} color="#fff" />}
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

export default TiersScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20, paddingBottom: 40 },
  introSection: { marginBottom: 24 },
  introTitle: { fontSize: 24, fontWeight: 'bold', color: '#3A2639', marginBottom: 8 },
  introSubtitle: { fontSize: 14, color: '#666', lineHeight: 20 },
  tierCard: { backgroundColor: '#fff', borderRadius: 20, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: '#E0E0E0', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  currentTierCard: { borderColor: '#3A2639', borderWidth: 2, backgroundColor: '#FDF8FC' },
  tierHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  iconContainer: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  activeIcon: { backgroundColor: '#3A2639' },
  inactiveIcon: { backgroundColor: '#F0F0F0' },
  tierTitleContainer: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tierName: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },
  currentBadge: { backgroundColor: '#E5FFE5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  currentBadgeText: { color: '#27AE60', fontSize: 12, fontWeight: 'bold' },
  limitsContainer: { backgroundColor: '#F7F9F9', borderRadius: 12, padding: 16, marginBottom: 20 },
  limitItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  limitLabel: { fontSize: 13, color: '#666' },
  limitValue: { fontSize: 14, fontWeight: 'bold', color: '#3A2639' },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 12 },
  requirementsContainer: { marginBottom: 20 },
  reqTitle: { fontSize: 14, fontWeight: '600', color: '#3A2639', marginBottom: 8 },
  reqItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 8 },
  reqText: { fontSize: 14, color: '#666' },
  upgradeButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12, gap: 8 },
  upgradeButtonText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  disabledButton: { backgroundColor: '#F0F0F0' },
  disabledButtonText: { color: '#999' },
});