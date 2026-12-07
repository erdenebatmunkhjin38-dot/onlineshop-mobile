import { useColorScheme } from 'react-native';
 
/** Апп-ын өнгөнүүд: цайвар ба бараан горим. */
export const colors = {
  light: {
    text: '#11181C',
    textSecondary: '#60646C',
    background: '#FFFFFF',
    card: '#F0F0F3',
    border: '#E0E1E6',
    primary: '#3C87F7',
    danger: '#DC3E42',
    success: '#2B9A66',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#B0B4BA',
    background: '#111113',
    card: '#212225',
    border: '#2E3135',
    primary: '#3C87F7',
    danger: '#FF6369',
    success: '#3DD68C',
  },
};
 
export type ThemeColors = typeof colors.light;
 
/** Зай: бүх padding, gap эндээс авна (4-ийн үржвэр). */
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
 
/** Булангийн дугуйрал */
export const radius = { sm: 8, md: 12, pill: 999 };
 
/** Утасны тохиргооноос хамаарч тохирох өнгөний багцыг буцаана. */
export function useTheme(): ThemeColors {
  return useColorScheme() === 'dark' ? colors.dark : colors.light;
}
