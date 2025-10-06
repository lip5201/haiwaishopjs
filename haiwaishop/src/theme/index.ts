/**
 * @file This file defines the application's theme using React Native Paper.
 * It centralizes color schemes, fonts, and other styling variables to ensure
 * a consistent look and feel across the entire app.
 */

import {MD3LightTheme as DefaultTheme} from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  // Extend or override the default theme here.
  colors: {
    ...DefaultTheme.colors,
    primary: '#6200ee',
    accent: '#03dac4',
  },
};