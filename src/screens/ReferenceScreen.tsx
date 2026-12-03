import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { referenceItems } from '../data/references';
import { useProgress } from '../context/ProgressContext';
import { SVCodeHighlighter } from '../components/SVCodeHighlighter';
import { Ionicons } from '@expo/vector-icons';

const CATEGORIES = ['All', 'Datatypes', 'Keywords', 'System Tasks', 'Operators', 'UVM Macros'] as const;

export const ReferenceScreen: React.FC = () => {
  const [search, setSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { toggleBookmarkReference, isReferenceBookmarked } = useProgress();

  const filteredItems = referenceItems.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.syntax.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageHeader}>SystemVerilog Cheat Sheet</Text>
      <Text style={styles.pageSub}>IEEE 1800-2017 & UVM Reference Manual</Text>

      {/* Search Input */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textMuted} style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search keywords, $tasks, operators..."
          placeholderTextColor={colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Category Filter Pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catPill, isSelected && styles.catPillSelected]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.7}
            >
              <Text style={[styles.catPillText, isSelected && styles.catPillTextSelected]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Reference Cards */}
      <View style={styles.cardsList}>
        {filteredItems.map((item) => {
          const bookmarked = isReferenceBookmarked(item.id);

          return (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardName}>{item.name}</Text>
                  <Text style={styles.cardCategory}>{item.category} • {item.standard}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => toggleBookmarkReference(item.id)}
                  style={styles.bookmarkBtn}
                >
                  <Ionicons
                    name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={20}
                    color={bookmarked ? colors.primary : colors.textMuted}
                  />
                </TouchableOpacity>
              </View>

              <Text style={styles.cardDesc}>{item.description}</Text>

              <View style={styles.syntaxBox}>
                <Text style={styles.syntaxLabel}>SYNTAX</Text>
                <Text style={styles.syntaxText}>{item.syntax}</Text>
              </View>

              {item.example && (
                <View style={styles.exampleWrapper}>
                  <SVCodeHighlighter code={item.example} caption="Usage Example" />
                </View>
              )}
            </View>
          );
        })}

        {filteredItems.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="document-text-outline" size={40} color={colors.textMuted} />
            <Text style={styles.emptyText}>No matching items found for "{search}"</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  pageHeader: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 8,
  },
  pageSub: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 14,
    marginTop: 2,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 14,
  },
  catScroll: {
    marginBottom: 16,
  },
  catPill: {
    backgroundColor: colors.surfaceCard,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catPillSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  catPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  catPillTextSelected: {
    color: '#000000',
  },
  cardsList: {
    marginTop: 4,
  },
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  cardName: {
    fontFamily: 'Courier',
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  cardCategory: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  bookmarkBtn: {
    padding: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
    marginVertical: 6,
  },
  syntaxBox: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 10,
    marginTop: 6,
    borderLeftWidth: 3,
    borderLeftColor: colors.secondary,
  },
  syntaxLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.secondary,
    marginBottom: 2,
  },
  syntaxText: {
    fontFamily: 'Courier',
    fontSize: 13,
    color: colors.textPrimary,
  },
  exampleWrapper: {
    marginTop: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 10,
  },
});
