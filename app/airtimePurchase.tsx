import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height } = Dimensions.get('window');

const PROVIDERS = [
  { id: 'mtn', name: 'MTN', color: '#FFCC00', textColor: '#000' },
  { id: 'airtel', name: 'Airtel', color: '#E60000', textColor: '#fff' },
  { id: 'glo', name: 'Glo', color: '#00C300', textColor: '#fff' },
  { id: '9mobile', name: '9mobile', color: '#006400', textColor: '#fff' },
];

const AMOUNTS = ['100', '200', '500', '1000', '2000', '5000'];

const AirtimePurchase = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedProvider, setSelectedProvider] = useState(PROVIDERS[0]);
  const [amount, setAmount] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleSelectAmount = (val: string) => {
    setAmount(val);
  };

  const handleProceed = () => {
    if (!phoneNumber || !amount) return;
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    setShowConfirmModal(false);
    // Navigate to PIN screen for authentication
    router.push({
      pathname: '/pin',
      params: {
        amount: amount,
        recipient: `${selectedProvider.name} - ${phoneNumber}`,
        bank: 'Wallet', // Displayed as "Bank" in receipt, effectively "Source"
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buy Airtime</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          
          {/* Network Provider */}
          <Text style={styles.sectionTitle}>Select Network</Text>
          <View style={styles.providersContainer}>
            {PROVIDERS.map((provider) => (
              <TouchableOpacity
                key={provider.id}
                style={[
                  styles.providerItem,
                  selectedProvider.id === provider.id && styles.selectedProviderItem,
                  { borderColor: selectedProvider.id === provider.id ? '#3A2639' : 'transparent' }
                ]}
                onPress={() => setSelectedProvider(provider)}
              >
                <View style={[styles.providerLogo, { backgroundColor: provider.color }]}>
                  <Text style={[styles.providerText, { color: provider.textColor }]}>{provider.name}</Text>
                </View>
                {selectedProvider.id === provider.id && (
                  <View style={styles.checkmark}>
                    <Ionicons name="checkmark-circle" size={20} color="#3A2639" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Phone Number */}
          <Text style={styles.sectionTitle}>Phone Number</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="0801 234 5678"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              maxLength={11}
            />
            <TouchableOpacity>
              <MaterialCommunityIcons name="contacts" size={24} color="#3A2639" />
            </TouchableOpacity>
          </View>

          {/* Amount */}
          <Text style={styles.sectionTitle}>Amount</Text>
          <View style={styles.amountsGrid}>
            {AMOUNTS.map((amt) => (
              <TouchableOpacity
                key={amt}
                style={[
                  styles.amountItem,
                  amount === amt && styles.selectedAmountItem
                ]}
                onPress={() => handleSelectAmount(amt)}
              >
                <Text style={[
                  styles.amountText,
                  amount === amt && styles.selectedAmountText
                ]}>₦{amt}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.customAmountContainer}>
             <Text style={styles.currencyPrefix}>₦</Text>
             <TextInput
                style={styles.customAmountInput}
                placeholder="Enter amount"
                placeholderTextColor="#999"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
             />
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.proceedButton, (!phoneNumber || !amount) && styles.disabledButton]}
          onPress={handleProceed}
          disabled={!phoneNumber || !amount}
        >
          <Text style={styles.proceedButtonText}>Proceed</Text>
        </TouchableOpacity>
      </View>

      {/* Confirmation Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showConfirmModal}
        onRequestClose={() => setShowConfirmModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Confirm Transaction</Text>
              <TouchableOpacity onPress={() => setShowConfirmModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>

            <View style={styles.summaryContainer}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Network</Text>
                <Text style={styles.summaryValue}>{selectedProvider.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Phone Number</Text>
                <Text style={styles.summaryValue}>{phoneNumber}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount</Text>
                <Text style={styles.summaryValue}>₦{Number(amount).toLocaleString()}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Payment Method</Text>
                <Text style={styles.summaryValue}>Wallet (₦80,000.00)</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>Pay ₦{Number(amount).toLocaleString()}</Text>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

export default AirtimePurchase;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 12, marginTop: 8 },
  providersContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  providerItem: { alignItems: 'center', position: 'relative', padding: 4, borderWidth: 2, borderColor: 'transparent', borderRadius: 12 },
  selectedProviderItem: { borderColor: '#3A2639' },
  providerLogo: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  providerText: { fontWeight: 'bold', fontSize: 12 },
  checkmark: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#fff', borderRadius: 10 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 56, marginBottom: 24 },
  input: { flex: 1, fontSize: 16, color: '#3A2639' },
  amountsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  amountItem: { width: '30%', paddingVertical: 12, borderRadius: 12, backgroundColor: '#F7F9F9', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent' },
  selectedAmountItem: { backgroundColor: '#3A2639', borderColor: '#3A2639' },
  amountText: { fontSize: 16, fontWeight: '600', color: '#3A2639' },
  selectedAmountText: { color: '#fff' },
  customAmountContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 56 },
  currencyPrefix: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginRight: 8 },
  customAmountInput: { flex: 1, fontSize: 16, color: '#3A2639' },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  proceedButton: { backgroundColor: '#3A2639', paddingVertical: 18, borderRadius: 16, alignItems: 'center' },
  disabledButton: { backgroundColor: '#ccc' },
  proceedButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, minHeight: height * 0.4 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },
  summaryContainer: { backgroundColor: '#F7F9F9', borderRadius: 16, padding: 20, marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  summaryLabel: { color: '#666', fontSize: 14 },
  summaryValue: { color: '#3A2639', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  confirmButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8 },
  confirmButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});