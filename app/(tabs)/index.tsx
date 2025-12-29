import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { CoffeeCard } from '@/components/CoffeeCard';
import { coffeeData } from '@/data/coffeeData';
import { Coffee, Award, Clock } from 'lucide-react-native';

export default function HomeScreen() {
  const featuredCoffees = coffeeData.slice(0, 3);
  const popularCoffees = coffeeData.filter(coffee => coffee.rating >= 4.5);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning!</Text>
          <Text style={styles.subtitle}>Let's start your day with great coffee</Text>
        </View>
        <View style={styles.logoContainer}>
          <Coffee size={32} color="#8B4513" />
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Award size={24} color="#FF6B35" />
          <Text style={styles.statNumber}>420</Text>
          <Text style={styles.statLabel}>Reward Points</Text>
        </View>
        <View style={styles.statCard}>
          <Clock size={24} color="#8B4513" />
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Orders This Month</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Today</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.horizontalList}>
            {featuredCoffees.map((coffee) => (
              <View key={coffee.id} style={styles.featuredCard}>
                <CoffeeCard coffee={coffee} />
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Choices</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        {popularCoffees.map((coffee) => (
          <CoffeeCard key={coffee.id} coffee={coffee} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginTop: 4,
  },
  logoContainer: {
    backgroundColor: '#F5F5DC',
    padding: 12,
    borderRadius: 50,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2D2D2D',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D2D2D',
  },
  seeAllText: {
    fontSize: 14,
    color: '#8B4513',
    fontWeight: '500',
  },
  horizontalList: {
    flexDirection: 'row',
    paddingHorizontal: 12,
  },
  featuredCard: {
    width: 280,
    marginHorizontal: 8,
  },
});