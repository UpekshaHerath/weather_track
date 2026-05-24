import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { getGradient, type ConditionBucket } from '@/constants/gradients';

type Props = {
  bucket: ConditionBucket;
  scheme: 'light' | 'dark';
  children: ReactNode;
};

export function ConditionBackground({ bucket, scheme, children }: Props) {
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={getGradient(bucket, scheme)}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
