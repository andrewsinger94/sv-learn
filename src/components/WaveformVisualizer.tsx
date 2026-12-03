import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

interface WaveformVisualizerProps {
  timing: {
    clock: string[];
    signals: { name: string; values: (string | number)[] }[];
    annotation: string;
  };
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({ timing }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Timing Diagram / SVA Trace</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
        <View style={styles.chartWrapper}>
          {/* Clock header ticks */}
          <View style={styles.row}>
            <View style={styles.sigLabelCol}>
              <Text style={styles.labelHeader}>Cycle</Text>
            </View>
            <View style={styles.cyclesRow}>
              {timing.clock.map((clk, idx) => (
                <View key={idx} style={styles.cycleHeaderCell}>
                  <Text style={styles.cycleHeaderText}>{clk}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Signals */}
          {timing.signals.map((sig, sIdx) => (
            <View key={sIdx} style={styles.row}>
              <View style={styles.sigLabelCol}>
                <Text style={styles.sigLabelText}>{sig.name}</Text>
              </View>
              <View style={styles.cyclesRow}>
                {sig.values.map((val, vIdx) => {
                  const isHigh = val === 1 || val === '1' || val === 'H';
                  return (
                    <View key={vIdx} style={styles.waveCell}>
                      <View
                        style={[
                          styles.waveBar,
                          isHigh ? styles.waveHigh : styles.waveLow,
                        ]}
                      >
                        <Text style={styles.waveValueText}>{String(val)}</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.annotationText}>{timing.annotation}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
    backgroundColor: '#0F172A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    overflow: 'hidden',
  },
  header: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#1E293B',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scroll: {
    padding: 12,
  },
  chartWrapper: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  sigLabelCol: {
    width: 60,
    justifyContent: 'center',
  },
  labelHeader: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.textMuted,
  },
  sigLabelText: {
    fontFamily: 'Courier',
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.codeType,
  },
  cyclesRow: {
    flexDirection: 'row',
  },
  cycleHeaderCell: {
    width: 50,
    alignItems: 'center',
    borderLeftWidth: 1,
    borderLeftColor: '#334155',
    paddingVertical: 2,
  },
  cycleHeaderText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: 'bold',
  },
  waveCell: {
    width: 50,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderLeftWidth: 1,
    borderLeftColor: '#1E293B',
    backgroundColor: '#090D16',
  },
  waveBar: {
    width: '90%',
    height: 22,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveHigh: {
    backgroundColor: 'rgba(6, 182, 212, 0.25)',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  waveLow: {
    backgroundColor: 'rgba(100, 116, 139, 0.15)',
    borderWidth: 1,
    borderColor: '#475569',
  },
  waveValueText: {
    fontFamily: 'Courier',
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  footer: {
    padding: 10,
    backgroundColor: '#1E293B',
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  annotationText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
  },
});
