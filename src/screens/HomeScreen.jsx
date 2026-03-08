import React, { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import theme from '../config/theme';
import Header from '../components/Header.jsx';
import Loading from '../components/Loading.jsx';
import { getUsuarioAtual, sair } from '../services/auth';
import { listarUnidades } from '../services/unidades';

export default function HomeScreen({ navigation }) {
  const [unidades, setUnidades] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregarUnidades = useCallback(async () => {
    try {
      setLoading(true);
      const dados = await listarUnidades();
      setUnidades(dados);
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarUnidades();
    }, [carregarUnidades])
  );

  function handleLogout() {
    Alert.alert('Sair', 'Deseja encerrar a sessão?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          try {
            await sair();
          } catch (error) {
            Alert.alert('Erro', error.message);
          }
        },
      },
    ]);
  }

  const usuario = getUsuarioAtual();
  const nome = usuario?.displayName || usuario?.email || 'usuário';

  return (
    <View style={styles.screen}>
      <Header title="VozSUS" rightLabel="Sair" onRightPress={handleLogout} />

      <View style={styles.greeting}>
        <Text style={styles.greetingTitle}>Olá, {nome}</Text>
        <Text style={styles.greetingSubtitle}>
          Escolha uma unidade para ver detalhes e avaliações.
        </Text>
      </View>

      {loading ? (
        <Loading label="Carregando unidades..." />
      ) : (
        <FlatList
          data={unidades}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.cardPressed,
              ]}
              onPress={() =>
                navigation.navigate('Detalhes', { unidadeId: item.id })
              }
            >
              <Text style={styles.cardTitle}>{item.nome}</Text>
              <Text style={styles.cardText}>
                {item.endereco || 'Endereço não informado'}
              </Text>
              <Text style={styles.cardText}>
                {[item.bairro, item.cidade].filter(Boolean).join(' • ') || 'Localização não informada'}
              </Text>
            </Pressable>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>Nenhuma unidade cadastrada</Text>
              <Text style={styles.emptyText}>
                Adicione documentos na coleção "unidades" do Firestore.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  greeting: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.sm,
  },
  greetingTitle: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: '700',
  },
  greetingSubtitle: {
    color: theme.colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4,
  },
  listContent: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    gap: 6,
    ...theme.shadow,
  },
  cardPressed: {
    opacity: 0.9,
  },
  cardTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  cardText: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  emptyContainer: {
    paddingTop: theme.spacing.xl,
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  emptyTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  emptyText: {
    color: theme.colors.muted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});