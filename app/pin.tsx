import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PinScreen() {
  const params = useLocalSearchParams();
  const [pin, setPin] = useState('');
  const [processing, setProcessing] = useState(false);

  const handlePress = (val: string) => {
    if (processing) return;
    
    if (val === 'backspace') {
      setPin((prev) => prev.slice(0, -1));
      return;
    }

    if (pin.length < 4) {
      const newPin = pin + val;
      setPin(newPin);
      if (newPin.length === 4) {
        processTransaction();
      }
    }
  };

  const processTransaction = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      router.replace({
        pathname: '/receipt',
        params: params,
      });
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#3A2639" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Enter Transaction PIN</Text>
        <Text style={styles.subtitle}>Enter your 4-digit PIN to confirm payment</Text>

        <View style={styles.dotsContainer}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[styles.dot, pin.length > i && styles.dotFilled]} />
          ))}
        </View>

        {processing && (
          <View style={styles.processing}>
            <ActivityIndicator size="large" color="#3A2639" />
            <Text style={styles.processingText}>Processing Transaction...</Text>
          </View>
        )}
      </View>

      {/* Keypad */}
      <View style={styles.keypadContainer}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'faceid', '0', 'backspace'].map((key) => (
          <TouchableOpacity
            key={key}
            style={styles.key}
            onPress={() => key === 'faceid' ? processTransaction() : handlePress(key)}
            disabled={processing}
          >
            {key === 'backspace' ? (
              <Ionicons name="backspace-outline" size={28} color="#3A2639" />
            ) : key === 'faceid' ? (
              <Ionicons name="finger-print" size={32} color="#3A2639" />
            ) : (
              <Text style={styles.keyText}>{key}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 20 },
  content: { alignItems: 'center', marginTop: 20, flex: 1 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#3A2639', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 40 },
  dotsContainer: { flexDirection: 'row', gap: 20, marginBottom: 40 },
  dot: { width: 20, height: 20, borderRadius: 10, borderWidth: 1, borderColor: '#3A2639' },
  dotFilled: { backgroundColor: '#3A2639' },
  processing: { alignItems: 'center', marginTop: 20 },
  processingText: { marginTop: 10, color: '#3A2639', fontWeight: '500' },
  keypadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingBottom: 40,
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
});