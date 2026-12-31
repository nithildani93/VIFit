import { StyleSheet } from 'react-native';
import { VirtualFitTheme } from '../../theme';

const { colors, layout, radius, spacing, touch, typography } = VirtualFitTheme;

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: layout.screenMaxWidth,
    alignSelf: 'center',
    alignItems: 'center',
    gap: spacing.elementGap,
  },
  spacer: {
    flex: 1,
  },
  logoFrame: {
    width: layout.logoSize,
    height: layout.logoSize,
    padding: layout.logoInset,
    borderRadius: radius.logo,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  wordmark: {
    color: colors.brandPrimary,
    fontFamily: 'Inter-Bold',
    fontSize: typography.wordmark.size,
    lineHeight: typography.wordmark.lineHeight,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.subtitle.size,
    lineHeight: typography.subtitle.lineHeight,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    minHeight: touch.minTarget + spacing.xs,
    paddingHorizontal: spacing.lg,
    borderWidth: layout.borderWidth,
    borderColor: colors.border,
    borderRadius: radius.button,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  buttonText: {
    color: colors.brandPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.button.size,
    lineHeight: typography.button.lineHeight,
    textAlign: 'center',
  },
});
