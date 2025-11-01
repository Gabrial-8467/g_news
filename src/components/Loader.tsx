import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Text, useTheme } from 'react-native-paper';

const Loader: React.FC<{ message?: string }> = ({ message = 'Loading News...' }) => {
  const { colors } = useTheme();
  const spinAnim = useRef(new Animated.Value(0)).current;

  // 🔄 Smooth rotation animation
  useEffect(() => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [spinAnim]);

  // Convert to rotation degrees
  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ rotate: spin }] }}>
        <ActivityIndicator size={50} animating={true} color={colors.primary} />
      </Animated.View>
      <Text style={[styles.text, { color: colors.primary }]}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Loader;
