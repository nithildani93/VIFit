import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  AppButton,
  AppPage,
  BottomTabs,
  FashionFigure,
  InfoBox,
  OutfitArt,
  OutfitCard,
  PageHeader,
  ScreenTitle,
  SectionHeading,
  TextField,
} from '../../components/VirtualFitUI';
import { VirtualFitTheme } from '../../theme';
import { products } from './products';

const { colors, layout, radius, spacing, touch, typography } = VirtualFitTheme;

/**
 * @param {{ title: string, detail?: string, onPress?: () => void }} props
 */
function LinkRow({ title, detail, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.linkRow, pressed && styles.pressed]}
    >
      <View style={styles.linkCopy}>
        <Text style={styles.linkTitle}>{title}</Text>
        {detail ? <Text style={styles.linkDetail}>{detail}</Text> : null}
      </View>
      <Text style={styles.linkArrow}>›</Text>
    </Pressable>
  );
}

/**
 * @param {{ items?: import('./products').Outfit[], onSelect: (item: import('./products').Outfit) => void }} props
 */
function ProductGrid({ items = products, onSelect }) {
  return (
    <View style={styles.productGrid}>
      {items.map((item) => (
        <OutfitCard key={item.id} item={item} onPress={() => onSelect(item)} />
      ))}
    </View>
  );
}

/**
 * @param {{ title: string, name: string, id?: string }} props
 */
function StateLink({ title, name, id }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/state/[state]', params: { state: name, id } })}
      style={styles.stateLink}
    >
      <Text style={styles.stateLinkText}>{title}</Text>
    </Pressable>
  );
}

export function TermsScreen() {
  const [accepted, setAccepted] = useState(false);

  return (
    <AppPage
      footer={
        <AppButton
          title="Accept & Continue"
          disabled={!accepted}
          onPress={() => router.push('/phone')}
        />
      }
    >
      <PageHeader title="Terms & Privacy" />
      <ScreenTitle title="Your photos, your control" />
      <Text style={styles.body}>
        VirtualFit uses your photo and a clothing image to create a preview of you wearing it.
      </Text>
      <View style={styles.bulletList}>
        <Text style={styles.body}>• Photos are processed by external AI services.</Text>
        <Text style={styles.body}>• Retention period: [to be confirmed by legal].</Text>
        <Text style={styles.body}>• Delete photos, looks or your account at any time.</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/privacy-settings')}
        style={styles.inlineLinks}
      >
        <Text style={styles.inlineLink}>Terms of Service</Text>
        <Text style={styles.body}> · </Text>
        <Text style={styles.inlineLink}>Privacy Policy</Text>
      </Pressable>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: accepted }}
        onPress={() => setAccepted((current) => !current)}
        style={styles.acceptRow}
      >
        <View style={[styles.checkbox, accepted && styles.checkboxChecked]}>
          {accepted ? <Text style={styles.checkmark}>✓</Text> : null}
        </View>
        <Text style={styles.body}>I accept the Terms and Privacy Policy</Text>
      </Pressable>
      <Text style={styles.legalNote}>
        Button enables once checked. Marketing consent is separate and optional.
      </Text>
    </AppPage>
  );
}

export function PhoneScreen() {
  const [phone, setPhone] = useState('+91 98765 43210');

  return (
    <AppPage footer={<AppButton title="Continue" onPress={() => router.push('/otp')} />}>
      <PageHeader title="Sign in" />
      <ScreenTitle title="Sign in" subtitle="We’ll text you a 6-digit code." />
      <TextField
        label="Mobile number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <InfoBox>Prototype only. SMS delivery is not connected.</InfoBox>
      <Text style={styles.bottomNote}>
        By continuing you agree to our Terms and Privacy Policy.
      </Text>
      <StateLink title="Preview expired-session state" name="session-expired" />
    </AppPage>
  );
}

export function OtpScreen() {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');

  return (
    <AppPage
      footer={
        <>
          <AppButton
            title="Verify"
            disabled={code.length !== 6}
            onPress={() => router.push('/how-it-works')}
          />
          <AppButton
            title="Resend code"
            variant="secondary"
            onPress={() => setMessage('Code delivery is not connected in this prototype.')}
          />
        </>
      }
    >
      <PageHeader title="Verify your number" />
      <ScreenTitle title="Enter the code" subtitle="We sent a 6-digit code to your number." />
      <TextField
        label="6-digit code"
        value={code}
        onChangeText={(value) => setCode(value.replace(/\D/g, '').slice(0, 6))}
        placeholder="000000"
        keyboardType="number-pad"
        maxLength={6}
      />
      <Text style={styles.body}>Enter any 6 digits to continue in the UI prototype.</Text>
      {message ? <InfoBox>{message}</InfoBox> : null}
      <StateLink title="Preview invalid-code state" name="invalid-otp" />
    </AppPage>
  );
}

export function HowItWorksScreen() {
  return (
    <AppPage footer={<AppButton title="Continue" onPress={() => router.push('/upload')} />}>
      <PageHeader title="How it works" />
      <ScreenTitle title="See it before you decide" />
      <InfoBox title="1. Add your photo">
        Use a clear, full-length photo in good lighting.
      </InfoBox>
      <InfoBox title="2. Choose an outfit">
        Browse the wardrobe and select a look you like.
      </InfoBox>
      <InfoBox title="3. Preview your look">
        Review a virtual preview before you save or share it.
      </InfoBox>
      <Text style={styles.bottomNote}>
        Your photo is used to create a preview, not a perfect fit guarantee.
      </Text>
    </AppPage>
  );
}

export function UploadScreen() {
  const [message, setMessage] = useState('');

  return (
    <AppPage footer={<AppButton title="Choose a Photo" onPress={() => router.push('/choose-photo')} />}>
      <PageHeader title="Your photo" />
      <ScreenTitle title="Let’s create your virtual look" />
      <View style={styles.photoFrame}>
        <FashionFigure clothingColor={colors.surfaceMuted} />
      </View>
      <Text style={styles.body}>Use a clear, full-length photo with your body visible.</Text>
      <InfoBox title="Photo guidance">
        Avoid group photos, heavy shadows, or cropped images.
      </InfoBox>
      <AppButton
        title="Use a sample photo"
        variant="secondary"
        onPress={() => router.push('/preview')}
      />
      {message ? <InfoBox>{message}</InfoBox> : null}
      <Pressable onPress={() => setMessage('The photo picker is not connected in this prototype.')}>
        <Text style={styles.inlineLink}>Choose from gallery</Text>
      </Pressable>
    </AppPage>
  );
}

export function ChoosePhotoScreen() {
  const [message, setMessage] = useState('');

  return (
    <AppPage>
      <PageHeader title="Choose a photo" />
      <ScreenTitle title="Choose a photo" subtitle="Use a clear photo where your full body is visible." />
      <AppButton
        title="Take a photo"
        onPress={() => router.push('/camera-access')}
      />
      <AppButton
        title="Choose from gallery"
        variant="secondary"
        onPress={() => setMessage('Gallery access is not connected in this prototype.')}
      />
      <AppButton
        title="Use sample photo"
        variant="secondary"
        onPress={() => router.push('/preview')}
      />
      <AppButton
        title="View sample upload state"
        variant="secondary"
        onPress={() => router.push('/uploading-photo')}
      />
      {message ? <InfoBox>{message}</InfoBox> : null}
      <StateLink title="Preview upload error state" name="upload-failed" />
      <InfoBox title="Photo tip">
        Stand against a plain background and keep your full body in the frame.
      </InfoBox>
      <StateLink title="Preview upload error state" name="upload-failed" />
    </AppPage>
  );
}

export function ChangePhotoScreen() {
  return (
    <AppPage footer={<AppButton title="Keep This Photo" onPress={() => router.push('/preview')} />}>
      <PageHeader title="Change your photo?" />
      <ScreenTitle title="Change your photo?" subtitle="You can keep this photo or choose another one." />
      <View style={styles.photoFrame}>
        <FashionFigure />
      </View>
      <AppButton
        title="Choose a different photo"
        variant="secondary"
        onPress={() => router.push('/choose-photo')}
      />
      <InfoBox>Only a sample photo is shown here. Photo upload is not connected.</InfoBox>
    </AppPage>
  );
}

export function PreviewScreen() {
  return (
    <AppPage
      footer={
        <>
          <AppButton title="Confirm Photo" onPress={() => router.replace('/loading-wardrobe')} />
          <AppButton
            title="Retake / Change Photo"
            variant="secondary"
            onPress={() => router.push('/change-photo')}
          />
        </>
      }
    >
      <PageHeader title="Photo preview" />
      <ScreenTitle title="Looking good?" subtitle="Drag to reposition, pinch to crop." />
      <View style={styles.photoFrame}>
        <FashionFigure />
      </View>
      <InfoBox>Sample preview — photo selection and cropping are not connected.</InfoBox>
    </AppPage>
  );
}

export function HomeScreen() {
  const [category, setCategory] = useState('All');
  const categories = ['All', 'Dresses', 'Sarees', 'Tops', 'Shirts', 'Ethnic', 'Party'];
  const filtered = category === 'All'
    ? products
    : products.filter((item) => item.category === category);

  return (
    <AppPage footer={<BottomTabs active="Home" />}>
      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.greeting}>Hello, Priya</Text>
          <Text style={styles.brandLine}>VirtualFit · Wardrobe</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/menu')}
            style={styles.headerAction}
          >
            <Text style={styles.headerActionText}>Menu</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/profile')}
            style={styles.headerAction}
          >
            <Text style={styles.headerActionText}>Profile</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.photoChangeRow}>
        <Text style={styles.body}>Your try-on photo</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/change-photo')}
          style={styles.photoChangeButton}
        >
          <Text style={styles.inlineLink}>Change</Text>
        </Pressable>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
      >
        {categories.map((item) => (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: category === item }}
            key={item}
            onPress={() => setCategory(item)}
            style={[styles.categoryPill, category === item && styles.selectedCategory]}
          >
            <Text style={[styles.categoryText, category === item && styles.selectedCategoryText]}>
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      <SectionHeading title="Explore outfits" action="My Looks" onAction={() => router.push('/my-looks')} />
      {filtered.length ? (
        <ProductGrid
          items={filtered}
          onSelect={(item) => router.push({ pathname: '/dress', params: { id: item.id } })}
        />
      ) : (
        <InfoBox title="More looks coming soon">
          There are no sample outfits in this category yet.
        </InfoBox>
      )}
      <InfoBox>Sample wardrobe. Product details and try-on generation are not connected.</InfoBox>
    </AppPage>
  );
}

export function DressScreen() {
  const { id } = useLocalSearchParams();
  const item = products.find((product) => product.id === id) || products[0];

  return (
    <AppPage
      footer={
        <>
          <AppButton
            title="Try This Outfit"
            onPress={() => router.push({ pathname: '/processing', params: { id: item.id } })}
          />
          <AppButton title="Back" variant="secondary" onPress={() => router.back()} />
        </>
      }
    >
      <PageHeader title={item.category} />
      <ScreenTitle title={item.name} subtitle={`${item.category} · ${item.brand} · ${item.price}`} />
      <View style={styles.productHero}>
        <OutfitArt color={item.color} />
      </View>
      <Text style={styles.body}>Using your default photo</Text>
      <Pressable onPress={() => router.push('/change-photo')}>
        <Text style={styles.inlineLink}>Change</Text>
      </Pressable>
      <InfoBox>Sample product preview. No retailer catalogue or AI service is connected.</InfoBox>
    </AppPage>
  );
}

export function ProcessingScreen() {
  const { id } = useLocalSearchParams();
  const item = products.find((product) => product.id === id) || products[0];

  return (
    <AppPage footer={<AppButton title="Preview Sample Result" onPress={() => router.push({ pathname: '/result', params: { id: item.id } })} />}>
      <PageHeader title="Creating your look" />
      <ScreenTitle title="Creating your look" subtitle="Your preview is being prepared." />
      <View style={styles.processingVisual}>
        <View style={styles.processingRing} />
        <OutfitArt color={item.color} compact />
      </View>
      <InfoBox title="Demo mode">
        Image generation is not connected. Continue to see a sample result.
      </InfoBox>
      <StateLink title="Preview generation error" name="generation-failed" id={item.id} />
      <StateLink title="Preview server timeout" name="server-timeout" id={item.id} />
    </AppPage>
  );
}

export function ResultScreen() {
  const { id } = useLocalSearchParams();
  const item = products.find((product) => product.id === id) || products[0];

  return (
    <AppPage
      footer={
        <>
          <AppButton title="Save Look" onPress={() => router.push({ pathname: '/saved', params: { id: item.id } })} />
          <AppButton title="Share" variant="secondary" onPress={() => router.push({ pathname: '/share', params: { id: item.id } })} />
          <AppButton title="Try Another" variant="secondary" onPress={() => router.replace('/home')} />
        </>
      }
    >
      <PageHeader title="Your virtual look" />
      <ScreenTitle title="Your virtual look" subtitle={item.name} />
      <View style={styles.resultFrame}>
        <FashionFigure clothingColor={item.color} />
      </View>
      <InfoBox>Sample illustration only — this is not an AI-generated try-on result.</InfoBox>
    </AppPage>
  );
}

export function SavedScreen() {
  const { id } = useLocalSearchParams();
  const item = products.find((product) => product.id === id) || products[0];

  return (
    <AppPage
      footer={
        <>
          <AppButton title="View My Looks" onPress={() => router.replace('/my-looks')} />
          <AppButton title="Back to Home" variant="secondary" onPress={() => router.replace('/home')} />
        </>
      }
    >
      <PageHeader title="Saved" />
      <ScreenTitle title="Saved to your gallery ✓" subtitle={`Your look is also kept in My Looks.`} />
      <View style={styles.resultFrame}>
        <FashionFigure clothingColor={item.color} />
      </View>
      <InfoBox>Demo only. Saving to your device gallery is not connected.</InfoBox>
    </AppPage>
  );
}

export function ShareScreen() {
  const { id } = useLocalSearchParams();
  const item = products.find((product) => product.id === id) || products[0];
  const [caption, setCaption] = useState('Just tried this outfit virtually with VirtualFit!\nTry your own virtual makeover.\n[download link]');
  const [message, setMessage] = useState('');

  return (
    <AppPage footer={<AppButton title="Share your look" onPress={() => setMessage('Sharing is not connected in this prototype.')} />}>
      <PageHeader title="Share" />
      <ScreenTitle title="Share your look" subtitle="Caption (editable)" />
      <TextField label="Message" value={caption} onChangeText={setCaption} />
      <View style={styles.sharePreview}>
        <FashionFigure clothingColor={item.color} compact />
      </View>
      {message ? <InfoBox>{message}</InfoBox> : null}
    </AppPage>
  );
}

export function MyLooksScreen() {
  return (
    <AppPage footer={<BottomTabs active="My Looks" />}>
      <PageHeader title="My Looks" />
      <ScreenTitle title="My Looks" subtitle="Saved looks stay. Unsaved results are temporary." />
      <View style={styles.looksGrid}>
        {products.map((item) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`View saved ${item.name}`}
            key={item.id}
            onPress={() => router.push({ pathname: '/result', params: { id: item.id } })}
            style={styles.lookTile}
          >
            <View style={styles.lookImage}>
              <FashionFigure clothingColor={item.color} compact />
            </View>
            <Text numberOfLines={1} style={styles.lookTitle}>{item.name}</Text>
          </Pressable>
        ))}
      </View>
      <InfoBox>Sample looks for this prototype. Saved results are not persisted yet.</InfoBox>
    </AppPage>
  );
}

export function ProfileScreen() {
  return (
    <AppPage footer={<BottomTabs active="Profile" />}>
      <PageHeader title="Profile" />
      <ScreenTitle title="Profile" subtitle="Manage your VirtualFit account." />
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>P</Text>
        </View>
        <View>
          <Text style={styles.linkTitle}>Priya Shah</Text>
          <Text style={styles.linkDetail}>+91 98765 43210</Text>
        </View>
      </View>
      <LinkRow title="Edit profile" onPress={() => router.push('/edit-profile')} />
      <LinkRow title="My Looks" onPress={() => router.push('/my-looks')} />
      <LinkRow title="Privacy settings" onPress={() => router.push('/privacy-settings')} />
      <LinkRow title="Menu" onPress={() => router.push('/menu')} />
    </AppPage>
  );
}

export function MenuScreen() {
  return (
    <AppPage>
      <PageHeader title="Menu" />
      <ScreenTitle title="Menu" />
      <LinkRow title="Home" onPress={() => router.replace('/home')} />
      <LinkRow title="My Looks" onPress={() => router.push('/my-looks')} />
      <LinkRow title="Profile" onPress={() => router.push('/profile')} />
      <LinkRow title="Privacy settings" onPress={() => router.push('/privacy-settings')} />
      <LinkRow title="Help & support" detail="Support links are not configured." onPress={() => {}} />
    </AppPage>
  );
}

export function EditProfileScreen() {
  const [name, setName] = useState('Priya Shah');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [message, setMessage] = useState('');

  return (
    <AppPage footer={<AppButton title="Save changes" onPress={() => setMessage('Profile updates are not connected in this prototype.')} />}>
      <PageHeader title="Edit profile" />
      <ScreenTitle title="Edit profile" />
      <TextField label="Name" value={name} onChangeText={setName} />
      <TextField label="Mobile number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      {message ? <InfoBox>{message}</InfoBox> : null}
    </AppPage>
  );
}

export function PrivacySettingsScreen() {
  return (
    <AppPage>
      <PageHeader title="Privacy settings" />
      <ScreenTitle title="Privacy settings" subtitle="Manage your data and permissions." />
      <InfoBox title="Your photos, your control">
        Photo retention and deletion controls are not connected to an account service.
      </InfoBox>
      <LinkRow title="Terms of Service" detail="Review the terms you accepted." onPress={() => router.push('/terms')} />
      <LinkRow title="Privacy Policy" detail="Learn how photo data is used." onPress={() => router.push('/terms')} />
      <LinkRow title="Camera access" detail="Review camera access guidance." onPress={() => router.push('/camera-access')} />
    </AppPage>
  );
}

export function CameraAccessScreen() {
  return (
    <AppPage footer={<AppButton title="Continue" onPress={() => router.push('/choose-photo')} />}>
      <PageHeader title="Camera access" />
      <ScreenTitle title="Allow camera access" subtitle="VirtualFit needs camera access to take a try-on photo." />
      <InfoBox>
        Camera permissions are not requested in this prototype. You can continue with a sample photo.
      </InfoBox>
      <AppButton title="Use a sample photo" variant="secondary" onPress={() => router.push('/preview')} />
    </AppPage>
  );
}

export function UploadingPhotoScreen() {
  return (
    <AppPage footer={<AppButton title="Continue with sample photo" onPress={() => router.push('/preview')} />}>
      <PageHeader title="Uploading your photo" />
      <ScreenTitle title="Uploading your photo…" subtitle="Please keep the app open." />
      <InfoBox>Photo upload is not connected. This is a sample loading state.</InfoBox>
    </AppPage>
  );
}

export function LoadingWardrobeScreen() {
  return (
    <AppPage footer={<AppButton title="Continue to Home" onPress={() => router.replace('/home')} />}>
      <PageHeader title="Loading your wardrobe" />
      <ScreenTitle title="Loading your wardrobe…" subtitle="Your sample wardrobe is ready." />
      <InfoBox>Wardrobe loading is local demo content. No account data is fetched.</InfoBox>
    </AppPage>
  );
}

export function FlowStateScreen() {
  const { state, id } = useLocalSearchParams();
  const stateName = Array.isArray(state) ? state[0] : state;
  /** @type {Record<string, { title: string, description: string, action: string, path: string }>} */
  const states = {
    'invalid-otp': {
      title: 'Invalid code',
      description: 'That code does not match. Check the code and try again.',
      action: 'Try again',
      path: '/otp',
    },
    'session-expired': {
      title: 'Session expired',
      description: 'Your sign-in session has expired. Sign in again to continue.',
      action: 'Sign in again',
      path: '/phone',
    },
    'upload-failed': {
      title: 'Upload failed',
      description: 'We could not upload this photo. Check your connection and choose another photo.',
      action: 'Choose another photo',
      path: '/choose-photo',
    },
    'server-timeout': {
      title: 'Request timed out',
      description: 'The service did not respond in time. Try again when the service is available.',
      action: 'Back to wardrobe',
      path: '/home',
    },
    'generation-failed': {
      title: 'Could not create your look',
      description: 'The preview could not be generated. Try another outfit.',
      action: 'Try another outfit',
      path: '/home',
    },
  };
  const screen = states[stateName || 'generation-failed'] || states['generation-failed'];
  const safeId = Array.isArray(id) ? id[0] : id;

  return (
    <AppPage footer={<AppButton title={screen.action} onPress={() => router.replace(screen.path)} />}>
      <PageHeader title={screen.title} />
      <ScreenTitle title={screen.title} subtitle="Please try again." />
      <InfoBox title="Something went wrong" tone="error">{screen.description}</InfoBox>
      <AppButton title="Go to Home" variant="secondary" onPress={() => router.replace('/home')} />
      {safeId ? <Text style={styles.legalNote}>Reference item: {safeId}</Text> : null}
    </AppPage>
  );
}

const styles = StyleSheet.create({
  body: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.body.size,
    lineHeight: typography.body.lineHeight,
  },
  bottomNote: {
    marginTop: 'auto',
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.caption.size,
    lineHeight: typography.caption.lineHeight,
  },
  bulletList: {
    gap: spacing.xs,
  },
  inlineLinks: {
    minHeight: touch.minTarget,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inlineLink: {
    color: colors.brandPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body.size,
    lineHeight: typography.body.lineHeight,
  },
  acceptRow: {
    minHeight: touch.minTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  checkbox: {
    width: spacing.xl,
    height: spacing.xl,
    borderWidth: layout.borderWidth,
    borderColor: colors.border,
    borderRadius: radius.input,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandPrimary,
  },
  checkmark: {
    color: colors.textOnBrand,
    fontFamily: 'Inter-Bold',
    fontSize: typography.label.size,
  },
  legalNote: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.caption.size,
    lineHeight: typography.caption.lineHeight,
  },
  photoFrame: {
    minHeight: layout.figureHeight + spacing.xxl,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  homeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  greeting: {
    color: colors.textPrimary,
    fontFamily: 'Inter-Bold',
    fontSize: typography.title.size,
    lineHeight: typography.title.lineHeight,
  },
  brandLine: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.caption.size,
    lineHeight: typography.caption.lineHeight,
  },
  headerActions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  headerAction: {
    minHeight: touch.minTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  headerActionText: {
    color: colors.brandPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.caption.size,
  },
  photoChangeRow: {
    minHeight: touch.minTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
  },
  photoChangeButton: {
    minHeight: touch.minTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  categoryRow: {
    gap: spacing.sm,
    paddingRight: spacing.sm,
  },
  categoryPill: {
    minHeight: touch.minTarget,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: layout.borderWidth,
    borderColor: colors.transparent,
    justifyContent: 'center',
  },
  selectedCategory: {
    borderColor: colors.brandPrimary,
  },
  categoryText: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.label.size,
  },
  selectedCategoryText: {
    color: colors.brandPrimary,
    fontFamily: 'Inter-SemiBold',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  productHero: {
    minHeight: layout.figureHeight,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingVisual: {
    minHeight: layout.figureHeight,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingRing: {
    position: 'absolute',
    width: spacing.xxl * 4,
    height: spacing.xxl * 4,
    borderWidth: spacing.xs,
    borderColor: colors.border,
    borderRadius: radius.pill,
  },
  resultFrame: {
    minHeight: layout.figureHeight + spacing.xxl,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  sharePreview: {
    minHeight: layout.figureHeight - spacing.xxl,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  looksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  lookTile: {
    flexBasis: '48%',
    flexGrow: 1,
    padding: spacing.sm,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  lookImage: {
    minHeight: layout.cardImageHeight + spacing.xxl,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  lookTitle: {
    marginTop: spacing.sm,
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.cardTitle.size,
  },
  profileCard: {
    minHeight: touch.minTarget + spacing.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.card,
    backgroundColor: colors.surfaceMuted,
  },
  avatar: {
    width: spacing.xxl,
    height: spacing.xxl,
    borderRadius: radius.pill,
    backgroundColor: colors.skinTone,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.surface,
    fontFamily: 'Inter-Bold',
    fontSize: typography.body.size,
  },
  linkRow: {
    minHeight: touch.minTarget + spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  linkCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  linkTitle: {
    color: colors.textPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body.size,
    lineHeight: typography.body.lineHeight,
  },
  linkDetail: {
    color: colors.textSecondary,
    fontFamily: 'Inter',
    fontSize: typography.caption.size,
    lineHeight: typography.caption.lineHeight,
  },
  linkArrow: {
    color: colors.brandPrimary,
    fontFamily: 'Inter',
    fontSize: typography.title.size,
  },
  pressed: {
    backgroundColor: colors.surfaceMuted,
  },
  stateLink: {
    minHeight: touch.minTarget,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  stateLinkText: {
    color: colors.brandPrimary,
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.caption.size,
    lineHeight: typography.caption.lineHeight,
  },
});
