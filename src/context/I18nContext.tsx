/**
 * 国际化上下文。
 *
 * 提供 locale / setLocale / t() 三个值。
 * t() 是编译时类型安全的——传入非法 key 会报 TS 错误。
 * 初始值优先级：localStorage > 浏览器语言检测。
 */
import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import type { Locale } from '../types/todo';
import { storage } from '../services/storage';
import { detectLocale, translate, type TranslationKey } from '../i18n';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLocale(): Locale {
  return storage.getLocale() ?? detectLocale();
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
  }, []);

  // 同步到 localStorage 和 html lang 属性
  useEffect(() => {
    storage.setLocale(locale);
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [locale]);

  const t = useCallback(
    (key: TranslationKey) => translate(locale, key),
    [locale],
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}
