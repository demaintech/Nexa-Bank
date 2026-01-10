import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../context/LanguageContext';

const LANGUAGES = [
  { id: 'en', name: 'English', nativeName: 'English' },
  { id: 'ha', name: 'Hausa', nativeName: 'Harshen Hausa' },
  { id: 'ig', name: 'Igbo', nativeName: 'Asụsụ Igbo' },
  { id: 'yo', name: 'Yoruba', nativeName: 'Èdè Yorùbá' },
  { id: 'pcm', name: 'Pidgin English', nativeName: 'Naija Pidgin' },
];

const LanguageScreen = () => {
  const { language, setLanguage, i18n } = useLanguage();

  const handleSelect = (id: string) => {
    setLanguage(id as any);
    // Simulate saving preference
    setTimeout(() => {
        router.back();
    }, 300);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#3A2639" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{i18n('language')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>{i18n('selectLanguage')}</Text>
        
        <FlatList
          data={LANGUAGES}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const isSelected = language === item.id;
            return (
              <TouchableOpacity 
                style={[styles.languageItem, isSelected && styles.selectedItem]} 
                onPress={() => handleSelect(item.id)}
              >
                <View>
                    <Text style={[styles.languageName, isSelected && styles.selectedText]}>{item.name}</Text>
                    <Text style={[styles.nativeName, isSelected && styles.selectedSubText]}>{item.nativeName}</Text>
                </View>
                {isSelected && (
                  <Ionicons name="checkmark-circle" size={24} color="#3A2639" />
                )}
              </TouchableOpacity>
            );
          }}
          contentContainerStyle={styles.listContainer}
        />
      </View>
    </SafeAreaView>
  );
}

export default LanguageScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backButton: { padding: 8, backgroundColor: '#F7F9F9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#3A2639' },
  content: { flex: 1, padding: 20 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 20 },
  listContainer: { gap: 12 },
  languageItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 16, backgroundColor: '#F7F9F9', borderWidth: 1, borderColor: 'transparent' },
  selectedItem: { backgroundColor: '#F2D9EE', borderColor: '#3A2639' },
  languageName: { fontSize: 16, fontWeight: '600', color: '#3A2639', marginBottom: 4 },
  selectedText: { fontWeight: 'bold' },
  nativeName: { fontSize: 14, color: '#999' },
  selectedSubText: { color: '#3A2639' },
});