import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ResetPasswordSuccessful = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="checkmark" size={50} color="white" />
        </View>
        
        <Text style={styles.title}>Password Reset Successful</Text>
        <Text style={styles.subtitle}>
          Your password has been successfully updated. You can now log in with your new password.
        </Text>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.buttonText}>Return to Login</Text>
          <Ionicons name="arrow-forward" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default ResetPasswordSuccessful;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  iconContainer: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    backgroundColor: '#27AE60', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 32 
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#3A2639', marginBottom: 16, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 48, lineHeight: 24 },
  button: { 
    backgroundColor: '#3A2639', 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingVertical: 18, 
    paddingHorizontal: 32, 
    borderRadius: 16, 
    width: '100%',
    gap: 8,
    shadowColor: '#3A2639',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});