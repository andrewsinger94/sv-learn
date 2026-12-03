import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { quizQuestions } from '../data/quizzes';
import { QuizCard } from '../components/QuizCard';
import { useProgress } from '../context/ProgressContext';
import { Ionicons } from '@expo/vector-icons';

export const QuizScreen: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [answeredMap, setAnsweredMap] = useState<Record<number, boolean>>({});
  const { saveQuizScore } = useProgress();

  const currentQ = quizQuestions[currentIdx];
  const isLastQuestion = currentIdx === quizQuestions.length - 1;
  const isFinished = Object.keys(answeredMap).length === quizQuestions.length && isLastQuestion && answeredMap[currentIdx] !== undefined;

  const handleAnswer = (isCorrect: boolean) => {
    if (answeredMap[currentIdx] !== undefined) return;

    setAnsweredMap((prev) => ({ ...prev, [currentIdx]: isCorrect }));
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = async () => {
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      await saveQuizScore('all_topics', score, quizQuestions.length);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setScore(0);
    setAnsweredMap({});
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageHeader}>SystemVerilog Challenge</Text>
      <Text style={styles.pageSub}>Test your RTL and verification engineering skills</Text>

      {/* Progress Counter */}
      <View style={styles.progressRow}>
        <Text style={styles.counterText}>
          Question {currentIdx + 1} of {quizQuestions.length}
        </Text>
        <Text style={styles.scoreText}>
          Score: {score}/{quizQuestions.length}
        </Text>
      </View>

      <View style={styles.topicBadge}>
        <Text style={styles.topicText}>{currentQ.topicTitle}</Text>
      </View>

      <QuizCard
        key={currentQ.id}
        question={currentQ.question}
        codeSnippet={currentQ.codeSnippet}
        options={currentQ.options}
        correctIndex={currentQ.correctIndex}
        explanation={currentQ.explanation}
        onAnswered={handleAnswer}
      />

      {/* Controls */}
      <View style={styles.controlRow}>
        {answeredMap[currentIdx] !== undefined && !isLastQuestion && (
          <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.8}>
            <Text style={styles.nextBtnText}>Next Question</Text>
            <Ionicons name="arrow-forward" size={18} color="#000" />
          </TouchableOpacity>
        )}

        {isFinished && (
          <View style={styles.resultBox}>
            <Text style={styles.resultTitle}>Challenge Completed!</Text>
            <Text style={styles.resultScore}>
              Final Score: {score} / {quizQuestions.length} (
              {Math.round((score / quizQuestions.length) * 100)}%)
            </Text>
            <TouchableOpacity style={styles.restartBtn} onPress={handleRestart} activeOpacity={0.8}>
              <Ionicons name="refresh" size={18} color="#000" style={{ marginRight: 6 }} />
              <Text style={styles.restartBtnText}>Retry Quiz</Text>
            </TouchableOpacity>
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
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  scoreText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.success,
  },
  topicBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1E293B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  topicText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  controlRow: {
    marginTop: 10,
  },
  nextBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnText: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 15,
    marginRight: 6,
  },
  resultBox: {
    backgroundColor: colors.surfaceCard,
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    marginTop: 10,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  resultScore: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '700',
    marginVertical: 8,
  },
  restartBtn: {
    flexDirection: 'row',
    backgroundColor: colors.success,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 8,
    alignItems: 'center',
  },
  restartBtnText: {
    color: '#000',
    fontWeight: '800',
    fontSize: 14,
  },
});
