import { FontAwesome, Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CardsScreen() {
  const [showBalance, setShowBalance] = useState(true);

  const cards = [
    {
      id: 1,
      type: 'Virtual',
      currency: 'USD',
      balance: '2,450.00',
      number: '4567',
      expiry: '12/25',
      color: '#3A2639',
      scheme: 'cc-visa',
    },
    {
      id: 2,
      type: 'Physical',
      currency: 'NGN',
      balance: '85,000.00',
      number: '8901',
      expiry: '09/26',
      color: '#2C3E50',
      scheme: 'cc-mastercard',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Cards</Text>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={24} color="#3A2639" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.controls}>
          <TouchableOpacity 
            style={styles.hideBalanceBtn} 
            onPress={() => setShowBalance(!showBalance)}
          >
            <Ionicons 
              name={showBalance ? "eye-outline" : "eye-off-outline"} 
              size={20} 
              color="#666" 
            />
            <Text style={styles.hideBalanceText}>
              {showBalance ? "Hide Balance" : "Show Balance"}
            </Text>
          </TouchableOpacity>
        </View>

        {cards.map((card) => (
          <View key={card.id} style={[styles.card, { backgroundColor: card.color }]}>
            <View style={styles.cardTop}>
              <View style={styles.chip} />
              <Text style={styles.cardType}>{card.type}</Text>
            </View>

            <View style={styles.cardMiddle}>
              <Text style={styles.balanceLabel}>Current Balance</Text>
              <Text style={styles.balance}>
                {card.currency === 'USD' ? '$' : '₦'}
                {showBalance ? card.balance : '****'}
              </Text>
            </View>

            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.cardNumber}>****  ****  ****  {card.number}</Text>
                <Text style={styles.expiry}>{card.expiry}</Text>
              </View>
              <FontAwesome name={card.scheme as any} size={32} color="white" />
            </View>
            
            {/* Decorative circles for modern look */}
            <View style={styles.circle1} />
            <View style={styles.circle2} />
          </View>
        ))}

        <TouchableOpacity style={styles.newCardButton}>
          <View style={styles.newCardIcon}>
            <Ionicons name="add" size={24} color="#3A2639" />
          </View>
          <Text style={styles.newCardText}>Create New Card</Text>
        </TouchableOpacity>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3A2639',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2D9EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 15,
  },
  hideBalanceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F7F9F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  hideBalanceText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  card: {
    width: '100%',
    height: 200,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chip: {
    width: 40,
    height: 28,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    opacity: 0.8,
  },
  cardType: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cardMiddle: {
    marginTop: 10,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginBottom: 4,
  },
  balance: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardNumber: {
    color: 'white',
    fontSize: 18,
    letterSpacing: 2,
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  expiry: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  circle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -50,
    right: -50,
  },
  circle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: -40,
    left: -20,
  },
  newCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    borderRadius: 16,
    marginTop: 10,
    gap: 10,
  },
  newCardIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2D9EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  newCardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3A2639',
  },
});