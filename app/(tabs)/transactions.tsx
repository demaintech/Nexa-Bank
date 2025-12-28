import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const transactionsData = [
  { id: '1', type: 'send', name: 'Netflix Subscription', amount: 4500, date: 'Today, 10:23 AM', status: 'Success' },
  { id: '2', type: 'receive', name: 'Alex Williams', amount: 25000, date: 'Today, 09:00 AM', status: 'Success' },
  { id: '3', type: 'send', name: 'Uber Ride', amount: 3200, date: 'Yesterday, 8:45 PM', status: 'Success' },
  { id: '4', type: 'receive', name: 'Freelance Payment', amount: 150000, date: 'Yesterday, 2:30 PM', status: 'Success' },
  { id: '5', type: 'send', name: 'Data Purchase', amount: 1000, date: '22 July, 11:00 AM', status: 'Success' },
  { id: '6', type: 'send', name: 'Electric Bill', amount: 15000, date: '20 July, 09:15 AM', status: 'Success' },
  { id: '7', type: 'receive', name: 'Gift', amount: 5000, date: '19 July, 04:20 PM', status: 'Success' },
  { id: '8', type: 'send', name: 'Airtime', amount: 500, date: '18 July, 12:00 PM', status: 'Success' },
];

export default function TransactionsScreen() {
  const [filter, setFilter] = useState('All');

  const filteredData = transactionsData.filter(item => {
    if (filter === 'All') return true;
    if (filter === 'In') return item.type === 'receive';
    if (filter === 'Out') return item.type === 'send';
    return true;
  });

  const renderTransaction = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.transactionItem}
      onPress={() => router.push({
        pathname: '/transactionItme',
        params: {
          amount: item.amount,
          date: item.date,
          status: item.status,
          type: item.type === 'send' ? 'Debit' : 'Credit',
          name: item.name,
          description: item.type === 'send' ? `Payment to ${item.name}` : `Payment from ${item.name}`,
          reference: `REF-${item.id}${Math.floor(Math.random() * 1000)}`
        }
      })}
    >
      <View style={styles.transactionLeft}>
        <View style={[
          styles.iconContainer,
          item.type === 'receive' ? styles.iconReceive : styles.iconSend
        ]}>
          <Feather
            name={item.type === 'receive' ? 'arrow-down-left' : 'arrow-up-right'}
            size={20}
            color={item.type === 'receive' ? '#27AE60' : '#EB5757'}
          />
        </View>
        <View>
          <Text style={styles.transactionName}>{item.name}</Text>
          <Text style={styles.transactionDate}>{item.date}</Text>
        </View>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={[
          styles.transactionAmount,
          { color: item.type === 'receive' ? '#27AE60' : '#EB5757' }
        ]}>
          {item.type === 'receive' ? '+' : '-'}₦{item.amount.toLocaleString()}
        </Text>
        <Text style={styles.transactionStatus}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transactions</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search" size={24} color="#3A2639" />
        </TouchableOpacity>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={[styles.summaryCard, { backgroundColor: '#E5FFE5' }]}>
          <View style={styles.summaryIconGreen}>
            <Feather name="arrow-down-left" size={20} color="#27AE60" />
          </View>
          <Text style={styles.summaryLabel}>Total In</Text>
          <Text style={styles.summaryAmount}>₦175,000</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: '#FFE5E5' }]}>
          <View style={styles.summaryIconRed}>
            <Feather name="arrow-up-right" size={20} color="#EB5757" />
          </View>
          <Text style={styles.summaryLabel}>Total Out</Text>
          <Text style={styles.summaryAmount}>₦23,700</Text>
        </View>
      </View>

      {/* Actions & Filters */}
      <View style={styles.actionsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScroll}>
          {['All', 'In', 'Out'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterChip, filter === f && styles.filterChipActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.statementButton}>
          <Ionicons name="document-text-outline" size={20} color="#3A2639" />
          <Text style={styles.statementText}>Statement</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#3A2639' },
  searchButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  summaryContainer: { flexDirection: 'row', paddingHorizontal: 20, gap: 15, marginBottom: 20 },
  summaryCard: { flex: 1, padding: 16, borderRadius: 16, justifyContent: 'center' },
  summaryIconGreen: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(39, 174, 96, 0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  summaryIconRed: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(235, 87, 87, 0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  summaryLabel: { fontSize: 12, color: '#666', marginBottom: 4 },
  summaryAmount: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  actionsContainer: { paddingHorizontal: 20, marginBottom: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  filtersScroll: { gap: 10, paddingRight: 20 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F7F9F9', marginRight: 8 },
  filterChipActive: { backgroundColor: '#3A2639' },
  filterText: { color: '#666', fontWeight: '500' },
  filterTextActive: { color: '#fff' },
  statementButton: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 8 },
  statementText: { color: '#3A2639', fontWeight: '600', fontSize: 12 },
  listContent: { paddingHorizontal: 20, paddingBottom: 20 },
  transactionItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  transactionLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconContainer: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  iconReceive: { backgroundColor: '#E5FFE5' },
  iconSend: { backgroundColor: '#FFE5E5' },
  transactionName: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 4 },
  transactionDate: { fontSize: 12, color: '#999' },
  transactionAmount: { fontSize: 16, fontWeight: 'bold' },
  transactionStatus: { fontSize: 10, color: '#27AE60', marginTop: 4, textAlign: 'right' },
});