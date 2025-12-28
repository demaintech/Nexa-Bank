import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ReceiptScreen() {
  const { amount, recipient, bank } = useLocalSearchParams();

  const handleViewReceipt = () => {
    router.push({
      pathname: '/transactionReceipt',
      params: {
        amount,
        recipientName: recipient,
        recipientBank: bank,
        date: new Date().toLocaleString(),
        reference: `REF-${Math.floor(Math.random() * 1000000)}`,
        status: 'Successful',
        type: 'Transfer'
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Receipt</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="checkmark" size={50} color="white" />
        </View>
        
        <Text style={styles.successText}>Transfer Successful!</Text>
        <Text style={styles.amountText}>₦{Number(amount).toLocaleString()}</Text>

        <View style={styles.detailsCard}>
          <View style={styles.row}>
            <Text style={styles.label}>Recipient</Text>
            <Text style={styles.value}>{recipient}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Bank</Text>
            <Text style={styles.value}>{bank}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{new Date().toLocaleDateString()}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Reference</Text>
            <Text style={styles.value}>#REF-{Math.floor(Math.random() * 1000000)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.btn} 
          onPress={() => router.dismissAll()}
        >
          <Text style={styles.btnText}>Done</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryBtn} onPress={handleViewReceipt}>
          <Text style={styles.secondaryBtnText}>View Receipt</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { flex: 1, alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  iconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#27AE60', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  successText: { fontSize: 20, fontWeight: 'bold', color: '#3A2639', marginBottom: 10 },
  amountText: { fontSize: 36, fontWeight: 'bold', color: '#3A2639', marginBottom: 40 },
  detailsCard: { width: '100%', backgroundColor: '#F7F9F9', borderRadius: 16, padding: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  label: { color: '#666', fontSize: 14 },
  value: { color: '#3A2639', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  footer: { padding: 20, gap: 15 },
  btn: { backgroundColor: '#3A2639', padding: 18, borderRadius: 16, alignItems: 'center' },
  btnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  secondaryBtn: { padding: 18, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: '#3A2639' },
  secondaryBtnText: { color: '#3A2639', fontSize: 18, fontWeight: 'bold' },
});