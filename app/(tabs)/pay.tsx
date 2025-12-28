import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PayScreen() {
  const [amount, setAmount] = useState('0');

  const handlePress = (val: string) => {
    if (val === 'backspace') {
      setAmount((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
      return;
    }

    if (val === '.' && amount.includes('.')) return;

    if (amount === '0' && val !== '.') {
      setAmount(val);
    } else {
      setAmount((prev) => prev + val);
    }
  };

  const handleSend = () => {
    router.push({
      pathname: '/transfer',
      params: { amount },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transfer</Text>
        <TouchableOpacity>
          <Ionicons name="time-outline" size={24} color="#3A2639" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      {/* Amount Section */}
      <View style={styles.amountSection}>
        <Text style={styles.enterAmountText}>Enter Amount</Text>
        <View style={styles.amountContainer}>
          <Text style={styles.currency}>₦</Text>
          <Text style={styles.amount}>{amount}</Text>
        </View>
        <Text style={styles.balanceText}>Balance: ₦80,000,000.03</Text>
      </View>

      {/* Recipient Selector */}
      <TouchableOpacity style={styles.recipientSelector}>
        <View style={styles.recipientLeft}>
          <View style={styles.recipientIcon}>
            <Ionicons name="person" size={20} color="white" />
          </View>
          <Text style={styles.recipientText}>Select Recipient</Text>
        </View>
        <Ionicons name="chevron-down" size={20} color="#999" />
      </TouchableOpacity>

      {/* Keypad */}
      <View style={styles.keypadContainer}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'backspace'].map((key) => (
          <TouchableOpacity
            key={key}
            style={styles.key}
            onPress={() => handlePress(key)}
          >
            {key === 'backspace' ? (
              <Ionicons name="backspace-outline" size={28} color="#3A2639" />
            ) : (
              <Text style={styles.keyText}>{key}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Send Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3A2639',
  },
  amountSection: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  enterAmountText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 10,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currency: {
    fontSize: 32,
    fontWeight: '600',
    color: '#3A2639',
    marginRight: 4,
  },
  amount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#3A2639',
  },
  balanceText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  recipientSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F7F9F9',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  recipientLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  recipientIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3A2639',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recipientText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#3A2639',
  },
  keypadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
  },
  key: {
    width: '33.33%',
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontSize: 28,
    fontWeight: '500',
    color: '#3A2639',
  },
  footer: {
    padding: 20,
    marginBottom: 80,
  },
  sendButton: {
    backgroundColor: '#3A2639',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 10,
    shadowColor: '#3A2639',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  sendButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});