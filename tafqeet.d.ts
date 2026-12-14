export type CurrencyCode = 'SAR' | 'USD' | 'EUR' | 'AED' | 'QAR' | 'KWD' | 'BHD' | 'OMR' | 'EGP' | 'YER' | 'JOD';

export interface TafqeetOptions {
  /** Currency code (default 'SAR') or a custom currency object. */
  currency?: CurrencyCode | object;
  /** Text before the amount. Default 'فقط'. Use '' to remove. */
  prefix?: string;
  /** Text after the amount. Default 'لا غير'. Use '' to remove. */
  suffix?: string;
  /** Add the nationality, e.g. ريالاً سعودياً. Default true. */
  showAdjective?: boolean;
  /** Spelling of 100. Default 'مائة'. */
  hundred?: 'مائة' | 'مئة';
}

export interface TafqeetEnOptions {
  currency?: CurrencyCode | object;
  /** Text after the amount. Default 'only'. */
  suffix?: string;
}

export function tafqeet(amount: number | string, options?: TafqeetOptions): string;
export function tafqeetEn(amount: number | string, options?: TafqeetEnOptions): string;
export function numberToArabicWords(n: number, gender?: 'm' | 'f'): string;
export function numberToEnglishWords(n: number): string;
export const currencies: CurrencyCode[];
export const CURRENCIES: Record<CurrencyCode, object>;
