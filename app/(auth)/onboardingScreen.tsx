import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const OnboardingScreen = () => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.4, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    opacity.value = withRepeat(
      withTiming(0, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Illustration Section */}
      <View style={styles.illustrationContainer}>
        <Animated.View style={[styles.circleBackground, animatedStyle]} />
        <View style={styles.circleBackground} />
        <View style={styles.iconContainer}>
            <Ionicons name="card" size={100} color="#fff" />
            <View style={styles.floatingIcon}>
                <Ionicons name="shield-checkmark" size={32} color="#3A2639" />
            </View>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.contentContainer}>
        <View>
            <Text style={styles.title}>
              Smart Banking for{'\n'}
              <Text style={styles.highlight}>Modern Life</Text>
            </Text>
            <Text style={styles.description}>
              Experience the future of finance. Secure payments, instant transfers, and detailed insights all in one place.
            </Text>
        </View>

        <View style={styles.bottomSection}>
            <TouchableOpacity 
              style={styles.button}
              onPress={() => router.push('/(auth)/login')}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Get Started</Text>
              <View style={styles.buttonIcon}>
                <Ionicons name="arrow-forward" size={20} color="#3A2639" />
              </View>
            </TouchableOpacity>
            
            <View style={styles.loginRow}>
                <Text style={styles.loginText}>Already have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                    <Text style={styles.loginLink}>Log In</Text>
                </TouchableOpacity>
            </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3A2639',
  },
  illustrationContainer: {
    flex: 0.55,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circleBackground: {
    position: 'absolute',
    width: width * 0.85,
    height: width * 0.85,
    borderRadius: (width * 0.85) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  iconContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    width: 160,
    height: 160,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 80,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  floatingIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  contentContainer: {
    flex: 0.45,
    backgroundColor: '#fff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 32,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#3A2639',
    lineHeight: 42,
    letterSpacing: -0.5,
  },
  highlight: {
    color: '#3A2639',
    fontWeight: 600,
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  bottomSection: {
    gap: 20,
  },
  button: {
    backgroundColor: '#3A2639',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#3A2639',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonIcon: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 12,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '500',
  },
  loginLink: {
    color: '#3A2639',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
