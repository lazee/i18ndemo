import i18next from 'i18next';
import { createI18nStore } from 'svelte-i18next';

/**
 * i18next translation resources.
 */
const resources = {
  en: {
    translation: {
      greeting: "Hello, {{name}}!",
      item_one: "{{count}} item",
      item_other: "{{count}} items",
      item_zero: "No items",
      cart_one: "You have {{count}} item in your cart",
      cart_other: "You have {{count}} items in your cart",
      cart_zero: "Your cart is empty",
      friend_male: "He is my friend",
      friend_female: "She is my friend",
      friend: "They are my friend",
      inner: "This is the inner text",
      outer: "Outer contains: $t(inner)",
      notification_male_one: "He sent you {{count}} message",
      notification_male_other: "He sent you {{count}} messages",
      notification_female_one: "She sent you {{count}} message",
      notification_female_other: "She sent you {{count}} messages",
      notification_one: "They sent you {{count}} message",
      notification_other: "They sent you {{count}} messages"
    }
  },
  nb: {
    translation: {
      greeting: "Hei, {{name}}!",
      item_one: "{{count}} gjenstand",
      item_other: "{{count}} gjenstander",
      item_zero: "Ingen gjenstander",
      cart_one: "Du har {{count}} vare i handlekurven",
      cart_other: "Du har {{count}} varer i handlekurven",
      cart_zero: "Handlekurven din er tom",
      friend_male: "Han er vennen min",
      friend_female: "Hun er vennen min",
      friend: "De er vennen min",
      inner: "Dette er den indre teksten",
      outer: "Ytre inneholder: $t(inner)",
      notification_male_one: "Han sendte deg {{count}} melding",
      notification_male_other: "Han sendte deg {{count}} meldinger",
      notification_female_one: "Hun sendte deg {{count}} melding",
      notification_female_other: "Hun sendte deg {{count}} meldinger",
      notification_one: "De sendte deg {{count}} melding",
      notification_other: "De sendte deg {{count}} meldinger"
    }
  }
};

i18next.init({
  lng: 'en',
  fallbackLng: 'en',
  resources,
  interpolation: {
    escapeValue: false
  }
});

export const i18n = createI18nStore(i18next);
export default i18next;
