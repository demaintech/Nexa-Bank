import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const REFERRAL_HISTORY = [
  { id: '1', user: 'Sarah Jones', status: 'Completed', date: '2 mins ago', reward: '₦500' },
  { id: '2', user: 'Mike Brown', status: 'Pending', date: '1 hour ago', reward: '₦0' },
  { id: '3', user: 'David Wilson', status: 'Completed', date: 'Yesterday', reward: '₦500' },
  { id: '4', user: 'Emily Davis', status: 'Completed', date: '2 days ago', reward: '₦500' },
];

const ReferralsScreen = () => {
  const [referralCode] = useState('ALEX2026');
  const [totalEarned] = useState('12,500');
  const [referralCount] = useState(25);

  const handleCopy = () => {
    Alert.alert('Copied', 'Referral code copied to clipboard!');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join Nexa Pay with my code ${referralCode} and get ₦500! Download now: https://nexapay.com/download`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Refer & Earn</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
            <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="gift-outline" size={60} color="#3A2639" />
            </View>
            <Text style={styles.heroTitle}>Invite friends, get ₦500</Text>
            <Text style={styles.heroSubtitle}>
                Share your code with friends and earn ₦500 when they complete their first transaction.
            </Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
            <View style={styles.statCard}>
                <Text style={styles.statLabel}>Total Earned</Text>
                <Text style={styles.statValue}>₦{totalEarned}</Text>
            </View>
            <View style={styles.statCard}>
                <Text style={styles.statLabel}>Referrals</Text>
                <Text style={styles.statValue}>{referralCount}</Text>
            </View>
        </View>

        {/* Referral Code */}
        <View style={styles.codeSection}>
            <Text style={styles.codeLabel}>Your Referral Code</Text>
            <TouchableOpacity style={styles.codeContainer} onPress={handleCopy}>
                <Text style={styles.codeText}>{referralCode}</Text>
                <View style={styles.copyButton}>
                    <Ionicons name="copy-outline" size={20} color="#3A2639" />
                    <Text style={styles.copyText}>Copy</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
                <Text style={styles.shareButtonText}>Share Link</Text>
                <Ionicons name="share-social-outline" size={20} color="#fff" />
            </TouchableOpacity>
        </View>

        {/* How it works */}
        <View style={styles.stepsSection}>
            <Text style={styles.sectionTitle}>How it works</Text>
            <View style={styles.stepItem}>
                <View style={styles.stepNumber}><Text style={styles.stepNumberText}>1</Text></View>
                <View style={styles.stepContent}>
                    <Text style={styles.stepTitle}>Invite Friends</Text>
                    <Text style={styles.stepDesc}>Share your referral link or code with friends.</Text>
                </View>
            </View>
            <View style={styles.stepLine} />
            <View style={styles.stepItem}>
                <View style={styles.stepNumber}><Text style={styles.stepNumberText}>2</Text></View>
                <View style={styles.stepContent}>
                    <Text style={styles.stepTitle}>They Register</Text>
                    <Text style={styles.stepDesc}>They sign up using your code and verify account.</Text>
                </View>
            </View>
            <View style={styles.stepLine} />
            <View style={styles.stepItem}>
                <View style={styles.stepNumber}><Text style={styles.stepNumberText}>3</Text></View>
                <View style={styles.stepContent}>
                    <Text style={styles.stepTitle}>You Earn</Text>
                    <Text style={styles.stepDesc}>You get ₦500 once they make a transaction.</Text>
                </View>
            </View>
        </View>

        {/* Recent Referrals */}
        <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Recent Referrals</Text>
            {REFERRAL_HISTORY.map((item) => (
                <View key={item.id} style={styles.historyItem}>
                    <View style={styles.historyLeft}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>{item.user.charAt(0)}</Text>
                        </View>
                        <View>
                            <Text style={styles.historyName}>{item.user}</Text>
                            <Text style={styles.historyDate}>{item.date}</Text>
                        </View>
                    </View>
                    <View style={styles.historyRight}>
                        <Text style={[styles.historyReward, item.status === 'Pending' && styles.pendingReward]}>
                            {item.status === 'Pending' ? 'Pending' : `+${item.reward}`}
                        </Text>
                    </View>
                </View>
            ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default ReferralsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  
  heroSection: { alignItems: 'center', marginBottom: 30 },
  iconContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#F2D9EE', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#3A2639', marginBottom: 8, textAlign: 'center' },
  heroSubtitle: { fontSize: 14, color: '#666', textAlign: 'center', paddingHorizontal: 20, lineHeight: 20 },

  statsContainer: { flexDirection: 'row', gap: 16, marginBottom: 30 },
  statCard: { flex: 1, backgroundColor: '#F7F9F9', padding: 16, borderRadius: 16, alignItems: 'center' },
  statLabel: { fontSize: 12, color: '#666', marginBottom: 4 },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },

  codeSection: { marginBottom: 30 },
  codeLabel: { fontSize: 14, fontWeight: '600', color: '#3A2639', marginBottom: 12 },
  codeContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderWidth: 1, borderColor: '#3A2639', borderStyle: 'dashed', borderRadius: 12, padding: 16, marginBottom: 16 },
  codeText: { fontSize: 20, fontWeight: 'bold', color: '#3A2639', letterSpacing: 2 },
  copyButton: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#F2D9EE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  copyText: { fontSize: 12, fontWeight: '600', color: '#3A2639' },
  shareButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 16, gap: 8 },
  shareButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  stepsSection: { marginBottom: 30 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639', marginBottom: 16 },
  stepItem: { flexDirection: 'row', gap: 16 },
  stepNumber: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#3A2639', justifyContent: 'center', alignItems: 'center', zIndex: 1 },
  stepNumberText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  stepContent: { flex: 1 },
  stepTitle: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 4 },
  stepDesc: { fontSize: 13, color: '#666', lineHeight: 18 },
  stepLine: { width: 2, height: 24, backgroundColor: '#E0E0E0', marginLeft: 13, marginVertical: 4 },

  historySection: { marginBottom: 20 },
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  historyLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F7F9F9', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: '#3A2639' },
  historyName: { fontSize: 15, fontWeight: '600', color: '#3A2639' },
  historyDate: { fontSize: 12, color: '#999' },
  historyRight: { alignItems: 'flex-end' },
  historyReward: { fontSize: 15, fontWeight: 'bold', color: '#27AE60' },
  pendingReward: { color: '#F2994A', fontSize: 13 },
});