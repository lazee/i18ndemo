/**
 * Node.js test for ICU MessageFormat features used in Svelte demo.
 */
import { IntlMessageFormat } from 'intl-messageformat';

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

let passed = 0;
let failed = 0;

/**
 * Formats a message using ICU MessageFormat.
 */
function fmt(locale, key, values = {}) {
  const pattern = messages[locale][key];
  const formatter = new IntlMessageFormat(pattern, locale);
  return formatter.format(values);
}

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

console.log('═'.repeat(60));
console.log('ICU MessageFormat (Svelte) - Feature Tests');
console.log('═'.repeat(60));

try {
  // Interpolation
  console.log('\n📝 INTERPOLATION');
  test('Basic interpolation', fmt('en', 'greeting', { name: 'World' }), 'Hello, World!');

  // Plurals
  console.log('\n📝 PLURALS');
  test('Plural zero', fmt('en', 'items', { count: 0 }), 'No items');
  test('Plural one', fmt('en', 'items', { count: 1 }), '1 item');
  test('Plural other', fmt('en', 'items', { count: 5 }), '5 items');

  // Plurals in sentences
  console.log('\n📝 PLURALS IN SENTENCES');
  test('Cart empty', fmt('en', 'cart', { count: 0 }), 'Your cart is empty');
  test('Cart one item', fmt('en', 'cart', { count: 1 }), 'You have 1 item in your cart');
  test('Cart multiple', fmt('en', 'cart', { count: 3 }), 'You have 3 items in your cart');

  // Select (Context)
  console.log('\n📝 SELECT (CONTEXT)');
  test('Select male', fmt('en', 'friend', { gender: 'male' }), 'He is my friend');
  test('Select female', fmt('en', 'friend', { gender: 'female' }), 'She is my friend');
  test('Select other', fmt('en', 'friend', { gender: 'other' }), 'They are my friend');

  // Combined Plurals + Select
  console.log('\n📝 PLURALS + SELECT COMBINED');
  test('1 msg male', fmt('en', 'notification', { count: 1, gender: 'male' }), 'He sent you 1 message');
  test('5 msg male', fmt('en', 'notification', { count: 5, gender: 'male' }), 'He sent you 5 messages');
  test('1 msg female', fmt('en', 'notification', { count: 1, gender: 'female' }), 'She sent you 1 message');
  test('3 msg female', fmt('en', 'notification', { count: 3, gender: 'female' }), 'She sent you 3 messages');

  // Norwegian
  console.log('\n📝 NORWEGIAN TRANSLATIONS');
  test('Norwegian greeting', fmt('nb', 'greeting', { name: 'Verden' }), 'Hei, Verden!');
  test('Norwegian plural', fmt('nb', 'items', { count: 5 }), '5 gjenstander');
  test('Norwegian select', fmt('nb', 'friend', { gender: 'male' }), 'Han er vennen min');

} catch (e) {
  console.error(`\n❌ ${e.message}`);
}

console.log();
console.log('═'.repeat(60));
console.log(`Results: ${passed} passed, ${failed} failed`);
console.log('═'.repeat(60));

process.exit(failed > 0 ? 1 : 0);
