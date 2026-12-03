import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { colors } from '../theme/colors';

interface SVCodeHighlighterProps {
  code: string;
  caption?: string;
}

const SV_KEYWORDS = new Set([
  'module', 'endmodule', 'interface', 'endinterface', 'package', 'endpackage',
  'class', 'endclass', 'function', 'endfunction', 'task', 'endtask',
  'always_comb', 'always_ff', 'always_latch', 'initial', 'begin', 'end',
  'case', 'endcase', 'default', 'if', 'else', 'for', 'repeat', 'forever',
  'typedef', 'struct', 'enum', 'packed', 'union', 'virtual', 'extends', 'this',
  'super', 'new', 'rand', 'randc', 'constraint', 'inside', 'dist', 'solve', 'before',
  'property', 'endproperty', 'sequence', 'endsequence', 'assert', 'cover', 'assume',
  'disable', 'iff', 'posedge', 'negedge', 'modport', 'input', 'output', 'inout',
  'fork', 'join', 'join_any', 'join_none', 'return'
]);

const SV_TYPES = new Set([
  'logic', 'bit', 'byte', 'shortint', 'int', 'longint', 'real', 'shortreal',
  'void', 'string', 'time', 'wire', 'reg', 'integer'
]);

export const SVCodeHighlighter: React.FC<SVCodeHighlighterProps> = ({ code, caption }) => {
  const lines = code.trim().split('\n');

  const renderTokenizedLine = (line: string, lineIndex: number) => {
    // Check if whole line is comment
    const trimmed = line.trim();
    if (trimmed.startsWith('//')) {
      return (
        <Text key={lineIndex} style={styles.commentText}>
          {line}
        </Text>
      );
    }

    // Split line into tokens preserving symbols/whitespace
    const parts = line.split(/(\/\/.+$|`\w+|[a-zA-Z_$][a-zA-Z0-9_$]*|[0-9]+'[a-zA-Z0-9]+|\b\d+\b|"[^"]*"|[^\s\w])/g);

    return (
      <Text key={lineIndex} style={styles.codeLine}>
        {parts.map((part, pIdx) => {
          if (!part) return null;

          if (part.startsWith('//')) {
            return (
              <Text key={pIdx} style={styles.commentText}>
                {part}
              </Text>
            );
          }

          if (part.startsWith('"') && part.endsWith('"')) {
            return (
              <Text key={pIdx} style={styles.stringText}>
                {part}
              </Text>
            );
          }

          if (part.startsWith('$') || part.startsWith('`')) {
            return (
              <Text key={pIdx} style={styles.systemTaskText}>
                {part}
              </Text>
            );
          }

          if (SV_KEYWORDS.has(part)) {
            return (
              <Text key={pIdx} style={styles.keywordText}>
                {part}
              </Text>
            );
          }

          if (SV_TYPES.has(part)) {
            return (
              <Text key={pIdx} style={styles.typeText}>
                {part}
              </Text>
            );
          }

          if (/^[0-9]+'[a-zA-Z0-9]+$|^\d+$/.test(part)) {
            return (
              <Text key={pIdx} style={styles.numberText}>
                {part}
              </Text>
            );
          }

          if (['|->', '|=>', '##', '<=', '=', '&&', '||', '^', '&', '|', '~'].includes(part)) {
            return (
              <Text key={pIdx} style={styles.operatorText}>
                {part}
              </Text>
            );
          }

          return (
            <Text key={pIdx} style={styles.defaultText}>
              {part}
            </Text>
          );
        })}
      </Text>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.dotContainer}>
          <View style={[styles.dot, { backgroundColor: '#EF4444' }]} />
          <View style={[styles.dot, { backgroundColor: '#F59E0B' }]} />
          <View style={[styles.dot, { backgroundColor: '#10B981' }]} />
          <Text style={styles.langTag}>SystemVerilog</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.codeScroll}>
        <View style={styles.codeContainer}>
          <View style={styles.lineNumbers}>
            {lines.map((_, i) => (
              <Text key={i} style={styles.lineNumberText}>
                {i + 1}
              </Text>
            ))}
          </View>
          <View style={styles.codeContent}>
            {lines.map((line, i) => (
              <View key={i} style={styles.lineRow}>
                {renderTokenizedLine(line, i)}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {caption && <Text style={styles.captionText}>{caption}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
    backgroundColor: colors.codeBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.codeBorder,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#0F1626',
    borderBottomWidth: 1,
    borderBottomColor: colors.codeBorder,
  },
  dotContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  langTag: {
    marginLeft: 8,
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  codeScroll: {
    padding: 12,
  },
  codeContainer: {
    flexDirection: 'row',
  },
  lineNumbers: {
    paddingRight: 12,
    borderRightWidth: 1,
    borderRightColor: '#1E293B',
    marginRight: 12,
  },
  lineNumberText: {
    fontFamily: 'Courier',
    fontSize: 13,
    lineHeight: 20,
    color: '#475569',
    textAlign: 'right',
  },
  codeContent: {
    flex: 1,
  },
  lineRow: {
    height: 20,
    justifyContent: 'center',
  },
  codeLine: {
    fontFamily: 'Courier',
    fontSize: 13,
    lineHeight: 20,
  },
  defaultText: {
    color: colors.codeText,
    fontFamily: 'Courier',
  },
  keywordText: {
    color: colors.codeKeyword,
    fontWeight: 'bold',
    fontFamily: 'Courier',
  },
  typeText: {
    color: colors.codeType,
    fontWeight: '600',
    fontFamily: 'Courier',
  },
  systemTaskText: {
    color: colors.codeFunction,
    fontFamily: 'Courier',
  },
  stringText: {
    color: colors.codeString,
    fontFamily: 'Courier',
  },
  numberText: {
    color: colors.codeNumber,
    fontFamily: 'Courier',
  },
  commentText: {
    color: colors.codeComment,
    fontStyle: 'italic',
    fontFamily: 'Courier',
  },
  operatorText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontFamily: 'Courier',
  },
  captionText: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12,
    color: colors.textSecondary,
    backgroundColor: '#0F1626',
    borderTopWidth: 1,
    borderTopColor: colors.codeBorder,
    fontStyle: 'italic',
  },
});
