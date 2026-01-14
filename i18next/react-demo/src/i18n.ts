import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      greeting: 'Hello, {{name}}!',
      item_one: '{{count}} item',
      item_other: '{{count}} items',
      item_zero: 'No items',
      cart_one: 'You have {{count}} item in your cart',
      cart_other: 'You have {{count}} items in your cart',
      cart_zero: 'Your cart is empty',
      friend_male: 'He is my friend',
      friend_female: 'She is my friend',
      friend: 'They are my friend',
      inner: 'This is the inner text',
      outer: 'Outer contains: $t(inner)',
      welcome: 'Welcome to $t(appName)',
      appName: 'i18next Demo',
      notification_male_one: 'He sent you {{count}} message',
      notification_male_other: 'He sent you {{count}} messages',
      notification_female_one: 'She sent you {{count}} message',
      notification_female_other: 'She sent you {{count}} messages',
      notification_one: 'They sent you {{count}} message',
      notification_other: 'They sent you {{count}} messages',
      switchLang: 'Switch Language',
    },
  },
  nb: {
    translation: {
      greeting: 'Hei, {{name}}!',
      item_one: '{{count}} gjenstand',
      item_other: '{{count}} gjenstander',
      item_zero: 'Ingen gjenstander',
      cart_one: 'Du har {{count}} vare i handlekurven',
      cart_other: 'Du har {{count}} varer i handlekurven',
      cart_zero: 'Handlekurven din er tom',
      friend_male: 'Han er vennen min',
      friend_female: 'Hun er vennen min',
      friend: 'De er vennen min',
      inner: 'Dette er den indre teksten',
      outer: 'Ytre inneholder: $t(inner)',
      welcome: 'Velkommen til $t(appName)',
      appName: 'i18next Demo',
      notification_male_one: 'Han sendte deg {{count}} melding',
      notification_male_other: 'Han sendte deg {{count}} meldinger',
      notification_female_one: 'Hun sendte deg {{count}} melding',
      notification_female_other: 'Hun sendte deg {{count}} meldinger',
      notification_one: 'De sendte deg {{count}} melding',
      notification_other: 'De sendte deg {{count}} meldinger',
      switchLang: 'Bytt Sprak',
    },
  },
};

/**
 * Initializes i18next with React integration and translation resources.
 */
i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
