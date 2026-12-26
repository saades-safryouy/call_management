import { createTheme } from '@mui/material/styles';

/** Attijariwafa Bank theme — white / grey / orange. */
const theme = createTheme({
  palette: {
    primary: { main: '#F26522', dark: '#E04E0E', light: '#FB7C3C', contrastText: '#fff' },
    secondary: { main: '#52525B', dark: '#3F3F46', light: '#A1A1AA' },
    background: { default: '#F4F4F5', paper: '#FFFFFF' },
    text: { primary: '#18181B', secondary: '#52525B' },
    divider: '#E4E4E7',
  },
  typography: {
    fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 700 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 10, boxShadow: 'none', '&:hover': { boxShadow: '0 6px 16px rgba(242,101,34,.25)' } } } },
    MuiCard: { styleOverrides: { root: { border: '1px solid #E4E4E7', boxShadow: '0 1px 3px rgba(24,24,27,.06)' } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiTableHead: { styleOverrides: { root: { '& .MuiTableCell-head': { backgroundColor: '#FAFAFA', color: '#52525B', fontWeight: 700, fontSize: 12, textTransform: 'uppercase', letterSpacing: '.06em' } } } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 10, '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#F26522' } } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
  },
});

export default theme;
