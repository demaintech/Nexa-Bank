import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    LayoutAnimation,
    Linking,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    UIManager,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const FAQS = [
  {
    id: '1',
    question: 'How do I reset my PIN?',
    answer: 'To reset your PIN, go to Settings > Security > Change Transaction PIN. You will need to verify your identity via OTP sent to your registered phone number.',
  },
  {
    id: '2',
    question: 'What are the transaction limits?',
    answer: 'Transaction limits depend on your account tier. Tier 1 accounts have a daily limit of ₦50,000. Upgrade your tier in the Profile section to increase these limits.',
  },
  {
    id: '3',
    question: 'How long do transfers take?',
    answer: 'Transfers to other Nexa Pay accounts are instant. Transfers to other banks typically take a few minutes but can take up to 24 hours depending on the banking network.',
  },
  {
    id: '4',
    question: 'How do I fund my wallet?',
    answer: 'You can fund your wallet by transferring money to your dedicated Nexa Pay account number or by using a debit card via the "Add Money" button on the home screen.',
  },
  {
    id: '5',
    question: 'Is my money safe?',
    answer: 'Yes, your funds are insured by NDIC. We use bank-grade security measures including end-to-end encryption and two-factor authentication to protect your account.',
  },
];

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContactSupport = () => {
      router.push('/support');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>How can we help you?</Text>
        
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for answers..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {filteredFaqs.map((faq) => (
            <View key={faq.id} style={styles.faqItem}>
              <TouchableOpacity 
                style={styles.faqHeader} 
                onPress={() => toggleExpand(faq.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Ionicons 
                  name={expandedId === faq.id ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color="#666" 
                />
              </TouchableOpacity>
              {expandedId === faq.id && (
                <View style={styles.faqBody}>
                  <Text style={styles.faqAnswer}>{faq.answer}</Text>
                </View>
              )}
            </View>
          ))}
          {filteredFaqs.length === 0 && (
            <Text style={styles.emptyText}>No results found for &quot;{searchQuery}&quot;</Text>
          )}
        </View>

        <View style={styles.contactSection}>
          <Text style={styles.sectionTitle}>Still need help?</Text>
          <View style={styles.contactOptions}>
            <TouchableOpacity style={styles.contactCard} onPress={handleContactSupport}>
              <View style={[styles.iconContainer, { backgroundColor: '#E5FFE5' }]}>
                <Ionicons name="chatbubbles" size={24} color="#27AE60" />
              </View>
              <Text style={styles.contactTitle}>Live Chat</Text>
              <Text style={styles.contactSubtitle}>Chat with our support team</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard} onPress={() => Linking.openURL('mailto:support@nexapay.com')}>
              <View style={[styles.iconContainer, { backgroundColor: '#FFE5E5' }]}>
                <MaterialIcons name="email" size={24} color="#EB5757" />
              </View>
              <Text style={styles.contactTitle}>Email Us</Text>
              <Text style={styles.contactSubtitle}>Get a response in 24hrs</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default HelpCenter;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#3A2639', marginBottom: 20 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F7F9F9', borderRadius: 12, paddingHorizontal: 16, height: 50, marginBottom: 30 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#3A2639' },
  section: { marginBottom: 30 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639', marginBottom: 16 },
  faqItem: { backgroundColor: '#fff', borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#F0F0F0', overflow: 'hidden' },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#FDFDFD' },
  faqQuestion: { fontSize: 15, fontWeight: '600', color: '#3A2639', flex: 1, marginRight: 10 },
  faqBody: { padding: 16, paddingTop: 0, backgroundColor: '#FDFDFD' },
  faqAnswer: { fontSize: 14, color: '#666', lineHeight: 20 },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 20 },
  contactSection: { marginBottom: 40 },
  contactOptions: { flexDirection: 'row', gap: 16 },
  contactCard: { flex: 1, backgroundColor: '#fff', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#F0F0F0', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  iconContainer: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  contactTitle: { fontSize: 16, fontWeight: 'bold', color: '#3A2639', marginBottom: 4 },
  contactSubtitle: { fontSize: 12, color: '#666', textAlign: 'center' },
});