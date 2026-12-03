import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { modules } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import { Ionicons } from '@expo/vector-icons';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { progress } = useProgress();

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = progress.completedLessonIds.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Next up lesson
  const allLessons = modules.flatMap((m) => m.lessons);
  const nextLesson = allLessons.find((l) => !progress.completedLessonIds.includes(l.id)) || allLessons[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>SV LEARN</Text>
          <Text style={styles.appSubtitle}>SystemVerilog & UVM Mastery</Text>
        </View>
        <View style={styles.streakBadge}>
          <Ionicons name="flame" size={18} color="#F59E0B" />
          <Text style={styles.streakText}>{progress.streakDays}d Streak</Text>
        </View>
      </View>

      {/* Mastery Card */}
      <View style={styles.masteryCard}>
        <View style={styles.masteryHeader}>
          <Text style={styles.masteryTitle}>Curriculum Mastery</Text>
          <Text style={styles.masteryPercent}>{progressPercent}%</Text>
        </View>
        <View style={styles.progressBarTrack}>
          <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
        </View>
        <Text style={styles.masterySubtext}>
          {completedCount} of {totalLessons} lessons completed
        </Text>
      </View>

      {/* Up Next / Resume Lesson */}
      {nextLesson && (
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>RECOMMENDED NEXT STEP</Text>
          <TouchableOpacity
            style={styles.resumeCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('LessonDetail', { lessonId: nextLesson.id })}
          >
            <View style={styles.resumeCardContent}>
              <View style={styles.resumeBadge}>
                <Ionicons name="play" size={16} color={colors.primary} />
                <Text style={styles.resumeBadgeText}>Resume</Text>
              </View>
              <Text style={styles.resumeLessonTitle}>{nextLesson.title}</Text>
              <Text style={styles.resumeLessonSub}>{nextLesson.subtitle}</Text>
              <View style={styles.resumeFooter}>
                <Text style={styles.resumeMeta}>
                  <Ionicons name="time-outline" size={12} color={colors.textMuted} /> {nextLesson.durationMinutes} mins • {nextLesson.difficulty}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* Module Overview Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>CURRICULUM MODULES</Text>
        {modules.map((mod) => {
          const modCompleted = mod.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
          const modPercent = Math.round((modCompleted / mod.lessons.length) * 100);

          return (
            <TouchableOpacity
              key={mod.id}
              style={[styles.moduleCard, { borderLeftColor: mod.color }]}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Curriculum', { screen: 'CurriculumList', params: { moduleId: mod.id } })}
            >
              <View style={styles.moduleHeaderRow}>
                <Text style={styles.moduleTitle}>{mod.title}</Text>
                <Text style={[styles.modulePercent, { color: mod.color }]}>{modPercent}%</Text>
              </View>
              <Text style={styles.moduleDesc} numberOfLines={2}>
                {mod.description}
              </Text>
              <View style={styles.moduleFooter}>
                <Text style={styles.moduleLessonCount}>
                  {modCompleted}/{mod.lessons.length} Lessons Complete
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
    letterSpacing: 1.5,
  },
  appSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1,
    borderColor: '#F59E0B',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  streakText: {
    color: '#F59E0B',
    fontWeight: '700',
    fontSize: 12,
    marginLeft: 4,
  },
  masteryCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: 16,
    padding: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  masteryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  masteryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  masteryPercent: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.primary,
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: '#0F172A',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  masterySubtext: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 8,
  },
  section: {
    marginTop: 18,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 10,
  },
  resumeCard: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  resumeCardContent: {},
  resumeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  resumeBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  resumeLessonTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  resumeLessonSub: {
    fontSize: 13,
    color: colors.textSecondary,
    marginVertical: 4,
  },
  resumeFooter: {
    marginTop: 6,
  },
  resumeMeta: {
    fontSize: 12,
    color: colors.textMuted,
  },
  moduleCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
  },
  moduleHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moduleTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    flex: 1,
  },
  modulePercent: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  moduleDesc: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
    lineHeight: 16,
  },
  moduleFooter: {
    marginTop: 8,
  },
  moduleLessonCount: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
