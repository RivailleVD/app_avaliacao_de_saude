import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import theme from '../config/theme';
import Header from '../components/Header.jsx';
import Loading from '../components/Loading.jsx';
import Estrelas from '../components/Estrelas.jsx';
import CardAvaliacao from '../components/CardAvaliacao.jsx';
import { buscarUnidadePorId } from '../services/unidades';
import { listarAvaliacoesPorUnidade } from '../services/avaliacoes';

function Campo({ label, value }) {
  if (!value) {
    return null;
  }

  return (
    <View style={styles.infoBlock}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function DetalhesScreen({ navigation, route }) {
  const unidadeId = route?.params?.unidadeId;
  const [unidade, setUnidade] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregarDados = useCallback(async () => {
    if (!unidadeId) {
      Alert.alert('Erro', 'Unidade inválida.');
      navigation.goBack();
      return;
    }

    try {
      setLoading(true);

      const [dadosUnidade, dadosAvaliacoes] = await Promise.all([
        buscarUnidadePorId(unidadeId),
        listarAvaliacoesPorUnidade(unidadeId),
      ]);

      setUnidade(dadosUnidade);
      setAvaliacoes(dadosAvaliacoes);
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  }, [navigation, unidadeId]);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [carregarDados])
  );

  const media = useMemo(() => {
    if (!avaliacoes.length) {
      return 0;
    }

    const soma = avaliacoes.reduce(
      (total, item) => total + (Number(item.nota) || 0),
      0
    );

    return soma / avaliacoes.length;
  }, [avaliacoes]);

  return (
    <View style={styles.screen}>
      <Header
        title={unidade?.nome || 'Detalhes'}
        showBack
        onBack={() => navigation.goBack()}
      />

      {loading ? (
        <Loading label="Carregando unidade..." />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.card}>
            <Text style={styles.unitTitle}>{unidade?.nome}</Text>

            <View style={styles.scoreRow}>
              <Estrelas nota={media} tamanho={18} />
              <Text style={styles.scoreText}>
                {avaliacoes.length
                  ? `${media.toFixed(1)} • ${avaliacoes.length} avaliação(ões)`
                  : 'Ainda sem avaliações'}
              </Text>
            </View>

            <Campo label="Endereço" value={unidade?.endereco} />
            <Campo label="Bairro" value={unidade?.bairro} />
            <Campo label="Cidade" value={unidade?.cidade} />
            <Campo label="Telefone" value={unidade?.telefone} />
            <Campo label="Horário" value={unidade?.horario} />
            <Campo label="Descrição" value={unidade?.descricao} />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() =>
              navigation.navigate('Avaliar', {
                unidadeId: unidade?.id,
                unidadeNome: unidade?.nome,
              })
            }
          >
            <Text style={styles.primaryButtonText}>Avaliar unidade</Text>
          </Pressable>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Avaliações</Text>

            {avaliacoes.length > 0 ? (
              <View style={styles.list}>
                {avaliacoes.map((item) => (
                  <CardAvaliacao key={item.id} avaliacao={item} />
                ))}
              </View>
            ) : (
              <Text style={styles.emptyText}>
                Nenhuma avaliação enviada até agora.
              </Text>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    ...theme.shadow,
  },
  unitTitle: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: '700',
  },
  scoreRow: {
    gap: 6,
  },
  scoreText: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  infoBlock: {
    gap: 4,
  },
  infoLabel: {
    color: theme.colors.muted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  infoValue: {
    color: theme.colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    paddingVertical: 15,
  },
  primaryButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.9,
  },
  section: {
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  list: {
    gap: theme.spacing.md,
  },
  emptyText: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
});