import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { modules } from '../data/curriculum';
import { useProgress } from '../context/ProgressContext';
import { Ionicons } from '@expo/vector-icons';

export const CurriculumScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { isLessonCompleted } = useProgress();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageHeader}>SystemVerilog Syllabus</Text>
      <Text style={styles.pageSub}>Bumper-to-bumper path from hardware basics to UVM</Text>

      {modules.map((mod, modIdx) => (
        <View key={mod.id} style={styles.moduleBlock}>
          <View style={styles.moduleHeader}>
            <View style={[styles.moduleIconBox, { backgroundColor: mod.color }]}>
              <Text style={styles.moduleNumber}>{modIdx + 1}</Text>
            </View>
            <View style={styles.moduleHeaderTextWrap}>
              <Text style={styles.moduleTitle}>{mod.title}</Text>
              <Text style={styles.moduleDesc}>{mod.description}</Text>
            </View>
          </View>

          <View style={styles.lessonList}>
            {mod.lessons.map((lesson) => {
              const completed = isLessonCompleted(lesson.id);

              return (
                <TouchableOpacity
                  key={lesson.id}
                  style={[styles.lessonCard, completed && styles.lessonCardCompleted]}
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('LessonDetail', { lessonId: lesson.id })}
                >
                  <View style={styles.lessonStatusCol}>
                    <Ionicons
                      name={completed ? 'checkmark-circle' : 'ellipse-outline'}
                      size={22}
                      color={completed ? colors.success : colors.textMuted}
                    />
                  </View>
                  <View style={styles.lessonInfoCol}>
                    <Text style={styles.lessonTitle}>{lesson.title}</Text>
                    <Text style={styles.lessonSub}>{lesson.subtitle}</Text>
                    <View style={styles.lessonMetaRow}>
                      <Text style={styles.lessonMeta}>
                        {lesson.durationMinutes} min • {lesson.difficulty}
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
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
    marginBottom: 18,
    marginTop: 4,
  },
  moduleBlock: {
    marginBottom: 24,
  },
  moduleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  moduleIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  moduleNumber: {
    color: '#000000',
    fontWeight: '900',
    fontSize: 14,
  },
  moduleHeaderTextWrap: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  moduleDesc: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  lessonList: {
    marginTop: 4,
  },
  lessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  lessonCardCompleted: {
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  lessonStatusCol: {
    marginRight: 12,
  },
  lessonInfoCol: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  lessonSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  lessonMetaRow: {
    marginTop: 4,
  },
  lessonMeta: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
