import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ScreenLock = () => {
  const [pin, setPin] = useState('');
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);

  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsBiometricSupported(compatible);
      if (compatible) {
        authenticate();
      }
    })();
  }, []);

  useEffect(() => {
    if (pin.length === 6) {
      // Simulate PIN verification delay
      setTimeout(() => {
        router.replace('/(tabs)');
      }, 500);
    }
  }, [pin]);

  const authenticate = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to access Nexa Pay',
        fallbackLabel: 'Use Passcode',
      });
      if (result.success) {
        router.replace('/(tabs)');
      }
    } catch (error) {
      Alert.alert('Error', 'Biometric authentication failed.');
    }
  };

  const handlePress = (val: string) => {
    if (val === 'backspace') {
      setPin((prev) => prev.slice(0, -1));
      return;
    }
    if (pin.length < 6) {
      setPin((prev) => prev + val);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="lock-closed" size={40} color="#3A2639" />
        </View>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Enter your 6-digit PIN to continue</Text>

        <View style={styles.dotsContainer}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <View key={i} style={[styles.dot, pin.length > i && styles.dotFilled]} />
          ))}
        </View>
      </View>

      {/* Keypad */}
      <View style={styles.keypadContainer}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'biometric', '0', 'backspace'].map((key) => (
          <TouchableOpacity
            key={key}
            style={styles.key}
            onPress={() => {
              if (key === 'biometric') {
                authenticate();
              } else {
                handlePress(key);
              }
            }}
            disabled={key === 'biometric' && !isBiometricSupported}
          >
            {key === 'backspace' ? (
              <Ionicons name="backspace-outline" size={28} color="#3A2639" />
            ) : key === 'biometric' ? (
              <Ionicons name="finger-print" size={32} color={isBiometricSupported ? "#3A2639" : "#ccc"} />
            ) : (
              <Text style={styles.keyText}>{key}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

export default ScreenLock;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { alignItems: 'center', marginTop: 60, flex: 1 },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F2D9EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#3A2639', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 40 },
  dotsContainer: { flexDirection: 'row', gap: 16, marginBottom: 40 },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: '#3A2639' },
  dotFilled: { backgroundColor: '#3A2639' },
  keypadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 40,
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