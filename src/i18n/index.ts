/**
 * i18n 核心模块。
 *
 * 自定义轻量方案（~20 行），无需 react-i18next。
 * TranslationKey 类型从 en.ts 推导，编译时保证 key 合法。
 */
import type { Locale } from '../types/todo';
import en from './locales/en';
import zh from './locales/zh';

/** 所有合法的翻译 key，编译时校验 */
export type TranslationKey = keyof typeof en;

/** 语言包映射表 */
const translations: Record<Locale, Record<TranslationKey, string>> = {
  en,
  zh,
};

/** 检测浏览器语言，zh 开头返回 'zh'，否则 'en' */
export function detectLocale(): Locale {
  const lang = navigator.language;
  if (lang.startsWith('zh')) return 'zh';
  return 'en';
}

/** 根据当前语言和 key 返回翻译文本 */
export function translate(locale: Locale, key: TranslationKey): string {
  return translations[locale][key] ?? key;
}
