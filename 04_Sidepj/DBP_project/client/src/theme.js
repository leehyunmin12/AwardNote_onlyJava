import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#639922', dark: '#3B6D11', light: '#EAF3DE' },
    background: { default: '#ffffff' },
  },
  shape: { borderRadius: 8 },
});

export default theme;