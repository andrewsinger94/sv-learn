import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { modules } from '../data/curriculum';
import { referenceItems } from '../data/references';
import { useProgress } from '../context/ProgressContext';
import { Ionicons } from '@expo/vector-icons';

export const BookmarksScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { progress, toggleBookmarkLesson, toggleBookmarkReference } = useProgress();

  const allLessons = modules.flatMap((m) => m.lessons);
  const bookmarkedLessons = allLessons.filter((l) => progress.bookmarkedLessonIds.includes(l.id));
  const bookmarkedRefs = referenceItems.filter((r) => progress.bookmarkedReferenceIds.includes(r.id));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageHeader}>Saved Bookmarks</Text>
      <Text style={styles.pageSub}>Quick access to your saved lessons and reference cards</Text>

      {/* Bookmarked Lessons Section */}
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>SAVED LESSONS ({bookmarkedLessons.length})</Text>

        {bookmarkedLessons.map((lesson) => (
          <TouchableOpacity
            key={lesson.id}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('LessonDetail', { lessonId: lesson.id })}
          >
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{lesson.title}</Text>
              <Text style={styles.cardSub}>{lesson.subtitle}</Text>
            </View>
            <TouchableOpacity
              onPress={() => toggleBookmarkLesson(lesson.id)}
              style={styles.removeBtn}
            >
              <Ionicons name="bookmark" size={20} color={colors.primary} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        {bookmarkedLessons.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No lessons bookmarked yet.</Text>
          </View>
        )}
      </View>

      {/* Bookmarked Reference Section */}
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>SAVED REFERENCES ({bookmarkedRefs.length})</Text>

        {bookmarkedRefs.map((refItem) => (
          <View key={refItem.id} style={styles.card}>
            <View style={styles.cardBody}>
              <Text style={styles.refName}>{refItem.name}</Text>
              <Text style={styles.refCategory}>{refItem.category} • {refItem.standard}</Text>
              <Text style={styles.refSyntax}>{refItem.syntax}</Text>
            </View>
            <TouchableOpacity
              onPress={() => toggleBookmarkReference(refItem.id)}
              style={styles.removeBtn}
            >
              <Ionicons name="bookmark" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        ))}

        {bookmarkedRefs.length === 0 && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No reference items bookmarked yet.</Text>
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
    marginBottom: 16,
    marginTop: 2,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardBody: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  refName: {
    fontFamily: 'Courier',
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primary,
  },
  refCategory: {
    fontSize: 11,
    color: colors.textMuted,
    marginVertical: 2,
  },
  refSyntax: {
    fontFamily: 'Courier',
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  removeBtn: {
    padding: 6,
    marginLeft: 8,
  },
  emptyCard: {
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 12,
    color: colors.textMuted,
  },
});
