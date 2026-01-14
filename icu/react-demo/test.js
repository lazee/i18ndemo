/**
 * Node.js test for ICU MessageFormat using intl-messageformat.
 * Tests the same patterns used in the React demo.
 */
import { IntlMessageFormat } from 'intl-messageformat';
import fs from 'fs';

const messages = {
  en: JSON.parse(fs.readFileSync('public/locales/en.json', 'utf8')),
  nb: JSON.parse(fs.readFileSync('public/locales/nb.json', 'utf8'))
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
console.log('ICU MessageFormat (React/intl-messageformat) - Feature Tests');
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
