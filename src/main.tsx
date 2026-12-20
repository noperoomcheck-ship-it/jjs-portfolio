import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/main.css';
import './styles/print.css';
import themeTokensData from './data/theme_tokens.json';
import type { ThemeTokens } from './types/portfolio';
import { applyThemeTokens, resolveInitialTheme } from './utils/theme';
import { App } from './App';

const initialTokens = themeTokensData as ThemeTokens;
applyThemeTokens(initialTokens, resolveInitialTheme(initialTokens.defaultTheme));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
