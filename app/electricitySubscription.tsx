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

const DISCOS = [
  { id: 'ikedc', name: 'Ikeja Electric', location: 'Lagos', color: '#F44336' },
  { id: 'ekedc', name: 'Eko Electric', location: 'Lagos', color: '#2196F3' },
  { id: 'aedc', name: 'Abuja Electric', location: 'Abuja', color: '#4CAF50' },
  { id: 'ibedc', name: 'Ibadan Electric', location: 'Ibadan', color: '#FF9800' },
  { id: 'eedc', name: 'Enugu Electric', location: 'Enugu', color: '#9C27B0' },
  { id: 'phed', name: 'Port Harcourt Electric', location: 'Port Harcourt', color: '#00BCD4' },
  { id: 'kedco', name: 'Kano Electric', location: 'Kano', color: '#795548' },
  { id: 'kaedco', name: 'Kaduna Electric', location: 'Kaduna', color: '#607D8B' },
  { id: 'jed', name: 'Jos Electric', location: 'Jos', color: '#E91E63' },
];

const METER_TYPES = ['Prepaid', 'Postpaid'];

const ElectricitySubscription = () => {
  const [meterNumber, setMeterNumber] = useState('');
  const [selectedDisco, setSelectedDisco] = useState(DISCOS[0]);
  const [meterType, setMeterType] = useState(METER_TYPES[0]);
  const [amount, setAmount] = useState('');
  const [showDiscoModal, setShowDiscoModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleProceed = () => {
    if (!meterNumber || !amount) return;
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    setShowConfirmModal(false);
    router.push({
      pathname: '/pin',
      params: {
        amount: amount.replace(',', ''),
        recipient: `${selectedDisco.name} (${meterType}) - ${meterNumber}`,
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
        <Text style={styles.headerTitle}>Electricity Bill</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          
          {/* Disco Selection */}
          <Text style={styles.sectionTitle}>Select Distribution Company</Text>
          <TouchableOpacity 
            style={styles.selectInput} 
            onPress={() => setShowDiscoModal(true)}
          >
            <View style={styles.selectedDiscoContainer}>
                <View style={[styles.discoIcon, { backgroundColor: selectedDisco.color }]}>
                    <Text style={styles.discoIconText}>{selectedDisco.name.charAt(0)}</Text>
                </View>
                <Text style={styles.selectInputText}>{selectedDisco.name}</Text>
            </View>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>

          {/* Meter Type */}
          <Text style={styles.sectionTitle}>Meter Type</Text>
          <View style={styles.meterTypeContainer}>
            {METER_TYPES.map((type) => (
                <TouchableOpacity
                    key={type}
                    style={[
                        styles.meterTypeOption,
                        meterType === type && styles.meterTypeOptionSelected
                    ]}
                    onPress={() => setMeterType(type)}
                >
                    <Text style={[
                        styles.meterTypeText,
                        meterType === type && styles.meterTypeTextSelected
                    ]}>{type}</Text>
                </TouchableOpacity>
            ))}
          </View>

          {/* Meter Number */}
          <Text style={styles.sectionTitle}>Meter Number</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter Meter Number"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={meterNumber}
              onChangeText={setMeterNumber}
              maxLength={20}
            />
            <TouchableOpacity>
              <MaterialCommunityIcons name="numeric" size={24} color="#3A2639" />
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
          style={[styles.proceedButton, (!meterNumber || !amount) && styles.disabledButton]}
          onPress={handleProceed}
          disabled={!meterNumber || !amount}
        >
          <Text style={styles.proceedButtonText}>Proceed</Text>
        </TouchableOpacity>
      </View>

      {/* Disco Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showDiscoModal}
        onRequestClose={() => setShowDiscoModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Provider</Text>
              <TouchableOpacity onPress={() => setShowDiscoModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={DISCOS}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.discoItem}
                  onPress={() => {
                    setSelectedDisco(item);
                    setShowDiscoModal(false);
                  }}
                >
                  <View style={styles.discoItemLeft}>
                    <View style={[styles.discoIconSmall, { backgroundColor: item.color }]}>
                        <Text style={styles.discoIconTextSmall}>{item.name.charAt(0)}</Text>
                    </View>
                    <View>
                        <Text style={styles.discoName}>{item.name}</Text>
                        <Text style={styles.discoLocation}>{item.location}</Text>
                    </View>
                  </View>
                  {selectedDisco.id === item.id && (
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
                <Text style={styles.summaryValue}>{selectedDisco.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Meter Type</Text>
                <Text style={styles.summaryValue}>{meterType}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Meter Number</Text>
                <Text style={styles.summaryValue}>{meterNumber}</Text>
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

export default ElectricitySubscription;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 12, marginTop: 8 },
  
  selectInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 64 },
  selectedDiscoContainer: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  discoIcon: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  discoIconText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  selectInputText: { fontSize: 16, color: '#3A2639', fontWeight: '600' },

  meterTypeContainer: { flexDirection: 'row', backgroundColor: '#F7F9F9', padding: 4, borderRadius: 12, marginBottom: 24 },
  meterTypeOption: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 10 },
  meterTypeOptionSelected: { backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  meterTypeText: { color: '#666', fontWeight: '500' },
  meterTypeTextSelected: { color: '#3A2639', fontWeight: 'bold' },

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
  
  discoItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  discoItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  discoIconSmall: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  discoIconTextSmall: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  discoName: { fontSize: 16, fontWeight: '600', color: '#3A2639' },
  discoLocation: { fontSize: 12, color: '#666' },

  summaryContainer: { backgroundColor: '#F7F9F9', borderRadius: 16, padding: 20, marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  summaryLabel: { color: '#666', fontSize: 14 },
  summaryValue: { color: '#3A2639', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  confirmButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8 },
  confirmButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});