import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { modules } from '../data/curriculum';
import { exercises } from '../data/exercises';
import { Exercise } from '../types';
import { ExerciseView } from '../components/ExerciseView';
import { useProgress } from '../context/ProgressContext';

const SESSION_SIZE = 10;
const MIXED = 'all';

const shuffle = <T,>(items: T[]): T[] => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const poolFor = (scope: string): Exercise[] =>
  scope === MIXED ? exercises : exercises.filter((e) => e.moduleId === scope);

export const PracticeScreen: React.FC = () => {
  const { progress, saveQuizScore } = useProgress();
  const [scope, setScope] = useState<string | null>(null);
  const [queue, setQueue] = useState<Exercise[]>([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [done, setDone] = useState(false);

  const start = (s: string) => {
    setQueue(shuffle(poolFor(s)).slice(0, SESSION_SIZE));
    setScope(s);
    setIdx(0);
    setScore(0);
    setAnswered(false);
    setDone(false);
  };

  const handleAnswered = (correct: boolean) => {
    setAnswered(true);
    if (correct) setScore((s) => s + 1);
  };

  const handleNext = async () => {
    if (idx < queue.length - 1) {
      setIdx(idx + 1);
      setAnswered(false);
      return;
    }
    setDone(true);
    if (scope) await saveQuizScore(`practice:${scope}`, score, queue.length);
  };

  if (scope === null) {
    const rows = [{ id: MIXED, title: 'Mixed (all modules)' }, ...modules.map((m) => ({ id: m.id, title: m.title }))];
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.header}>Practice</Text>
        <Text style={styles.sub}>Quick taps, no typing. {SESSION_SIZE} random exercises per session.</Text>
        {rows.map((r) => {
          const count = poolFor(r.id).length;
          const last = progress.quizScores[`practice:${r.id}`];
          return (
            <TouchableOpacity
              key={r.id}
              style={styles.moduleCard}
              onPress={() => start(r.id)}
              disabled={count === 0}
              activeOpacity={0.8}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.moduleTitle}>{r.title}</Text>
                <Text style={styles.moduleMeta}>
                  {count} exercises{last ? `  ·  last ${last.score}/${last.total}` : ''}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  }

  if (done) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Session complete</Text>
          <Text style={styles.resultScore}>
            {score} / {queue.length} ({Math.round((score / queue.length) * 100)}%)
          </Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => start(scope)} activeOpacity={0.8}>
            <Text style={styles.primaryBtnText}>Another round</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => setScope(null)} activeOpacity={0.8}>
            <Text style={styles.secondaryBtnText}>Choose module</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  const current = queue[idx];
  const isLast = idx === queue.length - 1;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => setScope(null)} hitSlop={10}>
          <Text style={styles.quit}>Quit</Text>
        </TouchableOpacity>
        <Text style={styles.counter}>
          {idx + 1} / {queue.length}
        </Text>
        <Text style={styles.score}>Score {score}</Text>
      </View>

      <View style={styles.badges}>
        <Text style={styles.badge}>{current.type === 'mcq' ? 'multiple choice' : current.type}</Text>
        <Text style={styles.badge}>{current.difficulty}</Text>
      </View>

      <ExerciseView key={current.id} exercise={current} onAnswered={handleAnswered} />

      {answered && (
        <TouchableOpacity style={styles.primaryBtn} onPress={handleNext} activeOpacity={0.8}>
          <Text style={styles.primaryBtnText}>{isLast ? 'Finish' : 'Next'}</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 40 },
  header: { fontSize: 22, fontWeight: '800', color: colors.textPrimary, marginTop: 8 },
  sub: { fontSize: 13, color: colors.textSecondary, marginTop: 2, marginBottom: 16 },
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  moduleTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  moduleMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 3 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  quit: { fontSize: 13, fontWeight: '700', color: colors.textMuted },
  counter: { fontSize: 13, fontWeight: '700', color: colors.primary },
  score: { fontSize: 13, fontWeight: '700', color: colors.success },
  badges: { flexDirection: 'row', marginBottom: 4 },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    backgroundColor: colors.surfaceCard,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    overflow: 'hidden',
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { color: '#000', fontWeight: '800', fontSize: 15 },
  secondaryBtn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignSelf: 'stretch',
  },
  secondaryBtnText: { color: colors.textPrimary, fontWeight: '700', fontSize: 15 },
  resultBox: {
    backgroundColor: colors.surfaceCard,
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'stretch',
    marginTop: 20,
  },
  resultTitle: { fontSize: 18, fontWeight: '800', color: colors.textPrimary, textAlign: 'center' },
  resultScore: { fontSize: 20, color: colors.primary, fontWeight: '800', textAlign: 'center', marginVertical: 12 },
});
