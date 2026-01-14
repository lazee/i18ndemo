/**
 * Node.js test for i18next features used in Svelte demo.
 */
import i18next from 'i18next';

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

let passed = 0;
let failed = 0;

/**
 * Test helper that asserts and prints results.
 */
function test(name, actual, expected) {
  const pass = actual === expected;
  const status = pass ? '✓' : '✗';
  console.log(`  ${status} ${name}`);
  console.log(`    Result: "${actual}"`);
  if (!pass) {
    console.log(`    Expected: "${expected}"`);
    failed++;
    throw new Error(`${name} failed`);
  }
  passed++;
}

async function runTests() {
  await i18next.init({
    lng: 'en',
    fallbackLng: 'en',
    resources,
    interpolation: { escapeValue: false }
  });

  console.log('═'.repeat(60));
  console.log('i18next (Svelte) - Feature Tests');
  console.log('═'.repeat(60));

  try {
    // Interpolation
    console.log('\n📝 INTERPOLATION');
    test('Basic interpolation', i18next.t('greeting', { name: 'World' }), 'Hello, World!');

    // Plurals
    console.log('\n📝 PLURALS');
    test('Plural zero', i18next.t('item', { count: 0 }), 'No items');
    test('Plural one', i18next.t('item', { count: 1 }), '1 item');
    test('Plural other', i18next.t('item', { count: 5 }), '5 items');

    // Plurals in sentences
    console.log('\n📝 PLURALS IN SENTENCES');
    test('Cart empty', i18next.t('cart', { count: 0 }), 'Your cart is empty');
    test('Cart one', i18next.t('cart', { count: 1 }), 'You have 1 item in your cart');
    test('Cart multiple', i18next.t('cart', { count: 3 }), 'You have 3 items in your cart');

    // Context
    console.log('\n📝 CONTEXT');
    test('Context male', i18next.t('friend', { context: 'male' }), 'He is my friend');
    test('Context female', i18next.t('friend', { context: 'female' }), 'She is my friend');
    test('Context other', i18next.t('friend'), 'They are my friend');

    // Nesting
    console.log('\n📝 NESTING');
    test('Nesting', i18next.t('outer'), 'Outer contains: This is the inner text');

    // Combined Plurals + Context
    console.log('\n📝 PLURALS + CONTEXT COMBINED');
    test('1 msg male', i18next.t('notification', { count: 1, context: 'male' }), 'He sent you 1 message');
    test('5 msg male', i18next.t('notification', { count: 5, context: 'male' }), 'He sent you 5 messages');
    test('1 msg female', i18next.t('notification', { count: 1, context: 'female' }), 'She sent you 1 message');
    test('3 msg female', i18next.t('notification', { count: 3, context: 'female' }), 'She sent you 3 messages');

    // Norwegian
    console.log('\n📝 NORWEGIAN TRANSLATIONS');
    await i18next.changeLanguage('nb');
    test('Norwegian greeting', i18next.t('greeting', { name: 'Verden' }), 'Hei, Verden!');
    test('Norwegian plural', i18next.t('item', { count: 5 }), '5 gjenstander');
    test('Norwegian context', i18next.t('friend', { context: 'male' }), 'Han er vennen min');

  } catch (e) {
    console.error(`\n❌ ${e.message}`);
  }

  console.log();
  console.log('═'.repeat(60));
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log('═'.repeat(60));

  process.exit(failed > 0 ? 1 : 0);
}

runTests();
