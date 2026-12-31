import { VirtualFitTheme } from '../../theme';

const { colors } = VirtualFitTheme;

/**
 * @typedef {{ id: string, name: string, category: string, brand: string, price: string, color: import('react-native').ColorValue }} Outfit
 */

/** @type {Outfit[]} */
export const products = [
  { id: 'plum-wrap-dress', name: 'Plum Wrap Dress', category: 'Dresses', brand: 'VirtualFit Studio', price: '₹2,499', color: colors.garmentPlum },
  { id: 'silk-saree', name: 'Silk Saree', category: 'Sarees', brand: 'VirtualFit Studio', price: '₹3,299', color: colors.garmentRose },
  { id: 'linen-shirt', name: 'Linen Shirt', category: 'Shirts', brand: 'VirtualFit Studio', price: '₹1,499', color: colors.garmentBlue },
  { id: 'festive-kurta', name: 'Festive Kurta', category: 'Ethnic', brand: 'VirtualFit Studio', price: '₹2,199', color: colors.garmentGold },
];
