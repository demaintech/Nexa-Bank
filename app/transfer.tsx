import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BANKS = ['Access Bank', 'GTBank', 'Zenith Bank', 'UBA', 'First Bank'];

export default function TransferScreen() {
  const { amount } = useLocalSearchParams();
  const [accountNum, setAccountNum] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [showBankList, setShowBankList] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [loadingName, setLoadingName] = useState(false);

  // Simulate fetching account name
  useEffect(() => {
    if (accountNum.length === 10 && selectedBank) {
      setLoadingName(true);
      setTimeout(() => {
        setRecipientName('Alex Williams');
        setLoadingName(false);
      }, 1500);
    } else {
      setRecipientName('');
    }
  }, [accountNum, selectedBank]);

  const handleProceed = () => {
    router.push({
      pathname: '/pin',
      params: { amount, recipient: recipientName, bank: selectedBank },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recipient Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Sending</Text>
          <Text style={styles.summaryAmount}>₦{Number(amount).toLocaleString()}</Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Account Number</Text>
          <TextInput
            style={styles.input}
            placeholder="0123456789"
            keyboardType="numeric"
            maxLength={10}
            value={accountNum}
            onChangeText={setAccountNum}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Bank</Text>
          <TouchableOpacity
            style={styles.selectInput}
            onPress={() => setShowBankList(!showBankList)}
          >
            <Text style={selectedBank ? styles.inputText : styles.placeholderText}>
              {selectedBank || 'Select Bank'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
          
          {showBankList && (
            <View style={styles.dropdown}>
              {BANKS.map((bank) => (
                <TouchableOpacity
                  key={bank}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setSelectedBank(bank);
                    setShowBankList(false);
                  }}
                >
                  <Text style={styles.bankText}>{bank}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {loadingName && <ActivityIndicator size="small" color="#3A2639" style={{ marginTop: 20 }} />}
        
        {recipientName ? (
          <View style={styles.recipientCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{recipientName.charAt(0)}</Text>
            </View>
            <Text style={styles.recipientName}>{recipientName}</Text>
            <Ionicons name="checkmark-circle" size={20} color="green" />
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.btn, (!recipientName || !accountNum) && styles.btnDisabled]}
          disabled={!recipientName || !accountNum}
          onPress={handleProceed}
        >
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  summaryCard: { backgroundColor: '#F2D9EE', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 30 },
  summaryLabel: { color: '#3A2639', marginBottom: 5, fontSize: 15 },
  summaryAmount: { fontSize: 24, fontWeight: 'bold', color: '#3A2639' },
  formGroup: { marginBottom: 20 },
  label: { fontSize: 14, color: '#666', marginBottom: 8, fontWeight: '500' },
  input: { backgroundColor: '#F7F9F9', padding: 16, borderRadius: 12, fontSize: 16, color: '#3A2639' },
  selectInput: { backgroundColor: '#F7F9F9', padding: 16, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  inputText: { fontSize: 16, color: '#3A2639' },
  placeholderText: { fontSize: 16, color: '#999' },
  dropdown: { marginTop: 5, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#eee', overflow: 'hidden' },
  dropdownItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  bankText: { fontSize: 16, color: '#3A2639' },
  recipientCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E5FFE5', padding: 12, borderRadius: 12, gap: 12, marginTop: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#3A2639', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  recipientName: { fontSize: 16, fontWeight: '600', color: '#3A2639', flex: 1 },
  footer: { padding: 20 },
  btn: { backgroundColor: '#3A2639', padding: 18, borderRadius: 16, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#ccc' },
  btnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});