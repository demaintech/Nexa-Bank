import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const USERS = [
  { id: '1', name: 'Alex Williams', username: '@alexwills', avatar: 'AW' },
  { id: '2', name: 'Sarah Jones', username: '@sarahj', avatar: 'SJ' },
  { id: '3', name: 'Michael Brown', username: '@mikeb', avatar: 'MB' },
  { id: '4', name: 'Emily Davis', username: '@emilyd', avatar: 'ED' },
  { id: '5', name: 'David Wilson', username: '@davidw', avatar: 'DW' },
];

const NexanTransfer = () => {
  const params = useLocalSearchParams();
  const [searchQuery, setSearchQuery] = useState(params.username ? String(params.username) : '');
  const [isFetching, setIsFetching] = useState(false);
  const [fetchedUser, setFetchedUser] = useState<typeof USERS[0] | null>(null);
  const [selectedUser, setSelectedUser] = useState<typeof USERS[0] | null>(null);
  const [amount, setAmount] = useState(params.amount ? String(params.amount) : '');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const filteredUsers = USERS.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Simulate fetching user if not found locally
  useEffect(() => {
    if (!searchQuery) {
      setFetchedUser(null);
      setIsFetching(false);
      return;
    }

    if (filteredUsers.length === 0) {
      setIsFetching(true);
      const timer = setTimeout(() => {
        setFetchedUser({
          id: 'temp-user',
          name: 'Verified User',
          username: searchQuery.startsWith('@') ? searchQuery : `@${searchQuery}`,
          avatar: searchQuery.slice(0, 2).toUpperCase(),
        });
        setIsFetching(false);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setFetchedUser(null);
      setIsFetching(false);
    }
  }, [searchQuery, filteredUsers.length]);

  const handleUserSelect = (user: typeof USERS[0]) => {
    setSelectedUser(user);
    setShowConfirmModal(true);
  };

  const handleProceed = () => {
    if (!amount || !selectedUser) return;
    setShowConfirmModal(false);
    router.push({
      pathname: '/pin',
      params: {
        amount: amount.replace(',', ''),
        recipient: selectedUser.name,
        bank: 'Nexa Transfer',
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nexan Transfer</Text>
        <TouchableOpacity onPress={() => router.push('/nexadrop')}>
          <MaterialCommunityIcons name="radar" size={24} color="#3A2639" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Username Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Username</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="at" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="username"
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
            />
            {isFetching && <ActivityIndicator size="small" color="#3A2639" />}
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          {searchQuery ? 'Search Results' : 'Recent Contacts'}
        </Text>

        <FlatList
          data={filteredUsers.length > 0 ? filteredUsers : (fetchedUser ? [fetchedUser] : [])}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.userItem} onPress={() => handleUserSelect(item)}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.avatar}</Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userHandle}>{item.username}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No users found</Text>
            </View>
          }
        />
      </View>

      {/* Amount/Confirmation Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showConfirmModal}
        onRequestClose={() => setShowConfirmModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Send Money</Text>
              <TouchableOpacity onPress={() => setShowConfirmModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>

            {selectedUser && (
              <View style={styles.recipientPreview}>
                <View style={styles.avatarLarge}>
                  <Text style={styles.avatarTextLarge}>{selectedUser.avatar}</Text>
                </View>
                <Text style={styles.previewName}>{selectedUser.name}</Text>
                <Text style={styles.previewHandle}>{selectedUser.username}</Text>
              </View>
            )}

            <View style={styles.amountInputContainer}>
              <Text style={styles.currencyPrefix}>₦</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="0.00"
                placeholderTextColor="#999"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                editable={!params.amount} // Disable editing if amount was passed from previous screen
              />
            </View>

            <TouchableOpacity
              style={[styles.proceedButton, !amount && styles.disabledButton]}
              onPress={handleProceed}
              disabled={!amount}
            >
              <Text style={styles.proceedButtonText}>Proceed to Pay</Text>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

export default NexanTransfer;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { flex: 1, paddingHorizontal: 20 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#3A2639', marginBottom: 8 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 56 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16, color: '#3A2639' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 12 },
  userItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#3A2639', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  avatarText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontWeight: '600', color: '#3A2639' },
  userHandle: { fontSize: 14, color: '#666' },
  emptyState: { alignItems: 'center', marginTop: 40 },
  emptyStateText: { color: '#999', fontSize: 16 },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },
  
  recipientPreview: { alignItems: 'center', marginBottom: 24 },
  avatarLarge: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#F2D9EE', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarTextLarge: { color: '#3A2639', fontWeight: 'bold', fontSize: 28 },
  previewName: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  previewHandle: { fontSize: 14, color: '#666' },

  amountInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 16, paddingHorizontal: 20, height: 64, marginBottom: 24 },
  currencyPrefix: { fontSize: 24, fontWeight: '600', color: '#3A2639', marginRight: 8 },
  amountInput: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#3A2639' },

  proceedButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8 },
  disabledButton: { backgroundColor: '#ccc' },
  proceedButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});