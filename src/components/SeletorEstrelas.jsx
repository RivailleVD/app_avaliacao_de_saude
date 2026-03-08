import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import theme from '../config/theme';

export default function SeletorEstrelas({ value = 0, onChange }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: 5 }).map((_, index) => {
        const nota = index + 1;
        const ativa = nota <= value;

        return (
          <Pressable
            key={nota}
            onPress={() => onChange?.(nota)}
            style={styles.button}
            hitSlop={8}
          >
            <Text
              style={[
                styles.star,
                { color: ativa ? theme.colors.star : theme.colors.border },
              ]}
            >
              ★
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 6,
  },
  button: {
    paddingVertical: 4,
  },
  star: {
    fontSize: 34,
    fontWeight: '700',
  },
});