import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const notifications = [
  { id: '1', title: 'Payment Received', message: 'You received ₦25,000 from Alex Williams.', time: '2 mins ago', read: false },
  { id: '2', title: 'Security Alert', message: 'New login detected from iPhone 13.', time: '1 hour ago', read: true },
  { id: '3', title: 'Bill Payment Successful', message: 'Your electricity bill payment was successful.', time: 'Yesterday', read: true },
  { id: '4', title: 'Promo', message: 'Get 10% cashback on your next airtime recharge!', time: '2 days ago', read: true },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.item, !item.read && styles.unreadItem]}>
            <View style={styles.iconContainer}>
              <Ionicons 
                name={item.title.includes('Payment') ? 'wallet' : item.title.includes('Security') ? 'shield-checkmark' : 'notifications'} 
                size={24} 
                color="#3A2639" 
              />
            </View>
            <View style={styles.textContainer}>
              <View style={styles.topRow}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.message}>{item.message}</Text>
            </View>
            {!item.read && <View style={styles.dot} />}
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  list: { padding: 20 },
  item: { flexDirection: 'row', padding: 16, borderRadius: 12, backgroundColor: '#F7F9F9', marginBottom: 12, alignItems: 'center' },
  unreadItem: { backgroundColor: '#F2D9EE' },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  textContainer: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  title: { fontWeight: 'bold', color: '#3A2639', fontSize: 14 },
  time: { fontSize: 12, color: '#666' },
  message: { fontSize: 13, color: '#666', lineHeight: 18 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E91E63', marginLeft: 8 },
});