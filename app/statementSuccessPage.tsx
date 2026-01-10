import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const StatementSuccessPage = () => {
  const handleDone = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="mail-unread-outline" size={64} color="#fff" />
        </View>
        
        <Text style={styles.title}>Statement Sent!</Text>
        <Text style={styles.subtitle}>
          Your account statement for the selected period has been successfully sent to your registered email address.
        </Text>
        
        <Text style={styles.emailText}>alex.williams@example.com</Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={handleDone}>
          <Text style={styles.buttonText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default StatementSuccessPage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3A2639',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#3A2639',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#3A2639', marginBottom: 12, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', lineHeight: 24, marginBottom: 24 },
  emailText: { fontSize: 16, fontWeight: '600', color: '#3A2639', backgroundColor: '#F7F9F9', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  footer: { padding: 24, width: '100%' },
  button: { backgroundColor: '#3A2639', paddingVertical: 18, borderRadius: 16, alignItems: 'center', width: '100%' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});