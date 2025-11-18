
import { createContext } from 'react';

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'dr' | 'ps';

export interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (language: Language) => void;
  // Fix: Updated the type for the `t` function to allow an optional `params` object for string interpolation.
  t: (key: string, params?: { [key: string]: string | number }) => string;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
