import React from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';

const { width } = Dimensions.get('window');

const AdCarousel = () => {
  const promoSlides = [
    { id: '1', title: 'Get 10% off your next transaction!', color: '#3A2639' },
    { id: '2', title: 'Invite a friend and earn $5!', color: '#3A2639' },
    { id: '3', title: 'Pay bills seamlessly with NexaPay!', color: '#3A2639' },
  ];

  return (
    <View style={styles.carouselContainer}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        {promoSlides.map((slide) => (
          <View key={slide.id} style={[styles.slide, {  }]}>
            <View style={styles.mainSlide}>
                <Text style={styles.slideText}>{slide.title}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    height: 150, // Adjust height as needed
    marginTop: 20,
    marginBottom: 30,
  },
  scrollViewContent: {
    alignItems: 'center',
  },
  slide: {
    width: width * 0.9, // 90% of screen width
    height: 130, // Adjust height as needed
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: width * 0.05,
     // 5% margin on each side to center the slide
  },
  slideText: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 10,
  },

  mainSlide: {
    width: '98%',
    height: 80,
    backgroundColor: '#3A2639',
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default AdCarousel;