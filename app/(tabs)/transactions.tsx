import { Feather, Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const transactionsData = [
  { id: '1', type: 'send', category: 'bill', name: 'Netflix Subscription', amount: 4500, date: 'Today, 10:23 AM', status: 'Success' },
  { id: '2', type: 'receive', category: 'bank_transfer', name: 'Alex Williams', amount: 25000, date: 'Today, 09:00 AM', status: 'Success' },
  { id: '3', type: 'send', category: 'bill', name: 'Uber Ride', amount: 3200, date: 'Yesterday, 8:45 PM', status: 'Success' },
  { id: '4', type: 'receive', category: 'bank_transfer', name: 'Freelance Payment', amount: 150000, date: 'Yesterday, 2:30 PM', status: 'Success' },
  { id: '5', type: 'send', category: 'data', name: 'Data Purchase', amount: 1000, date: '22 July, 11:00 AM', status: 'Success' },
  { id: '6', type: 'send', category: 'bill', name: 'Electric Bill', amount: 15000, date: '20 July, 09:15 AM', status: 'Success' },
  { id: '7', type: 'receive', category: 'internal_transfer', name: 'Gift', amount: 5000, date: '19 July, 04:20 PM', status: 'Success' },
  { id: '8', type: 'send', category: 'airtime', name: 'Airtime', amount: 500, date: '18 July, 12:00 PM', status: 'Success' },
];

export default function TransactionsScreen() {
  const [filter, setFilter] = useState('All');
  const [showStatementModal, setShowStatementModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [startDate, setStartDate] = useState(new Date(2026, 0, 1));
  const [endDate, setEndDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<'start' | 'end'>('start');

  const filteredData = transactionsData.filter(item => {
    let matchesFilter = true;
    if (filter === 'In') matchesFilter = item.type === 'receive';
    else if (filter === 'Out') matchesFilter = item.type === 'send';
    else if (filter === 'Bills') matchesFilter = ['bill', 'airtime', 'data'].includes(item.category);
    else if (filter === 'Bank Transfer') matchesFilter = item.category === 'bank_transfer';
    else if (filter === 'Internal') matchesFilter = item.category === 'internal_transfer';

    if (!matchesFilter) return false;

    if (searchQuery) return item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.amount.toString().includes(searchQuery);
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

  const handleSendStatement = () => {
    setShowStatementModal(false);
    router.push('/statementSuccessPage');
  };

  const openDatePicker = (mode: 'start' | 'end') => {
    setPickerMode(mode);
    setShowPicker(true);
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    
    if (selectedDate) {
      if (pickerMode === 'start') {
        setStartDate(selectedDate);
      } else {
        setEndDate(selectedDate);
      }
    }
  };

  const handleQuickRange = (range: string) => {
    const end = new Date();
    let start = new Date();

    if (range === 'Last 30 Days') {
      start.setDate(end.getDate() - 30);
    } else if (range === 'Last 90 Days') {
      start.setDate(end.getDate() - 90);
    } else if (range === 'This Year') {
      start = new Date(end.getFullYear(), 0, 1);
    }

    setStartDate(start);
    setEndDate(end);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {isSearching ? (
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#666" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search transactions..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
            <TouchableOpacity onPress={() => { setIsSearching(false); setSearchQuery(''); }}>
              <Ionicons name="close" size={24} color="#3A2639" />
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.title}>Transactions</Text>
            <TouchableOpacity style={styles.searchButton} onPress={() => setIsSearching(true)}>
              <Ionicons name="search" size={24} color="#3A2639" />
            </TouchableOpacity>
          </>
        )}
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
          {['All', 'In', 'Out', 'Bills', 'Bank Transfer', 'Internal'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterChip, filter === f && styles.filterChipActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <TouchableOpacity style={styles.statementButton} onPress={() => setShowStatementModal(true)}>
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

      {/* Statement Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showStatementModal}
        onRequestClose={() => setShowStatementModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Request Statement</Text>
              <TouchableOpacity onPress={() => setShowStatementModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalSubtitle}>Select a date range for your account statement.</Text>

            <View style={styles.dateInputContainer}>
              <View style={styles.dateInputWrapper}>
                <Text style={styles.dateLabel}>Start Date</Text>
                <TouchableOpacity style={styles.dateInput} onPress={() => openDatePicker('start')}>
                  <Text style={styles.dateText}>{startDate.toLocaleDateString()}</Text>
                  <Ionicons name="calendar-outline" size={20} color="#666" />
                </TouchableOpacity>
              </View>
              <View style={styles.dateInputWrapper}>
                <Text style={styles.dateLabel}>End Date</Text>
                <TouchableOpacity style={styles.dateInput} onPress={() => openDatePicker('end')}>
                  <Text style={styles.dateText}>{endDate.toLocaleDateString()}</Text>
                  <Ionicons name="calendar-outline" size={20} color="#666" />
                </TouchableOpacity>
              </View>
            </View>

            {showPicker && (
              <View style={Platform.OS === 'ios' ? styles.iosPickerContainer : undefined}>
                {Platform.OS === 'ios' && (
                  <View style={styles.iosPickerHeader}>
                    <TouchableOpacity onPress={() => setShowPicker(false)}>
                      <Text style={styles.iosPickerDone}>Done</Text>
                    </TouchableOpacity>
                  </View>
                )}
                <DateTimePicker
                  value={pickerMode === 'start' ? startDate : endDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={onDateChange}
                  accentColor="#3A2639"
                  textColor="#3A2639"
                  themeVariant="light"
                />
              </View>
            )}

            <View style={styles.quickRanges}>
              {['Last 30 Days', 'Last 90 Days', 'This Year'].map((range) => (
                <TouchableOpacity 
                  key={range} 
                  style={styles.rangeChip}
                  onPress={() => handleQuickRange(range)}
                >
                  <Text style={styles.rangeText}>{range}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.sendButton} onPress={handleSendStatement}>
              <Text style={styles.sendButtonText}>Send to My Email</Text>
              <Ionicons name="mail-outline" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#3A2639' },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 12, height: 44 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16, color: '#3A2639' },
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
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#3A2639' },
  modalSubtitle: { fontSize: 14, color: '#666', marginBottom: 24 },
  dateInputContainer: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  dateInputWrapper: { flex: 1 },
  dateLabel: { fontSize: 12, color: '#666', marginBottom: 8, fontWeight: '500' },
  dateInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F7F9F9', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E0E0E0' },
  dateText: { color: '#3A2639', fontWeight: '600' },
  quickRanges: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 32 },
  rangeChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F2D9EE', borderWidth: 1, borderColor: 'transparent' },
  rangeText: { color: '#3A2639', fontSize: 12, fontWeight: '600' },
  sendButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8, marginBottom: 20 },
  sendButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  iosPickerContainer: { backgroundColor: '#F7F9F9', borderRadius: 12, marginBottom: 20, overflow: 'hidden' },
  iosPickerHeader: { flexDirection: 'row', justifyContent: 'flex-end', padding: 12, backgroundColor: '#F0F0F0', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  iosPickerDone: { color: '#3A2639', fontWeight: 'bold', fontSize: 16 },
});