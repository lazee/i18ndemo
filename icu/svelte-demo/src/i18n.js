import { IntlMessageFormat } from 'intl-messageformat';
import { writable, derived } from 'svelte/store';

/**
 * ICU MessageFormat translation messages.
 */
const messages = {
  en: {
    greeting: "Hello, {name}!",
    items: "{count, plural, =0{No items} one{{count} item} other{{count} items}}",
    cart: "{count, plural, =0{Your cart is empty} one{You have {count} item in your cart} other{You have {count} items in your cart}}",
    friend: "{gender, select, male{He is my friend} female{She is my friend} other{They are my friend}}",
    notification: "{gender, select, male{{count, plural, one{He sent you {count} message} other{He sent you {count} messages}}} female{{count, plural, one{She sent you {count} message} other{She sent you {count} messages}}} other{{count, plural, one{They sent you {count} message} other{They sent you {count} messages}}}}"
  },
  nb: {
    greeting: "Hei, {name}!",
    items: "{count, plural, =0{Ingen gjenstander} one{{count} gjenstand} other{{count} gjenstander}}",
    cart: "{count, plural, =0{Handlekurven er tom} one{Du har {count} vare i handlekurven} other{Du har {count} varer i handlekurven}}",
    friend: "{gender, select, male{Han er vennen min} female{Hun er vennen min} other{De er vennen min}}",
    notification: "{gender, select, male{{count, plural, one{Han sendte deg {count} melding} other{Han sendte deg {count} meldinger}}} female{{count, plural, one{Hun sendte deg {count} melding} other{Hun sendte deg {count} meldinger}}} other{{count, plural, one{De sendte deg {count} melding} other{De sendte deg {count} meldinger}}}}"
  }
};

export const locale = writable('en');

/**
 * Formats a message using ICU MessageFormat.
 */
export function format(currentLocale, key, values = {}) {
  const pattern = messages[currentLocale]?.[key];
  if (!pattern) return `[${key}]`;
  const formatter = new IntlMessageFormat(pattern, currentLocale);
  return formatter.format(values);
}

/**
 * Creates a derived store that provides the translation function.
 */
export const t = derived(locale, ($locale) => {
  return (key, values = {}) => format($locale, key, values);
});

export { messages };
