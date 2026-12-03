import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { modules } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import { SVCodeHighlighter } from '../components/SVCodeHighlighter';
import { WaveformVisualizer } from '../components/WaveformVisualizer';
import { QuizCard } from '../components/QuizCard';
import { Ionicons } from '@expo/vector-icons';

export const LessonDetailScreen: React.FC = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { lessonId } = route.params;
  const { isLessonCompleted, markLessonComplete, toggleBookmarkLesson, isLessonBookmarked } = useProgress();

  const allLessons = modules.flatMap((m) => m.lessons);
  const currentLessonIndex = allLessons.findIndex((l) => l.id === lessonId);
  const lesson = allLessons[currentLessonIndex] || allLessons[0];
  const nextLesson = allLessons[currentLessonIndex + 1];

  const completed = isLessonCompleted(lesson.id);
  const bookmarked = isLessonBookmarked(lesson.id);

  const handleComplete = async () => {
    await markLessonComplete(lesson.id);
    if (nextLesson) {
      Alert.alert('Lesson Complete!', 'Great work! Ready for the next lesson?', [
        { text: 'Stay Here', style: 'cancel' },
        { text: 'Next Lesson', onPress: () => navigation.replace('LessonDetail', { lessonId: nextLesson.id }) },
      ]);
    } else {
      Alert.alert('🎉 Curriculum Finished!', 'You have completed all lessons in this syllabus!');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Lesson Header */}
      <View style={styles.header}>
        <View style={styles.badgeRow}>
          <View style={styles.diffBadge}>
            <Text style={styles.diffBadgeText}>{lesson.difficulty}</Text>
          </View>
          <View style={styles.timeBadge}>
            <Ionicons name="time-outline" size={13} color={colors.textSecondary} />
            <Text style={styles.timeBadgeText}>{lesson.durationMinutes} min read</Text>
          </View>
          <TouchableOpacity
            style={styles.bookmarkBtn}
            onPress={() => toggleBookmarkLesson(lesson.id)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={bookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={bookmarked ? colors.primary : colors.textMuted}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.subtitle}>{lesson.subtitle}</Text>
      </View>

      {/* Sections */}
      {lesson.sections.map((section, sIdx) => (
        <View key={section.id || sIdx} style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.sectionBody}>{section.explanation}</Text>

          {section.codeSnippet && (
            <SVCodeHighlighter code={section.codeSnippet} caption={section.codeCaption} />
          )}

          {section.timingDiagram && <WaveformVisualizer timing={section.timingDiagram} />}

          {section.keyTakeaways && section.keyTakeaways.length > 0 && (
            <View style={styles.takeawaysBox}>
              <Text style={styles.takeawaysHeader}>💡 Key Engineering Takeaways</Text>
              {section.keyTakeaways.map((point, pIdx) => (
                <View key={pIdx} style={styles.takeawayRow}>
                  <Text style={styles.takeawayBullet}>•</Text>
                  <Text style={styles.takeawayText}>{point}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      ))}

      {/* Quick Check Question if present */}
      {lesson.quickCheckQuestion && (
        <View style={styles.quickCheckContainer}>
          <Text style={styles.quickCheckHeader}>Concept Check</Text>
          <QuizCard
            question={lesson.quickCheckQuestion.question}
            options={lesson.quickCheckQuestion.options}
            correctIndex={lesson.quickCheckQuestion.correctIndex}
            explanation={lesson.quickCheckQuestion.explanation}
          />
        </View>
      )}

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryHeader}>Summary</Text>
        <Text style={styles.summaryText}>{lesson.summary}</Text>
      </View>

      {/* Complete Button */}
      <TouchableOpacity
        style={[styles.completeButton, completed && styles.completeButtonDone]}
        activeOpacity={0.8}
        onPress={handleComplete}
      >
        <Ionicons
          name={completed ? 'checkmark-circle' : 'checkmark'}
          size={20}
          color="#000000"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.completeButtonText}>
          {completed ? 'Marked as Completed' : 'Complete Lesson'}
        </Text>
      </TouchableOpacity>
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
    paddingBottom: 50,
  },
  header: {
    marginBottom: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  diffBadge: {
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 8,
  },
  diffBadgeText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '700',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  timeBadgeText: {
    fontSize: 11,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  bookmarkBtn: {
    marginLeft: 'auto',
    padding: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.textPrimary,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  sectionCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  sectionBody: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  takeawaysBox: {
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.warning,
  },
  takeawaysHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.warning,
    marginBottom: 6,
  },
  takeawayRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  takeawayBullet: {
    color: colors.warning,
    fontSize: 14,
    marginRight: 6,
  },
  takeawayText: {
    flex: 1,
    fontSize: 13,
    color: colors.textPrimary,
    lineHeight: 18,
  },
  quickCheckContainer: {
    marginVertical: 10,
  },
  quickCheckHeader: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 4,
  },
  summaryCard: {
    backgroundColor: '#131D31',
    borderRadius: 12,
    padding: 14,
    marginVertical: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  summaryHeader: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 4,
  },
  summaryText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },
  completeButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
  },
  completeButtonDone: {
    backgroundColor: colors.success,
  },
  completeButtonText: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 15,
  },
});
