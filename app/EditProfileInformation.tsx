import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const EditProfileInformation = () => {
  const [image, setImage] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: 'Alex Williams',
    email: 'alex.williams@example.com',
    phone: '08012345678',
    address: '123, Lagos Street, Ikeja, Lagos',
    nextOfKin: 'Sarah Williams',
    nextOfKinPhone: '08098765432',
  });

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSave = () => {
    // Simulate API call or update logic
    setTimeout(() => {
      Alert.alert('Success', 'Profile updated successfully', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    }, 500);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              {image ? (
                <Image source={{ uri: image }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarText}>AW</Text>
              )}
              <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
                <Ionicons name="camera" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
            <Text style={styles.changePhotoText}>Change Profile Photo</Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                value={form.fullName}
                onChangeText={(text) => handleChange('fullName', text)}
                placeholder="Enter full name"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                value={form.email}
                onChangeText={(text) => handleChange('email', text)}
                placeholder="Enter email address"
                placeholderTextColor="#999"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                value={form.phone}
                onChangeText={(text) => handleChange('phone', text)}
                placeholder="Enter phone number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Residential Address</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={form.address}
                onChangeText={(text) => handleChange('address', text)}
                placeholder="Enter residential address"
                placeholderTextColor="#999"
                multiline
              />
            </View>

            <Text style={styles.sectionHeader}>Next of Kin</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                value={form.nextOfKin}
                onChangeText={(text) => handleChange('nextOfKin', text)}
                placeholder="Enter next of kin name"
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                value={form.nextOfKinPhone}
                onChangeText={(text) => handleChange('nextOfKinPhone', text)}
                placeholder="Enter next of kin phone"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default EditProfileInformation;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { padding: 20 },
  avatarSection: { alignItems: 'center', marginBottom: 30 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#3A2639', justifyContent: 'center', alignItems: 'center', marginBottom: 12, position: 'relative' },
  avatarText: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
  avatarImage: { width: 100, height: 100, borderRadius: 50 },
  cameraButton: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#27AE60', width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
  changePhotoText: { color: '#3A2639', fontSize: 14, fontWeight: '600' },
  formSection: { gap: 20 },
  inputGroup: { gap: 8 },
  label: { fontSize: 14, color: '#666', fontWeight: '500' },
  input: { backgroundColor: '#F7F9F9', padding: 16, borderRadius: 12, fontSize: 16, color: '#3A2639', borderWidth: 1, borderColor: 'transparent' },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  sectionHeader: { fontSize: 18, fontWeight: 'bold', color: '#3A2639', marginTop: 10, marginBottom: 5 },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  saveButton: { backgroundColor: '#3A2639', paddingVertical: 18, borderRadius: 16, alignItems: 'center' },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});