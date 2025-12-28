import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TransactionItem = () => {
  const params = useLocalSearchParams();
  
  const {
    amount = '0',
    date = 'N/A',
    status = 'Success',
    type = 'Debit',
    name = 'Unknown', // recipient or sender name
    description = 'Transaction',
    reference = 'REF-000000',
  } = params;

  const isCredit = type === 'Credit' || type === 'receive';
  const displayAmount = Number(amount).toLocaleString();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction Details</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.mainInfo}>
            <View style={[styles.iconContainer, { backgroundColor: isCredit ? '#E5FFE5' : '#FFE5E5' }]}>
                <MaterialCommunityIcons 
                    name={isCredit ? "arrow-bottom-left" : "arrow-top-right"} 
                    size={32} 
                    color={isCredit ? "#27AE60" : "#EB5757"} 
                />
            </View>
            <Text style={[styles.amount, { color: isCredit ? "#27AE60" : "#EB5757" }]}>
                {isCredit ? '+' : '-'}₦{displayAmount}
            </Text>
            <Text style={styles.status}>{status}</Text>
            <Text style={styles.date}>{date}</Text>
        </View>

        <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Transaction Type</Text>
                <Text style={styles.detailValue}>{isCredit ? 'Credit' : 'Debit'}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{isCredit ? 'Sender' : 'Recipient'}</Text>
                <Text style={styles.detailValue}>{name}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Reference</Text>
                <Text style={styles.detailValue}>{reference}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Description</Text>
                <Text style={styles.detailValue}>{description}</Text>
            </View>
        </View>

        <TouchableOpacity 
            style={styles.receiptButton}
            onPress={() => router.push({
                pathname: '/transactionReceipt',
                params: {
                    amount,
                    date,
                    status,
                    type: isCredit ? 'Credit' : 'Debit',
                    recipientName: !isCredit ? name : 'Me',
                    senderName: isCredit ? name : 'Me',
                    reference
                }
            })}
        >
            <Text style={styles.receiptButtonText}>View Receipt</Text>
            <Ionicons name="receipt-outline" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.helpButton}>
            <Text style={styles.helpButtonText}>Report an Issue</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

export default TransactionItem;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20, alignItems: 'center' },
  mainInfo: { alignItems: 'center', marginBottom: 32 },
  iconContainer: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  amount: { fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  status: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 4, backgroundColor: '#F7F9F9', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  date: { fontSize: 14, color: '#666' },
  detailsCard: { width: '100%', backgroundColor: '#F7F9F9', borderRadius: 20, padding: 20, marginBottom: 24 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  detailLabel: { fontSize: 14, color: '#666' },
  detailValue: { fontSize: 14, fontWeight: '600', color: '#3A2639', flex: 1, textAlign: 'right', marginLeft: 16 },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  receiptButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3A2639', width: '100%', paddingVertical: 16, borderRadius: 16, gap: 8, marginBottom: 16 },
  receiptButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  helpButton: { paddingVertical: 12 },
  helpButtonText: { color: '#F44336', fontSize: 16, fontWeight: '600' },
});