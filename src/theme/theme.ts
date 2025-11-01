import { MD3LightTheme } from 'react-native-paper';

const base = MD3LightTheme;

const theme = {
  ...base,
  colors: {
    ...base.colors,
    primary: '#D32F2F', // strong red
    onPrimary: '#ffffff',
    background: '#ffffff',
    surface: '#ffffff',
    onSurface: '#000000',
    onSurfaceVariant: '#616161',
    outline: '#e0e0e0',
    outlineVariant: '#e0e0e0',
  },
};

export default theme;
