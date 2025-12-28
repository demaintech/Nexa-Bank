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
  { id: 'dstv', name: 'DSTV', color: '#007CC2', textColor: '#fff' },
  { id: 'gotv', name: 'GOtv', color: '#6CB43F', textColor: '#fff' },
  { id: 'startimes', name: 'StarTimes', color: '#FF6600', textColor: '#fff' },
  { id: 'showmax', name: 'Showmax', color: '#FF005A', textColor: '#fff' },
];

const PACKAGES = {
  dstv: [
    { id: '1', name: 'DSTV Padi', price: '2,500' },
    { id: '2', name: 'DSTV Yanga', price: '4,200' },
    { id: '3', name: 'DSTV Confam', price: '7,400' },
    { id: '4', name: 'DSTV Compact', price: '12,500' },
    { id: '5', name: 'DSTV Compact Plus', price: '19,800' },
    { id: '6', name: 'DSTV Premium', price: '29,500' },
  ],
  gotv: [
    { id: '1', name: 'GOtv Smallie', price: '1,300' },
    { id: '2', name: 'GOtv Jinja', price: '2,700' },
    { id: '3', name: 'GOtv Jolli', price: '3,950' },
    { id: '4', name: 'GOtv Max', price: '5,700' },
    { id: '5', name: 'GOtv Supa', price: '7,600' },
  ],
  startimes: [
    { id: '1', name: 'Nova', price: '1,200' },
    { id: '2', name: 'Basic', price: '2,600' },
    { id: '3', name: 'Smart', price: '3,500' },
    { id: '4', name: 'Classic', price: '5,500' },
    { id: '5', name: 'Super', price: '7,000' },
  ],
  showmax: [
    { id: '1', name: 'Mobile Only', price: '1,200' },
    { id: '2', name: 'Standard', price: '2,900' },
    { id: '3', name: 'Pro Mobile', price: '3,200' },
    { id: '4', name: 'Pro', price: '6,300' },
  ],
};

const TvSubscription = () => {
  const [smartCardNumber, setSmartCardNumber] = useState('');
  const [selectedProvider, setSelectedProvider] = useState(PROVIDERS[0]);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleProceed = () => {
    if (!smartCardNumber || !selectedPackage) return;
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    setShowConfirmModal(false);
    router.push({
      pathname: '/pin',
      params: {
        amount: selectedPackage?.price.replace(',', ''),
        recipient: `${selectedProvider.name} ${selectedPackage?.name} - ${smartCardNumber}`,
        bank: 'Wallet',
      },
    });
  };

  const currentPackages = PACKAGES[selectedProvider.id as keyof typeof PACKAGES] || [];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>TV Subscription</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          
          {/* Provider Selection */}
          <Text style={styles.sectionTitle}>Select Provider</Text>
          <View style={styles.providersContainer}>
            {PROVIDERS.map((provider) => (
              <TouchableOpacity
                key={provider.id}
                style={[
                  styles.providerItem,
                  selectedProvider.id === provider.id && styles.selectedProviderItem,
                  { borderColor: selectedProvider.id === provider.id ? '#3A2639' : 'transparent' }
                ]}
                onPress={() => {
                    setSelectedProvider(provider);
                    setSelectedPackage(null);
                }}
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

          {/* Smart Card Number */}
          <Text style={styles.sectionTitle}>Smart Card / IUC Number</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter Smart Card Number"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={smartCardNumber}
              onChangeText={setSmartCardNumber}
              maxLength={11}
            />
            <TouchableOpacity>
              <MaterialCommunityIcons name="card-account-details-outline" size={24} color="#3A2639" />
            </TouchableOpacity>
          </View>

          {/* Package Selector */}
          <Text style={styles.sectionTitle}>Package</Text>
          <TouchableOpacity 
            style={styles.selectInput} 
            onPress={() => setShowPackageModal(true)}
          >
            <Text style={selectedPackage ? styles.selectInputText : styles.placeholderText}>
              {selectedPackage ? `${selectedPackage.name} - ₦${selectedPackage.price}` : 'Select Package'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.proceedButton, (!smartCardNumber || !selectedPackage) && styles.disabledButton]}
          onPress={handleProceed}
          disabled={!smartCardNumber || !selectedPackage}
        >
          <Text style={styles.proceedButtonText}>Proceed</Text>
        </TouchableOpacity>
      </View>

      {/* Package Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showPackageModal}
        onRequestClose={() => setShowPackageModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Package</Text>
              <TouchableOpacity onPress={() => setShowPackageModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={currentPackages}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.packageItem}
                  onPress={() => {
                    setSelectedPackage(item);
                    setShowPackageModal(false);
                  }}
                >
                  <Text style={styles.packageName}>{item.name}</Text>
                  <Text style={styles.packagePrice}>₦{item.price}</Text>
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
                <Text style={styles.summaryLabel}>Smart Card</Text>
                <Text style={styles.summaryValue}>{smartCardNumber}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Package</Text>
                <Text style={styles.summaryValue}>{selectedPackage?.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount</Text>
                <Text style={styles.summaryValue}>₦{selectedPackage?.price}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>Pay ₦{selectedPackage?.price}</Text>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

export default TvSubscription;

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
  providerText: { fontWeight: 'bold', fontSize: 10 },
  checkmark: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#fff', borderRadius: 10 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 56, marginBottom: 24 },
  input: { flex: 1, fontSize: 16, color: '#3A2639' },
  selectInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 56 },
  selectInputText: { fontSize: 16, color: '#3A2639', fontWeight: '500' },
  placeholderText: { fontSize: 16, color: '#999' },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  proceedButton: { backgroundColor: '#3A2639', paddingVertical: 18, borderRadius: 16, alignItems: 'center' },
  disabledButton: { backgroundColor: '#ccc' },
  proceedButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: height * 0.7 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },
  packageItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  packageName: { fontSize: 16, fontWeight: '600', color: '#3A2639' },
  packagePrice: { fontSize: 16, fontWeight: 'bold', color: '#3A2639' },
  summaryContainer: { backgroundColor: '#F7F9F9', borderRadius: 16, padding: 20, marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  summaryLabel: { color: '#666', fontSize: 14 },
  summaryValue: { color: '#3A2639', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  confirmButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8 },
  confirmButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});