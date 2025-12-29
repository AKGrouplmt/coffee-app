import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { SearchBar } from '@/components/SearchBar';
import { CategoryFilter } from '@/components/CategoryFilter';
import { CoffeeCard } from '@/components/CoffeeCard';
import { coffeeData, categories } from '@/data/coffeeData';

export default function MenuScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCoffees = useMemo(() => {
    let filtered = coffeeData;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(coffee => coffee.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(coffee =>
        coffee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coffee.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const renderCoffeeItem = ({ item }: { item: any }) => (
    <CoffeeCard coffee={item} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search for your favorite coffee..."
        />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
      </View>

      <FlatList
        data={filteredCoffees}
        renderItem={renderCoffeeItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  listContent: {
    padding: 12,
  },
  row: {
    justifyContent: 'space-around',
  },
});
