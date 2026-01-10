import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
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
  { id: 'bet9ja', name: 'Bet9ja', color: '#006400', textColor: '#fff' },
  { id: 'sportybet', name: 'SportyBet', color: '#E31C23', textColor: '#fff' },
  { id: '1xbet', name: '1xBet', color: '#0055A5', textColor: '#fff' },
  { id: 'betking', name: 'BetKing', color: '#FFCC00', textColor: '#000' },
  { id: 'merrybet', name: 'Merrybet', color: '#FF6600', textColor: '#fff' },
  { id: 'nairabet', name: 'NairaBet', color: '#008000', textColor: '#fff' },
];

const BettingScreen = () => {
  const [customerId, setCustomerId] = useState('');
  const [selectedProvider, setSelectedProvider] = useState(PROVIDERS[0]);
  const [amount, setAmount] = useState('');
  const [showProviderModal, setShowProviderModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleProceed = () => {
    if (!customerId || !amount) return;
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    setShowConfirmModal(false);
    router.push({
      pathname: '/pin',
      params: {
        amount: amount.replace(',', ''),
        recipient: `${selectedProvider.name} - ${customerId}`,
        bank: 'Wallet',
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Betting Top-up</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          
          {/* Provider Selection */}
          <Text style={styles.sectionTitle}>Select Provider</Text>
          <TouchableOpacity 
            style={styles.selectInput} 
            onPress={() => setShowProviderModal(true)}
          >
            <View style={styles.selectedProviderContainer}>
                <View style={[styles.providerIcon, { backgroundColor: selectedProvider.color }]}>
                    <Text style={[styles.providerIconText, { color: selectedProvider.textColor }]}>{selectedProvider.name.charAt(0)}</Text>
                </View>
                <Text style={styles.selectInputText}>{selectedProvider.name}</Text>
            </View>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>

          {/* Customer ID */}
          <Text style={styles.sectionTitle}>User ID</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter User ID"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={customerId}
              onChangeText={setCustomerId}
            />
            <TouchableOpacity>
              <MaterialCommunityIcons name="account" size={24} color="#3A2639" />
            </TouchableOpacity>
          </View>

          {/* Amount */}
          <Text style={styles.sectionTitle}>Amount</Text>
          <View style={styles.amountInputContainer}>
             <Text style={styles.currencyPrefix}>₦</Text>
             <TextInput
                style={styles.amountInput}
                placeholder="0.00"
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
          style={[styles.proceedButton, (!customerId || !amount) && styles.disabledButton]}
          onPress={handleProceed}
          disabled={!customerId || !amount}
        >
          <Text style={styles.proceedButtonText}>Proceed</Text>
        </TouchableOpacity>
      </View>

      {/* Provider Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showProviderModal}
        onRequestClose={() => setShowProviderModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Provider</Text>
              <TouchableOpacity onPress={() => setShowProviderModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={PROVIDERS}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.providerItem}
                  onPress={() => {
                    setSelectedProvider(item);
                    setShowProviderModal(false);
                  }}
                >
                  <View style={styles.providerItemLeft}>
                    <View style={[styles.providerIconSmall, { backgroundColor: item.color }]}>
                        <Text style={[styles.providerIconTextSmall, { color: item.textColor }]}>{item.name.charAt(0)}</Text>
                    </View>
                    <Text style={styles.providerName}>{item.name}</Text>
                  </View>
                  {selectedProvider.id === item.id && (
                    <Ionicons name="checkmark-circle" size={24} color="#3A2639" />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>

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
                <Text style={styles.summaryLabel}>Provider</Text>
                <Text style={styles.summaryValue}>{selectedProvider.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>User ID</Text>
                <Text style={styles.summaryValue}>{customerId}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount</Text>
                <Text style={styles.summaryValue}>₦{Number(amount).toLocaleString()}</Text>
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

export default BettingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 12, marginTop: 8 },
  
  selectInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 64 },
  selectedProviderContainer: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  providerIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  providerIconText: { fontWeight: 'bold', fontSize: 18 },
  selectInputText: { fontSize: 16, color: '#3A2639', fontWeight: '600' },

  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 56, marginBottom: 24 },
  input: { flex: 1, fontSize: 16, color: '#3A2639' },

  amountInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 56 },
  currencyPrefix: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginRight: 8 },
  amountInput: { flex: 1, fontSize: 16, color: '#3A2639' },

  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  proceedButton: { backgroundColor: '#3A2639', paddingVertical: 18, borderRadius: 16, alignItems: 'center' },
  disabledButton: { backgroundColor: '#ccc' },
  proceedButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: height * 0.7 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },
  
  providerItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  providerItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  providerIconSmall: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  providerIconTextSmall: { fontWeight: 'bold', fontSize: 14 },
  providerName: { fontSize: 16, fontWeight: '600', color: '#3A2639' },

  summaryContainer: { backgroundColor: '#F7F9F9', borderRadius: 16, padding: 20, marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  summaryLabel: { color: '#666', fontSize: 14 },
  summaryValue: { color: '#3A2639', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  confirmButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8 },
  confirmButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});