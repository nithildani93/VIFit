import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VirtualFitTheme } from '../../theme';
import { styles } from './styles';

const { spacing } = VirtualFitTheme;

export default function SplashScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: Math.max(insets.top, spacing.screenTop),
          paddingBottom: Math.max(insets.bottom, spacing.screenBottom),
          paddingLeft: Math.max(insets.left, spacing.screenHorizontal),
          paddingRight: Math.max(insets.right, spacing.screenHorizontal),
        },
      ]}
    >
      <StatusBar style="dark" />
      <View style={styles.content}>
        <View style={styles.spacer} />
        <View style={styles.logoFrame}>
          <Image
            source={require('../../../assets/virtualfit-logo.png')}
            resizeMode="contain"
            accessibilityLabel="VirtualFit logo"
            style={styles.logo}
          />
        </View>
        <Text style={styles.wordmark}>VirtualFit</Text>
        <Text style={styles.subtitle}>Try On Instantly</Text>
        <View style={styles.spacer} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Get started"
          onPress={() => router.push('/terms')}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
}
