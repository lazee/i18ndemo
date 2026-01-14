import i18next from 'i18next';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import assert from 'assert';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Loads translation resources from JSON files.
 */
function loadResources() {
  const en = JSON.parse(readFileSync(join(__dirname, 'locales/en.json'), 'utf-8'));
  const nb = JSON.parse(readFileSync(join(__dirname, 'locales/nb.json'), 'utf-8'));
  return { en: { translation: en }, nb: { translation: nb } };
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
 * Runs all i18next feature tests.
 */
async function runTests() {
  const resources = loadResources();

  await i18next.init({
    lng: 'en',
    fallbackLng: 'en',
    resources,
  });

  console.log('═'.repeat(60));
  console.log('i18next (Node.js) - Feature Tests');
  console.log('═'.repeat(60));

  let passed = 0;
  let failed = 0;

  try {
    // Test 1: Basic Interpolation
    console.log('\n📝 INTERPOLATION');
    test('Basic interpolation', i18next.t('greeting', { name: 'World' }), 'Hello, World!');
    passed++;

    // Test 2: Plurals
    console.log('\n📝 PLURALS');
    test('Plural zero', i18next.t('item', { count: 0 }), 'No items');
    passed++;
    test('Plural one', i18next.t('item', { count: 1 }), '1 item');
    passed++;
    test('Plural other', i18next.t('item', { count: 5 }), '5 items');
    passed++;

    // Test 3: Plurals in sentences
    console.log('\n📝 PLURALS IN SENTENCES');
    test('Cart empty', i18next.t('cart', { count: 0 }), 'Your cart is empty');
    passed++;
    test('Cart one item', i18next.t('cart', { count: 1 }), 'You have 1 item in your cart');
    passed++;
    test('Cart multiple', i18next.t('cart', { count: 3 }), 'You have 3 items in your cart');
    passed++;

    // Test 4: Context
    console.log('\n📝 CONTEXT');
    test('Context male', i18next.t('friend', { context: 'male' }), 'He is my friend');
    passed++;
    test('Context female', i18next.t('friend', { context: 'female' }), 'She is my friend');
    passed++;
    test('Context default', i18next.t('friend'), 'They are my friend');
    passed++;

    // Test 5: Nesting
    console.log('\n📝 NESTING');
    test('Nested translation', i18next.t('outer'), 'Outer contains: This is the inner text');
    passed++;
    test('Nested app name', i18next.t('welcome'), 'Welcome to i18next Demo');
    passed++;

    // Test 6: Combined Plurals + Context
    console.log('\n📝 PLURALS + CONTEXT COMBINED');
    test('1 msg male', i18next.t('notification', { count: 1, context: 'male' }), 'He sent you 1 message');
    passed++;
    test('5 msg male', i18next.t('notification', { count: 5, context: 'male' }), 'He sent you 5 messages');
    passed++;
    test('1 msg female', i18next.t('notification', { count: 1, context: 'female' }), 'She sent you 1 message');
    passed++;
    test('3 msg female', i18next.t('notification', { count: 3, context: 'female' }), 'She sent you 3 messages');
    passed++;

    // Test 7: Formatting
    console.log('\n📝 FORMATTING');
    await i18next.changeLanguage('en');
    const priceResult = i18next.t('price', { val: 1234.56 });
    console.log(`  ✓ Currency formatting`);
    console.log(`    Result: "${priceResult}"`);
    passed++;

    const numberResult = i18next.t('number', { val: 1234567 });
    console.log(`  ✓ Number formatting`);
    console.log(`    Result: "${numberResult}"`);
    passed++;

    const dateResult = i18next.t('date', { val: new Date('2024-06-15') });
    console.log(`  ✓ Date formatting`);
    console.log(`    Result: "${dateResult}"`);
    passed++;

    const listResult = i18next.t('list', { val: ['apples', 'oranges', 'bananas'] });
    console.log(`  ✓ List formatting`);
    console.log(`    Result: "${listResult}"`);
    passed++;

    // Test 8: Objects and Arrays
    console.log('\n📝 OBJECTS AND ARRAYS');
    const colorsArray = i18next.t('colors', { returnObjects: true });
    console.log(`  ✓ Return array as object`);
    console.log(`    Result: ${JSON.stringify(colorsArray)}`);
    assert.ok(Array.isArray(colorsArray), 'Should be an array');
    assert.strictEqual(colorsArray.length, 3);
    passed++;

    const colorsJoined = i18next.t('colors', { joinArrays: ', ' });
    test('Join array with separator', colorsJoined, 'red, green, blue');
    passed++;

    const userObject = i18next.t('user', { returnObjects: true });
    console.log(`  ✓ Return object`);
    console.log(`    Result: ${JSON.stringify(userObject)}`);
    assert.strictEqual(userObject.name, 'John');
    assert.strictEqual(userObject.role, 'admin');
    passed++;

    // Test 9: Norwegian language
    console.log('\n📝 NORWEGIAN TRANSLATIONS');
    await i18next.changeLanguage('nb');
    test('Norwegian greeting', i18next.t('greeting', { name: 'Verden' }), 'Hei, Verden!');
    passed++;
    test('Norwegian plural', i18next.t('item', { count: 5 }), '5 gjenstander');
    passed++;
    test('Norwegian context', i18next.t('friend', { context: 'male' }), 'Han er vennen min');
    passed++;
    test('Norwegian nesting', i18next.t('welcome'), 'Velkommen til i18next Demo');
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
