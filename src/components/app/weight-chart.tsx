import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';

import { AppText } from '@/components/ui/app-text';
import { useTheme } from '@/hooks/use-theme';
import type { Pet } from '@/mocks/pets';
import { weightChartPoints } from '@/utils/pet-selectors';

const CHART_WIDTH = 300;
const CHART_HEIGHT = 100;

export function WeightChart({ history }: { history: Pet['weightHistory'] }) {
  const theme = useTheme();
  const { points, dots } = weightChartPoints(history, CHART_WIDTH, CHART_HEIGHT);

  if (dots.length === 0) {
    return (
      <AppText variant="bodySmall" color="textMuted">
        No weight history yet.
      </AppText>
    );
  }

  return (
    <View>
      <Svg width="100%" height={CHART_HEIGHT} viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}>
        <Polyline points={points} fill="none" stroke={theme.accent} strokeWidth={2} />
        {dots.map((d, i) => (
          <Circle key={i} cx={d.x} cy={d.y} r={2.6} fill={theme.accent} />
        ))}
      </Svg>
      <View style={styles.labelsRow}>
        {dots.map((d, i) => (
          <AppText variant="caption" color="textFaint" key={i}>
            {d.label}
          </AppText>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
});
