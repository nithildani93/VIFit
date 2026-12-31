import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VirtualFitTheme } from '../theme';

const { colors, gradients, layout, radius, spacing, touch, typography } = VirtualFitTheme;
const { illustration } = layout;

/**
 * @param {{ children: import('react').ReactNode, footer?: import('react').ReactNode, scroll?: boolean }} props
 */
export function AppPage({ children, footer, scroll = true }) {
  const insets = useSafeAreaInsets();
  const content = scroll ? (
    <ScrollView
      contentContainerStyle={ui.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={ui.scrollContent}>{children}</View>
  );

  return (
    <View
      style={[
        ui.page,
        {
          paddingTop: Math.max(insets.top, spacing.screenTop),
          paddingBottom: footer ? 0 : Math.max(insets.bottom, spacing.screenBottom),
          paddingLeft: Math.max(insets.left, spacing.screenHorizontal),
          paddingRight: Math.max(insets.right, spacing.screenHorizontal),
        },
      ]}
    >
      <StatusBar style="dark" />
      {content}
      {footer ? (
        <View
          style={[
            ui.footer,
            { paddingBottom: Math.max(insets.bottom, spacing.screenBottom) },
          ]}
        >
          {footer}
        </View>
      ) : null}
    </View>
  );
}

/**
 * @param {{ title: string, onBack?: () => void }} props
 */
export function PageHeader({ title, onBack }) {
  return (
    <View style={ui.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back"
        onPress={() => (onBack ? onBack() : router.back())}
        style={({ pressed }) => [ui.backButton, pressed && ui.pressed]}
      >
        <Text style={ui.backText}>‹</Text>
      </Pressable>
      <Text style={ui.headerTitle}>{title}</Text>
      <View style={ui.headerSpacer} />
    </View>
  );
}

/**
 * @param {{ title: string, subtitle?: string }} props
 */
export function ScreenTitle({ title, subtitle }) {
  return (
    <View style={ui.titleBlock}>
      <Text style={ui.title}>{title}</Text>
      {subtitle ? <Text style={ui.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

/**
 * @param {{ title: string, onPress?: () => void, variant?: 'primary' | 'secondary', disabled?: boolean, loading?: boolean, accessibilityLabel?: string }} props
 */
export function AppButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  accessibilityLabel,
}) {
  const secondary = variant === 'secondary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        ui.button,
        secondary && ui.secondaryButton,
        disabled && ui.disabledButton,
        pressed && !disabled && !secondary && ui.buttonPressed,
        pressed && secondary && ui.secondaryPressed,
      ]}
    >
      {secondary || disabled ? (
        <Text style={[ui.buttonText, secondary && ui.secondaryButtonText, disabled && ui.disabledText]}>
          {loading ? 'Please wait…' : title}
        </Text>
      ) : (
        <LinearGradient
          colors={gradients.primary}
          start={{ x: 0.08, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={ui.gradientButton}
        >
          {loading ? (
            <ActivityIndicator color={colors.textOnBrand} />
          ) : (
            <Text style={ui.buttonText}>{title}</Text>
          )}
        </LinearGradient>
      )}
    </Pressable>
  );
}

/**
 * @param {{ label?: string, value: string, onChangeText: (value: string) => void, placeholder?: string, keyboardType?: import('react-native').KeyboardTypeOptions, maxLength?: number, editable?: boolean }} props
 */
export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  maxLength,
  editable = true,
}) {
  return (
    <View style={ui.fieldGroup}>
      {label ? <Text style={ui.fieldLabel}>{label}</Text> : null}
      <TextInput
        accessibilityLabel={label || placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        keyboardType={keyboardType}
        maxLength={maxLength}
        editable={editable}
        style={ui.input}
      />
    </View>
  );
}

/**
 * @param {{ title?: string, children: import('react').ReactNode, tone?: 'default' | 'success' | 'error' }} props
 */
export function InfoBox({ title, children, tone = 'default' }) {
  return (
    <View style={[ui.infoBox, tone === 'success' && ui.successBox, tone === 'error' && ui.errorBox]}>
      {title ? <Text style={ui.infoTitle}>{title}</Text> : null}
      <Text style={ui.infoText}>{children}</Text>
    </View>
  );
}

/**
 * @param {{ title: string, action?: string, onAction?: () => void }} props
 */
export function SectionHeading({ title, action, onAction }) {
  return (
    <View style={ui.sectionHeading}>
      <Text style={ui.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable accessibilityRole="button" onPress={onAction} style={ui.sectionAction}>
          <Text style={ui.actionText}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/**
 * @param {{ title: string, subtitle?: string, selected?: boolean, onPress?: () => void, disabled?: boolean }} props
 */
export function ChoiceRow({ title, subtitle, selected = false, onPress, disabled = false }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        ui.choiceRow,
        selected && ui.choiceSelected,
        disabled && ui.disabledChoice,
        pressed && !disabled && ui.choicePressed,
      ]}
    >
      <View style={[ui.radio, selected && ui.radioSelected]}>
        {selected ? <View style={ui.radioDot} /> : null}
      </View>
      <View style={ui.choiceCopy}>
        <Text style={ui.choiceTitle}>{title}</Text>
        {subtitle ? <Text style={ui.choiceSubtitle}>{subtitle}</Text> : null}
      </View>
    </Pressable>
  );
}

/**
 * @param {{ color?: import('react-native').ColorValue, compact?: boolean }} props
 */
export function OutfitArt({ color = colors.garmentPlum, compact = false }) {
  return (
    <View style={[ui.outfitArt, compact && ui.compactArt]}>
      <View style={[ui.dressStrap, compact && ui.compactStrap, { backgroundColor: color }]} />
      <View style={[ui.dressBodice, compact && ui.compactBodice, { backgroundColor: color }]} />
      <View style={[ui.dressSkirt, compact && ui.compactSkirt, { borderBottomColor: color }]} />
    </View>
  );
}

/**
 * @param {{ clothingColor?: import('react-native').ColorValue, compact?: boolean }} props
 */
export function FashionFigure({ clothingColor = colors.garmentPlum, compact = false }) {
  return (
    <View style={[ui.figure, compact && ui.compactFigure]}>
      <View style={[ui.figureHead, compact && ui.compactHead]} />
      <View style={[ui.figureNeck, compact && ui.compactNeck]} />
      <View style={[ui.figureArm, ui.leftArm, compact && ui.compactArm]} />
      <View style={[ui.figureArm, ui.rightArm, compact && ui.compactArm]} />
      <View style={[ui.figureTorso, compact && ui.compactTorso, { backgroundColor: clothingColor }]} />
      <View style={[ui.figureLeg, ui.leftLeg, compact && ui.compactLeg]} />
      <View style={[ui.figureLeg, ui.rightLeg, compact && ui.compactLeg]} />
    </View>
  );
}

/**
 * @param {{ item: import('../features/virtualfit/products').Outfit, onPress: () => void }} props
 */
export function OutfitCard({ item, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, try on`}
      onPress={onPress}
      style={({ pressed }) => [ui.outfitCard, pressed && ui.cardPressed]}
    >
      <View style={ui.outfitImage}>
        <OutfitArt color={item.color} compact />
      </View>
      <Text numberOfLines={1} style={ui.outfitName}>{item.name}</Text>
      <Text style={ui.outfitAction}>Try On →</Text>
    </Pressable>
  );
}

/**
 * @param {{ active?: 'Home' | 'My Looks' | 'Profile' }} props
 */
export function BottomTabs({ active = 'Home' }) {
  const tabs = [
    { title: 'Home', path: '/home' },
    { title: 'My Looks', path: '/my-looks' },
    { title: 'Profile', path: '/profile' },
  ];
  return (
    <View style={ui.tabs}>
      {tabs.map((tab) => (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: active === tab.title }}
          key={tab.title}
          onPress={() => router.replace(tab.path)}
          style={({ pressed }) => [ui.tab, pressed && ui.pressed]}
        >
          <Text style={[ui.tabText, active === tab.title && ui.activeTabText]}>{tab.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const ui = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    width: '100%',
    maxWidth: layout.screenMaxWidth,
    alignSelf: 'center',
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  footer: {
    width: '100%',
    maxWidth: layout.screenMaxWidth,
    alignSelf: 'center',
    paddingTop: spacing.sm,
    gap: spacing.sm,
    backgroundColor: colors.background,
  },
  header: {
    minHeight: touch.minTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: touch.minTarget,
    height: touch.minTarget,
    justifyContent: 'center',
  },
  backText: {
    color: colors.brandPrimary,
    fontFamily: 'Inter',
    fontSize: typography.icon.size,
    lineHeight: typography.icon.lineHeight,
  },
  headerTitle: {
    flex: 1,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body.size,
    textAlign: 'center',
  },
  headerSpacer: {
    width: touch.minTarget,
  },
  titleBlock: {
    gap: spacing.xs,
  },
  title: {
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
    fontSize: typography.title.size,
    lineHeight: typography.title.lineHeight,
  },
  subtitle: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.body.size,
    lineHeight: typography.body.lineHeight,
  },
  button: {
    minHeight: touch.minTarget + spacing.xs,
    borderRadius: radius.button,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  gradientButton: {
    minHeight: touch.minTarget + spacing.xs,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.textOnBrand,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.button.size,
    lineHeight: typography.button.lineHeight,
    textAlign: 'center',
  },
  secondaryButton: {
    borderWidth: layout.borderWidth,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.brandPrimary,
  },
  buttonPressed: {
    backgroundColor: colors.brandPressed,
    opacity: 0.92,
  },
  secondaryPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  disabledButton: {
    borderWidth: layout.borderWidth,
    borderColor: colors.surfaceMuted,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  disabledText: {
    color: colors.textSecondary,
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  fieldLabel: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.caption.size,
    lineHeight: typography.caption.lineHeight,
  },
  input: {
    minHeight: touch.minTarget + spacing.xs,
    borderWidth: layout.borderWidth,
    borderColor: colors.surfaceMuted,
    borderRadius: radius.input,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    color: colors.textPrimary,
    fontFamily: 'Inter',
    fontSize: typography.body.size,
  },
  infoBox: {
    padding: spacing.lg,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    gap: spacing.xs,
  },
  successBox: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.success,
    borderWidth: layout.borderWidth,
  },
  errorBox: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.error,
    borderWidth: layout.borderWidth,
  },
  infoTitle: {
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.cardTitle.size,
    lineHeight: typography.cardTitle.lineHeight,
  },
  infoText: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.body.size,
    lineHeight: typography.body.lineHeight,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.sectionTitle.size,
    lineHeight: typography.sectionTitle.lineHeight,
  },
  sectionAction: {
    minHeight: touch.minTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  actionText: {
    color: colors.brandPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.label.size,
  },
  choiceRow: {
    minHeight: touch.minTarget + spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderWidth: layout.borderWidth,
    borderColor: colors.surfaceMuted,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  choiceSelected: {
    borderColor: colors.brandPrimary,
    backgroundColor: colors.surfaceMuted,
  },
  choicePressed: {
    opacity: 0.78,
  },
  disabledChoice: {
    opacity: 0.5,
  },
  radio: {
    width: spacing.xl,
    height: spacing.xl,
    borderWidth: layout.controlBorderWidth,
    borderColor: colors.border,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.brandPrimary,
  },
  radioDot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.brandPrimary,
  },
  choiceCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  choiceTitle: {
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body.size,
  },
  choiceSubtitle: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.caption.size,
    lineHeight: typography.caption.lineHeight,
  },
  outfitArt: {
    width: illustration.outfitWidth,
    height: layout.cardImageHeight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactArt: {
    width: illustration.compactOutfitWidth,
    height: layout.cardImageHeight - spacing.sm,
  },
  dressStrap: {
    width: illustration.strapWidth,
    height: spacing.xl,
    borderTopLeftRadius: spacing.xs,
    borderTopRightRadius: spacing.xs,
  },
  compactStrap: {
    width: illustration.compactStrapWidth,
    height: spacing.lg,
  },
  dressBodice: {
    width: illustration.strapWidth,
    height: spacing.xxl,
    marginTop: -spacing.xs,
  },
  compactBodice: {
    width: illustration.compactStrapWidth,
    height: spacing.xl,
    marginTop: -spacing.xs,
  },
  dressSkirt: {
    marginTop: -spacing.xs,
    width: 0,
    height: 0,
    borderLeftWidth: layout.skirtHalfWidth,
    borderRightWidth: layout.skirtHalfWidth,
    borderBottomWidth: layout.skirtHeight,
    borderLeftColor: colors.transparent,
    borderRightColor: colors.transparent,
    borderBottomColor: colors.garmentPlum,
  },
  compactSkirt: {
    borderLeftWidth: layout.compactSkirtHalfWidth,
    borderRightWidth: layout.compactSkirtHalfWidth,
    borderBottomWidth: layout.compactSkirtHeight,
    marginTop: -spacing.xs,
  },
  outfitCard: {
    flex: 0,
    flexBasis: '48%',
    minWidth: 0,
    padding: spacing.sm,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  outfitImage: {
    minHeight: layout.cardImageHeight,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outfitName: {
    marginTop: spacing.sm,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.cardTitle.size,
    lineHeight: typography.cardTitle.lineHeight,
  },
  outfitAction: {
    marginTop: spacing.xs,
    color: colors.brandPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.label.size,
    lineHeight: typography.label.lineHeight,
  },
  cardPressed: {
    opacity: 0.78,
  },
  figure: {
    height: layout.figureHeight,
    width: illustration.figureWidth,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  compactFigure: {
    height: layout.figureHeight - spacing.xxl,
    transform: [{ scale: illustration.compactFigureScale }],
  },
  figureHead: {
    width: spacing.xxl,
    height: spacing.xxl,
    borderRadius: radius.pill,
    backgroundColor: colors.skinTone,
  },
  compactHead: {
    width: spacing.xl,
    height: spacing.xl,
  },
  figureNeck: {
    width: spacing.md,
    height: spacing.sm,
    backgroundColor: colors.skinTone,
  },
  compactNeck: {
    height: spacing.xs,
  },
  figureTorso: {
    width: illustration.torsoWidth,
    height: illustration.torsoHeight,
    borderTopLeftRadius: spacing.sm,
    borderTopRightRadius: spacing.sm,
  },
  compactTorso: {
    width: illustration.compactTorsoWidth,
    height: illustration.compactTorsoHeight,
  },
  figureArm: {
    position: 'absolute',
    top: spacing.xxl + spacing.md,
    width: spacing.md,
    height: illustration.armHeight,
    borderRadius: radius.pill,
    backgroundColor: colors.skinTone,
  },
  leftArm: {
    left: illustration.armOffset,
    transform: [{ rotate: illustration.armAngle }],
  },
  rightArm: {
    right: illustration.armOffset,
    transform: [{ rotate: `-${illustration.armAngle}` }],
  },
  compactArm: {
    height: illustration.compactArmHeight,
  },
  figureLeg: {
    position: 'absolute',
    top: layout.figureHeight - spacing.xxl * 3,
    width: spacing.md,
    height: illustration.legHeight,
    borderRadius: radius.pill,
    backgroundColor: colors.skinTone,
  },
  leftLeg: {
    marginLeft: -spacing.sm,
    transform: [{ translateX: -spacing.xs }],
  },
  rightLeg: {
    marginLeft: spacing.sm,
    transform: [{ translateX: spacing.xs }],
  },
  compactLeg: {
    height: illustration.compactLegHeight,
  },
  tabs: {
    minHeight: touch.minTarget + spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  tab: {
    flex: 1,
    minHeight: touch.minTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    color: colors.textSecondary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.label.size,
  },
  activeTabText: {
    color: colors.brandPrimary,
  },
  pressed: {
    opacity: 0.72,
  },
});
