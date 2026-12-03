import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../theme/colors';
import { SVCodeHighlighter } from './SVCodeHighlighter';

interface QuizCardProps {
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  onAnswered?: (isCorrect: boolean) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  question,
  codeSnippet,
  options,
  correctIndex,
  explanation,
  onAnswered,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  const handleSelect = (index: number) => {
    if (hasSubmitted) return;
    setSelectedIndex(index);
    setHasSubmitted(true);
    if (onAnswered) {
      onAnswered(index === correctIndex);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.questionText}>{question}</Text>

      {codeSnippet && <SVCodeHighlighter code={codeSnippet} />}

      <View style={styles.optionsList}>
        {options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrect = idx === correctIndex;

          let btnStyle: StyleProp<ViewStyle> = styles.optionBtn;
          let textStyle: StyleProp<TextStyle> = styles.optionText;

          if (hasSubmitted) {
            if (isCorrect) {
              btnStyle = [styles.optionBtn, styles.correctBtn];
              textStyle = [styles.optionText, styles.correctText];
            } else if (isSelected && !isCorrect) {
              btnStyle = [styles.optionBtn, styles.wrongBtn];
              textStyle = [styles.optionText, styles.wrongText];
            }
          } else if (isSelected) {
            btnStyle = [styles.optionBtn, styles.selectedBtn];
          }

          return (
            <TouchableOpacity
              key={idx}
              style={btnStyle}
              onPress={() => handleSelect(idx)}
              activeOpacity={0.7}
              disabled={hasSubmitted}
            >
              <View style={styles.optionIndexBadge}>
                <Text style={styles.optionIndexText}>
                  {String.fromCharCode(65 + idx)}
                </Text>
              </View>
              <Text style={textStyle}>{option}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {hasSubmitted && (
        <View
          style={[
            styles.explanationBox,
            selectedIndex === correctIndex ? styles.explanationSuccess : styles.explanationError,
          ]}
        >
          <Text style={styles.explanationTitle}>
            {selectedIndex === correctIndex ? ' Correct!' : ' Incorrect'}
          </Text>
          <Text style={styles.explanationBody}>{explanation}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: 14,
    padding: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: 8,
  },
  optionsList: {
    marginTop: 10,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  selectedBtn: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
  },
  correctBtn: {
    borderColor: colors.success,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  wrongBtn: {
    borderColor: colors.error,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  optionIndexBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  optionIndexText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.primary,
  },
  optionText: {
    fontSize: 14,
    color: colors.textPrimary,
    flex: 1,
  },
  correctText: {
    color: colors.success,
    fontWeight: '600',
  },
  wrongText: {
    color: colors.error,
    fontWeight: '600',
  },
  explanationBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  explanationSuccess: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: colors.success,
  },
  explanationError: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: colors.error,
  },
  explanationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  explanationBody: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});
