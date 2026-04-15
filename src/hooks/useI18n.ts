import { useContext } from 'react';
import { I18nContext } from '../context/I18nContext';

/** 便捷 hook：获取 locale / setLocale / t() */
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
