import { useContext } from 'react';
import { AppContext } from './appContextInstance';
import type { AppContextValue } from './appContextInstance';

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext debe utilizarse dentro de AppProvider');
  }
  return ctx;
}
