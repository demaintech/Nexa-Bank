import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React, { useRef } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { captureRef } from 'react-native-view-shot';

const TransactionReceipt = () => {
  const params = useLocalSearchParams();
  const viewRef = useRef<View>(null);

  // Default values for preview if params are missing
  const {
    amount = '5,000.00',
    date = new Date().toLocaleString(),
    reference = 'NEX-8293029302',
    senderName = 'Alex Williams',
    senderBank = 'Nexa Bank',
    senderAccount = '8012345678',
    recipientName = 'Sarah Jones',
    recipientBank = 'GTBank',
    recipientAccount = '0123456789',
    status = 'Successful',
    type = 'Transfer'
  } = params;

  const handleShare = async () => {
    try {
      const uri = await captureRef(viewRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });
      await Sharing.shareAsync(uri);
    } catch (error) {
      console.error('Error sharing receipt:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <Ionicons name="close" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction Receipt</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.receiptContainer} ref={viewRef} collapsable={false}>
          {/* Receipt Header */}
          <View style={styles.receiptHeader}>
            <View style={styles.logoContainer}>
                <Ionicons name="wallet" size={24} color="#fff" />
            </View>
            <Text style={styles.appName}>Nexa Pay</Text>
          </View>

          <View style={styles.statusContainer}>
            <Ionicons name="checkmark-circle" size={48} color="#27AE60" />
            <Text style={styles.statusText}>Transaction {status}</Text>
            <Text style={styles.amountText}>- ₦{Number(amount).toLocaleString()}</Text>
            <Text style={styles.dateText}>{date}</Text>
          </View>

          <View style={styles.divider} />

          {/* Transaction Details */}
          <View style={styles.detailsSection}>
            <View style={styles.row}>
                <Text style={styles.label}>Transaction Type</Text>
                <Text style={styles.value}>{type}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Reference</Text>
                <Text style={styles.value}>{reference}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Sender Details */}
          <View style={styles.detailsSection}>
            <Text style={styles.sectionHeader}>Sender Details</Text>
            <View style={styles.row}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>{senderName}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Bank</Text>
                <Text style={styles.value}>{senderBank}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Account Number</Text>
                <Text style={styles.value}>{senderAccount}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Beneficiary Details */}
          <View style={styles.detailsSection}>
            <Text style={styles.sectionHeader}>Beneficiary Details</Text>
            <View style={styles.row}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>{recipientName}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Bank</Text>
                <Text style={styles.value}>{recipientBank}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Account Number</Text>
                <Text style={styles.value}>{recipientAccount}</Text>
            </View>
          </View>

          <View style={styles.receiptFooter}>
            <Text style={styles.footerText}>Support: help@nexapay.com</Text>
            <Text style={styles.footerText}>Generated on {new Date().toLocaleDateString()}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Text style={styles.shareButtonText}>Share Receipt</Text>
            <Ionicons name="share-social" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default TransactionReceipt;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F2' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#fff' },
  closeButton: { padding: 8, borderRadius: 20, backgroundColor: '#F7F9F9' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  receiptContainer: { backgroundColor: '#fff', borderRadius: 10, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  receiptHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 24, gap: 8 },
  logoContainer: { width: 32, height: 32, borderRadius: 8, backgroundColor: '#3A2639', justifyContent: 'center', alignItems: 'center' },
  appName: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },
  statusContainer: { alignItems: 'center', marginBottom: 24 },
  statusText: { fontSize: 16, fontWeight: '600', color: '#27AE60', marginTop: 8, marginBottom: 4 },
  amountText: { fontSize: 32, fontWeight: 'bold', color: '#3A2639', marginBottom: 4 },
  dateText: { fontSize: 14, color: '#666' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 16, width: '100%' },
  detailsSection: { gap: 12 },
  sectionHeader: { fontSize: 14, fontWeight: '600', color: '#999', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 14, color: '#666' },
  value: { fontSize: 14, fontWeight: '600', color: '#3A2639', textAlign: 'right', flex: 1, marginLeft: 16 },
  receiptFooter: { marginTop: 24, alignItems: 'center', gap: 4 },
  footerText: { fontSize: 12, color: '#999' },
  bottomActions: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  shareButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 16, gap: 8 },
  shareButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});