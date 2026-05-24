import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

type Props = {
  count: number;
  scrollX: SharedValue<number>;
  pageWidth: number;
  color: string;
};

export function PageDots({ count, scrollX, pageWidth, color }: Props) {
  if (count <= 1) return null;
  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, i) => (
        <Dot key={i} index={i} scrollX={scrollX} pageWidth={pageWidth} color={color} />
      ))}
    </View>
  );
}

function Dot({
  index,
  scrollX,
  pageWidth,
  color,
}: {
  index: number;
  scrollX: SharedValue<number>;
  pageWidth: number;
  color: string;
}) {
  const style = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * pageWidth, index * pageWidth, (index + 1) * pageWidth];
    const width = interpolate(scrollX.value, inputRange, [6, 22, 6], 'clamp');
    const opacity = interpolate(scrollX.value, inputRange, [0.35, 1, 0.35], 'clamp');
    return { width, opacity };
  });
  return <Animated.View style={[styles.dot, { backgroundColor: color }, style]} />;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
});
