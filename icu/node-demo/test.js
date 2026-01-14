import { IntlMessageFormat } from 'intl-messageformat';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import assert from 'assert';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Loads translation messages from JSON files.
 */
function loadMessages() {
  const en = JSON.parse(readFileSync(join(__dirname, '../locales/en.json'), 'utf-8'));
  const nb = JSON.parse(readFileSync(join(__dirname, '../locales/nb.json'), 'utf-8'));
  return { en, nb };
}

/**
 * Formats a message using ICU MessageFormat.
 */
function fmt(messages, locale, key, values = {}) {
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
  }
  assert.strictEqual(actual, expected, `${name} failed`);
}

/**
 * Runs all ICU MessageFormat feature tests.
 */
function runTests() {
  const messages = loadMessages();

  console.log('═'.repeat(60));
  console.log('ICU MessageFormat (Node.js) - Feature Tests');
  console.log('═'.repeat(60));

  let passed = 0;
  let failed = 0;

  try {
    // Test 1: Basic Interpolation
    console.log('\n📝 INTERPOLATION');
    test('Basic interpolation', fmt(messages, 'en', 'greeting', { name: 'World' }), 'Hello, World!');
    passed++;

    // Test 2: Plurals
    console.log('\n📝 PLURALS');
    test('Plural zero', fmt(messages, 'en', 'items', { count: 0 }), 'No items');
    passed++;
    test('Plural one', fmt(messages, 'en', 'items', { count: 1 }), '1 item');
    passed++;
    test('Plural other', fmt(messages, 'en', 'items', { count: 5 }), '5 items');
    passed++;

    // Test 3: Plurals in sentences
    console.log('\n📝 PLURALS IN SENTENCES');
    test('Cart empty', fmt(messages, 'en', 'cart', { count: 0 }), 'Your cart is empty');
    passed++;
    test('Cart one item', fmt(messages, 'en', 'cart', { count: 1 }), 'You have 1 item in your cart');
    passed++;
    test('Cart multiple', fmt(messages, 'en', 'cart', { count: 3 }), 'You have 3 items in your cart');
    passed++;

    // Test 4: Select (Context)
    console.log('\n📝 SELECT (CONTEXT)');
    test('Select male', fmt(messages, 'en', 'friend', { gender: 'male' }), 'He is my friend');
    passed++;
    test('Select female', fmt(messages, 'en', 'friend', { gender: 'female' }), 'She is my friend');
    passed++;
    test('Select other', fmt(messages, 'en', 'friend', { gender: 'other' }), 'They are my friend');
    passed++;

    // Test 5: Combined Plurals + Select
    console.log('\n📝 PLURALS + SELECT COMBINED');
    test('1 msg male', fmt(messages, 'en', 'notification', { count: 1, gender: 'male' }), 'He sent you 1 message');
    passed++;
    test('5 msg male', fmt(messages, 'en', 'notification', { count: 5, gender: 'male' }), 'He sent you 5 messages');
    passed++;
    test('1 msg female', fmt(messages, 'en', 'notification', { count: 1, gender: 'female' }), 'She sent you 1 message');
    passed++;
    test('3 msg female', fmt(messages, 'en', 'notification', { count: 3, gender: 'female' }), 'She sent you 3 messages');
    passed++;

    // Test 6: Norwegian language
    console.log('\n📝 NORWEGIAN TRANSLATIONS');
    test('Norwegian greeting', fmt(messages, 'nb', 'greeting', { name: 'Verden' }), 'Hei, Verden!');
    passed++;
    test('Norwegian plural', fmt(messages, 'nb', 'items', { count: 5 }), '5 gjenstander');
    passed++;
    test('Norwegian select', fmt(messages, 'nb', 'friend', { gender: 'male' }), 'Han er vennen min');
    passed++;

  } catch (e) {
    failed++;
    console.error(`\n❌ Test failed: ${e.message}`);
  }

  console.log('\n' + '═'.repeat(60));
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log('═'.repeat(60));

  process.exit(failed > 0 ? 1 : 0);
}

runTests();
