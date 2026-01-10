import { FontAwesome, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PaymentMethods = () => {
  const [cards, setCards] = useState([
    { id: '1', type: 'Visa', number: '4567', expiry: '12/25', isDefault: true, icon: 'cc-visa' },
    { id: '2', type: 'Mastercard', number: '8901', expiry: '09/26', isDefault: false, icon: 'cc-mastercard' },
  ]);

  const [banks, setBanks] = useState([
    { id: '1', name: 'GTBank', account: '0123456789', isDefault: false },
    { id: '2', name: 'Access Bank', account: '0987654321', isDefault: false },
  ]);

  const handleSetDefault = (id: string, type: 'card' | 'bank') => {
    if (type === 'card') {
      setCards(cards.map(c => ({ ...c, isDefault: c.id === id })));
    }
    // Logic for banks if needed
  };

  const handleDelete = (id: string, type: string) => {
    Alert.alert('Remove Method', `Are you sure you want to remove this ${type}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => console.log('Deleted') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Cards Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Debit / Credit Cards</Text>
          
          {cards.map((card) => (
            <View key={card.id} style={styles.methodCard}>
              <View style={styles.methodIcon}>
                <FontAwesome name={card.icon as any} size={24} color="#3A2639" />
              </View>
              <View style={styles.methodInfo}>
                <Text style={styles.methodTitle}>{card.type} •••• {card.number}</Text>
                <Text style={styles.methodSubtitle}>Expires {card.expiry}</Text>
              </View>
              <View style={styles.actions}>
                {card.isDefault ? (
                  <View style={styles.defaultBadge}>
                    <Text style={styles.defaultText}>Default</Text>
                  </View>
                ) : (
                  <TouchableOpacity onPress={() => handleSetDefault(card.id, 'card')}>
                    <Text style={styles.setDefaultText}>Set Default</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => handleDelete(card.id, 'card')} style={styles.deleteBtn}>
                  <Ionicons name="trash-outline" size={20} color="#F44336" />
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <TouchableOpacity style={styles.addButton} onPress={() => router.push('/cards')}>
            <Ionicons name="add-circle-outline" size={24} color="#3A2639" />
            <Text style={styles.addButtonText}>Add New Card</Text>
          </TouchableOpacity>
        </View>

        {/* Bank Accounts Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bank Accounts</Text>
          
          {banks.map((bank) => (
            <View key={bank.id} style={styles.methodCard}>
              <View style={styles.methodIcon}>
                <MaterialCommunityIcons name="bank-outline" size={24} color="#3A2639" />
              </View>
              <View style={styles.methodInfo}>
                <Text style={styles.methodTitle}>{bank.name}</Text>
                <Text style={styles.methodSubtitle}>•••• {bank.account.slice(-4)}</Text>
              </View>
              <TouchableOpacity onPress={() => handleDelete(bank.id, 'bank')} style={styles.deleteBtn}>
                <Ionicons name="trash-outline" size={20} color="#F44336" />
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity style={styles.addButton} onPress={() => Alert.alert('Add Bank', 'Navigate to Add Bank Screen')}>
            <Ionicons name="add-circle-outline" size={24} color="#3A2639" />
            <Text style={styles.addButtonText}>Add Bank Account</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default PaymentMethods;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#3A2639', marginBottom: 16 },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F7F9F9',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  methodInfo: { flex: 1 },
  methodTitle: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 4 },
  methodSubtitle: { fontSize: 13, color: '#666' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  defaultBadge: { backgroundColor: '#E5FFE5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  defaultText: { color: '#27AE60', fontSize: 10, fontWeight: 'bold' },
  setDefaultText: { color: '#666', fontSize: 12, fontWeight: '500' },
  deleteBtn: { padding: 4 },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#3A2639',
    borderStyle: 'dashed',
    borderRadius: 16,
    gap: 8,
    marginTop: 8,
  },
  addButtonText: { color: '#3A2639', fontSize: 16, fontWeight: '600' },
});