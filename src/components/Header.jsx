import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import theme from '../config/theme';

export default function Header({
  title,
  showBack = false,
  onBack,
  rightLabel,
  onRightPress,
}) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + theme.spacing.sm }]}>
      <TouchableOpacity
        style={styles.sideButton}
        onPress={onBack}
        disabled={!showBack}
        activeOpacity={0.7}
      >
        {showBack ? <Text style={styles.actionText}>Voltar</Text> : null}
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.sideButton}
        onPress={onRightPress}
        disabled={!rightLabel}
        activeOpacity={0.7}
      >
        {rightLabel ? <Text style={styles.actionText}>{rightLabel}</Text> : null}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
  },
  sideButton: {
    width: 72,
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  actionText: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
});