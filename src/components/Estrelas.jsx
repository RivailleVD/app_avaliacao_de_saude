import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import theme from '../config/theme';

export default function Estrelas({ nota = 0, tamanho = 18 }) {
  const valor = Math.max(0, Math.min(5, Math.round(Number(nota) || 0)));

  return (
    <View style={styles.container}>
      {Array.from({ length: 5 }).map((_, index) => {
        const preenchida = index < valor;

        return (
          <Text
            key={index}
            style={[
              styles.star,
              {
                fontSize: tamanho,
                color: preenchida ? theme.colors.star : theme.colors.border,
              },
            ]}
          >
            ★
          </Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 2,
  },
  star: {
    fontWeight: '700',
  },
});