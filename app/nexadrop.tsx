import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
    ZoomIn,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const MOCK_NEARBY_USERS = [
  { id: '1', name: 'Sarah Jones', username: '@sarahj', avatar: 'SJ', distance: '2m' },
  { id: '2', name: 'Michael Brown', username: '@mikeb', avatar: 'MB', distance: '5m' },
  { id: '3', name: 'David Wilson', username: '@davidw', avatar: 'DW', distance: '8m' },
];

const NexaDrop = () => {
  const [mode, setMode] = useState<'send' | 'receive'>('send');
  const [foundUsers, setFoundUsers] = useState<typeof MOCK_NEARBY_USERS>([]);
  const [selectedUser, setSelectedUser] = useState<typeof MOCK_NEARBY_USERS[0] | null>(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showAmountModal, setShowAmountModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [isScanning, setIsScanning] = useState(true);

  // Animation values
  const scale = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    // Radar animation
    scale.value = withRepeat(
      withTiming(3, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    opacity.value = withRepeat(
      withTiming(0, { duration: 2000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );

    if (mode === 'send') {
      setIsScanning(true);
      setFoundUsers([]);
      // Simulate finding users
      const timer = setTimeout(() => {
        setFoundUsers(MOCK_NEARBY_USERS);
        setIsScanning(false);
        // Automatically select the first user to simulate "bumping"
        setSelectedUser(MOCK_NEARBY_USERS[0]);
        setShowUserDetails(true);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      // Receive mode - just broadcast
      setIsScanning(true);
      setFoundUsers([]);
    }
  }, [mode]);

  const radarStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  const handleUserPress = (user: typeof MOCK_NEARBY_USERS[0]) => {
    setSelectedUser(user);
    setShowUserDetails(true);
  };

  const handleProceed = () => {
    setShowUserDetails(false);
    setTimeout(() => setShowAmountModal(true), 300);
  };

  const handleSend = () => {
    if (!amount || !selectedUser) return;
    
    setSelectedUser(null);
    setShowAmountModal(false);
    setAmount('');
    
    router.push({
      pathname: '/pin',
      params: {
        amount: amount.replace(',', ''),
        recipient: selectedUser.name,
        bank: 'NexaDrop',
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>NexaDrop</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Mode Switcher */}
      <View style={styles.modeContainer}>
        <View style={styles.modeSwitch}>
          <TouchableOpacity 
            style={[styles.modeButton, mode === 'send' && styles.activeModeButton]} 
            onPress={() => setMode('send')}
          >
            <Text style={[styles.modeText, mode === 'send' && styles.activeModeText]}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.modeButton, mode === 'receive' && styles.activeModeButton]} 
            onPress={() => setMode('receive')}
          >
            <Text style={[styles.modeText, mode === 'receive' && styles.activeModeText]}>Receive</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.radarContainer}>
        <View style={styles.centerPoint}>
           <Image 
            source={require('@/assets/images/avatar.png')} 
            style={styles.myAvatar}
           />
        </View>
        <Animated.View style={[styles.radarCircle, radarStyle]} />
        <Animated.View style={[styles.radarCircle, radarStyle, { animationDelay: '1000ms' }]} />
        
        <Text style={styles.scanningText}>
          {mode === 'send' 
            ? (isScanning ? 'Scanning for nearby users...' : 'Users found nearby')
            : 'Broadcasting your profile...'}
        </Text>
      </View>

      {mode === 'send' && (
        <View style={styles.usersContainer}>
          {foundUsers.map((user, index) => (
            <Animated.View 
              key={user.id} 
              entering={ZoomIn.delay(index * 200)}
              style={styles.userWrapper}
            >
              <TouchableOpacity 
                style={styles.userItem}
                onPress={() => handleUserPress(user)}
              >
                <View style={styles.avatarContainer}>
                  <Text style={styles.avatarText}>{user.avatar}</Text>
                </View>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.distance}>{user.distance}</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      )}

      {/* User Details Full Screen Modal */}
      <Modal
        visible={showUserDetails && !!selectedUser}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowUserDetails(false)}
      >
        <View style={styles.detailsModalContainer}>
          <View style={styles.detailsHeader}>
            <TouchableOpacity onPress={() => setShowUserDetails(false)} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#3A2639" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.detailsContent}>
            <View style={styles.largeAvatarContainer}>
              <Text style={styles.largeAvatarText}>{selectedUser?.avatar}</Text>
            </View>
            <Text style={styles.detailsName}>{selectedUser?.name}</Text>
            <Text style={styles.detailsUsername}>{selectedUser?.username}</Text>
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={16} color="#27AE60" />
              <Text style={styles.verifiedText}>Verified User</Text>
            </View>
          </View>

          <View style={styles.detailsFooter}>
            <TouchableOpacity style={styles.proceedButton} onPress={handleProceed}>
              <Text style={styles.proceedButtonText}>Proceed to Pay</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Amount Modal */}
      <Modal
        visible={showAmountModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAmountModal(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Send to {selectedUser?.name}</Text>
              <TouchableOpacity onPress={() => setShowAmountModal(false)}>
                <Ionicons name="close" size={24} color="#3A2639" />
              </TouchableOpacity>
            </View>

            <View style={styles.amountContainer}>
              <Text style={styles.currency}>₦</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="0.00"
                placeholderTextColor="#999"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                autoFocus
              />
            </View>

            <TouchableOpacity 
              style={[styles.sendButton, !amount && styles.disabledButton]}
              onPress={handleSend}
              disabled={!amount}
            >
              <Text style={styles.sendButtonText}>Send Money</Text>
              <Ionicons name="paper-plane" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

export default NexaDrop;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3A2639' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  modeContainer: { alignItems: 'center', marginBottom: 20 },
  modeSwitch: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 25, padding: 4 },
  modeButton: { paddingVertical: 8, paddingHorizontal: 24, borderRadius: 20 },
  activeModeButton: { backgroundColor: '#fff' },
  modeText: { color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  activeModeText: { color: '#3A2639', fontWeight: 'bold' },
  radarContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  centerPoint: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', zIndex: 10, justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: 'rgba(255,255,255,0.3)' },
  myAvatar: { width: 72, height: 72, borderRadius: 36 },
  radarCircle: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.3)', zIndex: 1 },
  scanningText: { position: 'absolute', bottom: 40, color: 'rgba(255,255,255,0.8)', fontSize: 16 },
  usersContainer: { height: 200, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20, padding: 20 },
  userWrapper: { alignItems: 'center' },
  userItem: { alignItems: 'center', gap: 8 },
  avatarContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#F2D9EE', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
  avatarText: { color: '#3A2639', fontWeight: 'bold', fontSize: 20 },
  userName: { color: '#fff', fontWeight: '600', fontSize: 14 },
  distance: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  
  detailsModalContainer: { flex: 1, backgroundColor: '#fff', padding: 20 },
  detailsHeader: { alignItems: 'flex-end' },
  closeButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 20 },
  detailsContent: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  largeAvatarContainer: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#3A2639', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  largeAvatarText: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  detailsName: { fontSize: 28, fontWeight: 'bold', color: '#3A2639', marginBottom: 8 },
  detailsUsername: { fontSize: 18, color: '#666', marginBottom: 16 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E5FFE5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, gap: 6 },
  verifiedText: { color: '#27AE60', fontWeight: '600' },
  detailsFooter: { paddingBottom: 40 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  amountContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 32 },
  currency: { fontSize: 32, fontWeight: 'bold', color: '#3A2639', marginRight: 4 },
  amountInput: { fontSize: 48, fontWeight: 'bold', color: '#3A2639', minWidth: 100, textAlign: 'center' },
  sendButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 16, gap: 8 },
  disabledButton: { backgroundColor: '#ccc' },
  sendButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  proceedButton: { backgroundColor: '#3A2639', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, paddingHorizontal: 32, borderRadius: 16, gap: 8, width: '100%' },
  proceedButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});