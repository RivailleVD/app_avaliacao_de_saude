import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import theme from '../config/theme';
import Estrelas from './Estrelas';

function formatarData(valor) {
  if (!valor) {
    return '';
  }

  if (valor?.toDate) {
    return valor.toDate().toLocaleDateString('pt-BR');
  }

  if (valor instanceof Date) {
    return valor.toLocaleDateString('pt-BR');
  }

  return '';
}

export default function CardAvaliacao({ avaliacao }) {
  const nome =
    avaliacao?.usuarioNome ||
    avaliacao?.usuarioEmail ||
    'Usuário';
  const data = formatarData(avaliacao?.criadoEm);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.name}>{nome}</Text>
        {data ? <Text style={styles.date}>{data}</Text> : null}
      </View>

      <Estrelas nota={avaliacao?.nota} tamanho={16} />

      <Text style={styles.comment}>{avaliacao?.comentario}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
    ...theme.shadow,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  name: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  date: {
    color: theme.colors.muted,
    fontSize: 12,
  },
  comment: {
    color: theme.colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
});