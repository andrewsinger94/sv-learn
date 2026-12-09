import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { Exercise, BugExercise, FillExercise, WaveformExercise } from '../types';
import { QuizCard } from './QuizCard';

interface ExerciseViewProps {
  exercise: Exercise;
  onAnswered: (correct: boolean) => void;
}

const MONO = 'Courier';

const Feedback: React.FC<{ correct: boolean; explanation: string }> = ({ correct, explanation }) => (
  <View style={[styles.feedback, correct ? styles.feedbackOk : styles.feedbackBad]}>
    <Text style={styles.feedbackTitle}>{correct ? 'Correct!' : 'Not quite'}</Text>
    <Text style={styles.feedbackBody}>{explanation}</Text>
  </View>
);

const CheckButton: React.FC<{ enabled: boolean; onPress: () => void }> = ({ enabled, onPress }) => (
  <TouchableOpacity
    style={[styles.checkBtn, !enabled && styles.checkBtnDisabled]}
    onPress={onPress}
    disabled={!enabled}
    activeOpacity={0.8}
  >
    <Text style={styles.checkBtnText}>Check</Text>
  </TouchableOpacity>
);

const BugView: React.FC<{ exercise: BugExercise; onAnswered: (c: boolean) => void }> = ({ exercise, onAnswered }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const check = () => {
    setChecked(true);
    onAnswered(selected === exercise.bugLine);
  };

  return (
    <View>
      <Text style={styles.question}>{exercise.question}</Text>
      <View style={styles.codeBox}>
        {exercise.lines.map((line, i) => {
          const isSel = selected === i;
          const isBug = i === exercise.bugLine;
          const rowStyle = [
            styles.codeRow,
            isSel && !checked && styles.rowSelected,
            checked && isBug && styles.rowCorrect,
            checked && isSel && !isBug && styles.rowWrong,
          ];
          return (
            <TouchableOpacity key={i} style={rowStyle} disabled={checked} onPress={() => setSelected(i)} activeOpacity={0.7}>
              <Text style={styles.lineNo}>{i + 1}</Text>
              <Text style={styles.codeText}>{line || ' '}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {!checked && <CheckButton enabled={selected !== null} onPress={check} />}
      {checked && <Feedback correct={selected === exercise.bugLine} explanation={exercise.explanation} />}
    </View>
  );
};

const splitBlanks = (line: string): (string | number)[] =>
  line.split(/(\{\{\d+\}\})/).filter(Boolean).map((p) => {
    const m = p.match(/^\{\{(\d+)\}\}$/);
    return m ? Number(m[1]) : p;
  });

const FillView: React.FC<{ exercise: FillExercise; onAnswered: (c: boolean) => void }> = ({ exercise, onAnswered }) => {
  const [filled, setFilled] = useState<(number | null)[]>(exercise.blanks.map(() => null)); // chip index per blank
  const [checked, setChecked] = useState(false);

  const used = new Set(filled.filter((v): v is number => v !== null));
  const allFilled = filled.every((v) => v !== null);
  const isCorrectAt = (b: number) => filled[b] !== null && exercise.chips[filled[b] as number] === exercise.blanks[b];
  const allCorrect = exercise.blanks.every((_, b) => isCorrectAt(b));

  const pickChip = (chipIdx: number) => {
    const first = filled.indexOf(null);
    if (checked || first === -1 || used.has(chipIdx)) return;
    setFilled(filled.map((v, i) => (i === first ? chipIdx : v)));
  };

  const clearBlank = (b: number) => {
    if (checked) return;
    setFilled(filled.map((v, i) => (i === b ? null : v)));
  };

  const check = () => {
    setChecked(true);
    onAnswered(allCorrect);
  };

  return (
    <View>
      <Text style={styles.question}>{exercise.question}</Text>
      <View style={styles.codeBox}>
        {exercise.lines.map((line, i) => (
          <View key={i} style={styles.codeRow}>
            <Text style={styles.lineNo}>{i + 1}</Text>
            <Text style={styles.codeText}>
              {splitBlanks(line).map((part, j) => {
                if (typeof part === 'string') return part;
                const chipIdx = filled[part];
                const text = chipIdx === null ? '    ' : exercise.chips[chipIdx];
                const style = [
                  styles.blank,
                  chipIdx !== null && styles.blankFilled,
                  checked && (isCorrectAt(part) ? styles.blankOk : styles.blankBad),
                ];
                return (
                  <Text key={j} style={style} onPress={() => clearBlank(part)}>
                    {` ${text} `}
                  </Text>
                );
              })}
            </Text>
          </View>
        ))}
      </View>

      {checked && !allCorrect && (
        <Text style={styles.answerLine}>Answer: {exercise.blanks.join('  ,  ')}</Text>
      )}

      <View style={styles.chipRow}>
        {exercise.chips.map((chip, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.chip, used.has(i) && styles.chipUsed]}
            onPress={() => pickChip(i)}
            disabled={used.has(i) || checked}
            activeOpacity={0.7}
          >
            <Text style={styles.chipText}>{chip}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {!checked && <CheckButton enabled={allFilled} onPress={check} />}
      {checked && <Feedback correct={allCorrect} explanation={exercise.explanation} />}
    </View>
  );
};

const CELL = 34;
const NAME_W = 52;

const WaveRow: React.FC<{
  name: string;
  values: (number | null)[];
  onTap?: (i: number) => void;
  status?: (boolean | null)[];
}> = ({ name, values, onTap, status }) => (
  <View style={styles.waveRow}>
    <Text style={styles.waveName}>{name}</Text>
    {values.map((v, i) => {
      const st = status?.[i];
      const cellStyle = [
        styles.cell,
        v === 1 && styles.cellHigh,
        onTap && styles.cellEditable,
        st === true && styles.cellOk,
        st === false && styles.cellBad,
      ];
      const content = (
        <Text style={[styles.cellText, v === null && styles.cellUnknown]}>{v === null ? '?' : v}</Text>
      );
      return onTap ? (
        <TouchableOpacity key={i} style={cellStyle} onPress={() => onTap(i)} activeOpacity={0.6}>
          {content}
        </TouchableOpacity>
      ) : (
        <View key={i} style={cellStyle}>
          {content}
        </View>
      );
    })}
  </View>
);

const WaveView: React.FC<{ exercise: WaveformExercise; onAnswered: (c: boolean) => void }> = ({
  exercise,
  onAnswered,
}) => {
  const n = exercise.target.answer.length;
  const [vals, setVals] = useState<(number | null)[]>(Array(n).fill(null));
  const [checked, setChecked] = useState(false);

  const cycle = (i: number) => {
    if (checked) return;
    setVals(vals.map((v, idx) => (idx === i ? (v === null ? 0 : v === 0 ? 1 : 0) : v)));
  };

  const allSet = vals.every((v) => v !== null);
  const allCorrect = vals.every((v, i) => v === exercise.target.answer[i]);
  const status = checked ? vals.map((v, i) => v === exercise.target.answer[i]) : undefined;

  const check = () => {
    setChecked(true);
    onAnswered(allCorrect);
  };

  return (
    <View>
      <Text style={styles.question}>{exercise.question}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.waveBox}>
        <View>
          <View style={styles.waveRow}>
            <Text style={styles.waveName} />
            {exercise.clock.map((label, i) => (
              <Text key={i} style={styles.waveHeader}>
                {label}
              </Text>
            ))}
          </View>
          {exercise.given.map((row) => (
            <WaveRow key={row.name} name={row.name} values={row.values} />
          ))}
          <WaveRow name={exercise.target.name} values={vals} onTap={cycle} status={status} />
          {checked && !allCorrect && (
            <WaveRow name="expected" values={exercise.target.answer} />
          )}
        </View>
      </ScrollView>
      {!checked && <Text style={styles.hint}>Tap a cell to cycle ? / 0 / 1</Text>}
      {!checked && <CheckButton enabled={allSet} onPress={check} />}
      {checked && <Feedback correct={allCorrect} explanation={exercise.explanation} />}
    </View>
  );
};

export const ExerciseView: React.FC<ExerciseViewProps> = ({ exercise, onAnswered }) => {
  switch (exercise.type) {
    case 'mcq':
      return (
        <QuizCard
          question={exercise.question}
          codeSnippet={exercise.codeSnippet}
          options={exercise.options}
          correctIndex={exercise.correctIndex}
          explanation={exercise.explanation}
          onAnswered={onAnswered}
        />
      );
    case 'bug':
      return (
        <View style={styles.card}>
          <BugView exercise={exercise} onAnswered={onAnswered} />
        </View>
      );
    case 'fill':
      return (
        <View style={styles.card}>
          <FillView exercise={exercise} onAnswered={onAnswered} />
        </View>
      );
    case 'waveform':
      return (
        <View style={styles.card}>
          <WaveView exercise={exercise} onAnswered={onAnswered} />
        </View>
      );
  }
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
  question: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: 10,
  },
  codeBox: {
    backgroundColor: colors.codeBg,
    borderWidth: 1,
    borderColor: colors.codeBorder,
    borderRadius: 10,
    paddingVertical: 6,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  rowSelected: {
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderLeftColor: colors.primary,
  },
  rowCorrect: {
    backgroundColor: 'rgba(16, 185, 129, 0.18)',
    borderLeftColor: colors.success,
  },
  rowWrong: {
    backgroundColor: 'rgba(239, 68, 68, 0.18)',
    borderLeftColor: colors.error,
  },
  lineNo: {
    width: 22,
    fontFamily: MONO,
    fontSize: 12,
    color: colors.codeComment,
  },
  codeText: {
    flex: 1,
    fontFamily: MONO,
    fontSize: 13,
    color: colors.codeText,
    lineHeight: 20,
  },
  blank: {
    fontFamily: MONO,
    color: colors.textMuted,
    backgroundColor: '#0F172A',
  },
  blankFilled: {
    color: colors.primary,
    fontWeight: '700',
  },
  blankOk: {
    color: colors.success,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  blankBad: {
    color: colors.error,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  answerLine: {
    marginTop: 8,
    fontFamily: MONO,
    fontSize: 12,
    color: colors.warning,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  chip: {
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  chipUsed: {
    opacity: 0.3,
  },
  chipText: {
    fontFamily: MONO,
    fontSize: 14,
    color: colors.textPrimary,
  },
  waveBox: {
    backgroundColor: colors.codeBg,
    borderWidth: 1,
    borderColor: colors.codeBorder,
    borderRadius: 10,
    padding: 8,
  },
  waveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  waveName: {
    width: NAME_W,
    fontFamily: MONO,
    fontSize: 12,
    color: colors.textSecondary,
  },
  waveHeader: {
    width: CELL,
    marginRight: 2,
    textAlign: 'center',
    fontSize: 10,
    color: colors.textMuted,
  },
  cell: {
    width: CELL,
    height: CELL,
    marginRight: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellHigh: {
    backgroundColor: 'rgba(6, 182, 212, 0.25)',
    borderColor: colors.primary,
  },
  cellEditable: {
    borderStyle: 'dashed',
    borderColor: colors.warning,
  },
  cellOk: {
    borderColor: colors.success,
    borderStyle: 'solid',
  },
  cellBad: {
    borderColor: colors.error,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderStyle: 'solid',
  },
  cellText: {
    fontFamily: MONO,
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cellUnknown: {
    color: colors.textMuted,
  },
  hint: {
    marginTop: 8,
    fontSize: 12,
    color: colors.textMuted,
  },
  checkBtn: {
    marginTop: 14,
    backgroundColor: colors.primary,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkBtnDisabled: {
    opacity: 0.35,
  },
  checkBtnText: {
    color: '#000',
    fontWeight: '800',
    fontSize: 15,
  },
  feedback: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  feedbackOk: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: colors.success,
  },
  feedbackBad: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: colors.error,
  },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  feedbackBody: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
});
