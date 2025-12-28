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
  { id: 'mtn', name: 'MTN', color: '#FFCC00', textColor: '#000' },
  { id: 'airtel', name: 'Airtel', color: '#E60000', textColor: '#fff' },
  { id: 'glo', name: 'Glo', color: '#00C300', textColor: '#fff' },
  { id: '9mobile', name: '9mobile', color: '#006400', textColor: '#fff' },
];

const DATA_PLANS = [
  { id: '1', name: '100MB Daily', price: '100', duration: '1 Day' },
  { id: '2', name: '200MB 3-Day', price: '200', duration: '3 Days' },
  { id: '3', name: '1GB Weekly', price: '500', duration: '7 Days' },
  { id: '4', name: '2.5GB Monthly', price: '1,500', duration: '30 Days' },
  { id: '5', name: '5GB Monthly', price: '3,000', duration: '30 Days' },
  { id: '6', name: '10GB Monthly', price: '5,000', duration: '30 Days' },
  { id: '7', name: '20GB Monthly', price: '8,000', duration: '30 Days' },
  { id: '8', name: '40GB Monthly', price: '15,000', duration: '30 Days' },
];

const DataPurchase = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedProvider, setSelectedProvider] = useState(PROVIDERS[0]);
  const [selectedPlan, setSelectedPlan] = useState<typeof DATA_PLANS[0] | null>(null);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleProceed = () => {
    if (!phoneNumber || !selectedPlan) return;
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    setShowConfirmModal(false);
    router.push({
      pathname: '/pin',
      params: {
        amount: selectedPlan?.price.replace(',', ''),
        recipient: `${selectedProvider.name} ${selectedPlan?.name} - ${phoneNumber}`,
        bank: 'Wallet',
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buy Data Bundle</Text>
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

          {/* Data Plan Selector */}
          <Text style={styles.sectionTitle}>Data Plan</Text>
          <TouchableOpacity 
            style={styles.selectInput} 
            onPress={() => setShowPlanModal(true)}
          >
            <Text style={selectedPlan ? styles.selectInputText : styles.placeholderText}>
              {selectedPlan ? `${selectedPlan.name} - ₦${selectedPlan.price}` : 'Select Data Plan'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.proceedButton, (!phoneNumber || !selectedPlan) && styles.disabledButton]}
          onPress={handleProceed}
          disabled={!phoneNumber || !selectedPlan}
        >
          <Text style={styles.proceedButtonText}>Proceed</Text>
        </TouchableOpacity>
      </View>

      {/* Plan Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showPlanModal}
        onRequestClose={() => setShowPlanModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Data Plan</Text>
              <TouchableOpacity onPress={() => setShowPlanModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={DATA_PLANS}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.planItem}
                  onPress={() => {
                    setSelectedPlan(item);
                    setShowPlanModal(false);
                  }}
                >
                  <View>
                    <Text style={styles.planName}>{item.name}</Text>
                    <Text style={styles.planDuration}>{item.duration}</Text>
                  </View>
                  <Text style={styles.planPrice}>₦{item.price}</Text>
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
                <Text style={styles.summaryLabel}>Plan</Text>
                <Text style={styles.summaryValue}>{selectedPlan?.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount</Text>
                <Text style={styles.summaryValue}>₦{selectedPlan?.price}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>Pay ₦{selectedPlan?.price}</Text>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

export default DataPurchase;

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
  planItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  planName: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 4 },
  planDuration: { fontSize: 14, color: '#666' },
  planPrice: { fontSize: 16, fontWeight: 'bold', color: '#3A2639' },
  summaryContainer: { backgroundColor: '#F7F9F9', borderRadius: 16, padding: 20, marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  summaryLabel: { color: '#666', fontSize: 14 },
  summaryValue: { color: '#3A2639', fontSize: 16, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E0E0E0' },
  confirmButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8 },
  confirmButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});