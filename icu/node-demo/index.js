import { IntlMessageFormat } from 'intl-messageformat';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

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
function formatMessage(messages, locale, key, values = {}) {
  const pattern = messages[locale][key];
  const formatter = new IntlMessageFormat(pattern, locale);
  return formatter.format(values);
}

/**
 * Demonstrates all ICU MessageFormat features.
 */
function runDemo() {
  const messages = loadMessages();

  console.log('='.repeat(60));
  console.log('ICU MessageFormat (Node.js) Demo');
  console.log('='.repeat(60));

  for (const lang of ['en', 'nb']) {
    console.log(`\n--- Language: ${lang.toUpperCase()} ---\n`);

    // Basic interpolation
    console.log('1. Basic Interpolation:');
    console.log(`   ${formatMessage(messages, lang, 'greeting', { name: 'World' })}`);

    // Plurals
    console.log('\n2. Plurals:');
    console.log(`   count=0: ${formatMessage(messages, lang, 'items', { count: 0 })}`);
    console.log(`   count=1: ${formatMessage(messages, lang, 'items', { count: 1 })}`);
    console.log(`   count=5: ${formatMessage(messages, lang, 'items', { count: 5 })}`);

    // Plurals with sentence
    console.log('\n3. Plurals in Sentences:');
    console.log(`   count=0: ${formatMessage(messages, lang, 'cart', { count: 0 })}`);
    console.log(`   count=1: ${formatMessage(messages, lang, 'cart', { count: 1 })}`);
    console.log(`   count=3: ${formatMessage(messages, lang, 'cart', { count: 3 })}`);

    // Select (gender/context)
    console.log('\n4. Select (gender):');
    console.log(`   male:    ${formatMessage(messages, lang, 'friend', { gender: 'male' })}`);
    console.log(`   female:  ${formatMessage(messages, lang, 'friend', { gender: 'female' })}`);
    console.log(`   other:   ${formatMessage(messages, lang, 'friend', { gender: 'other' })}`);

    // Combined: Plurals + Select
    console.log('\n5. Plurals + Select Combined:');
    console.log(`   1 msg, male:   ${formatMessage(messages, lang, 'notification', { count: 1, gender: 'male' })}`);
    console.log(`   5 msg, male:   ${formatMessage(messages, lang, 'notification', { count: 5, gender: 'male' })}`);
    console.log(`   1 msg, female: ${formatMessage(messages, lang, 'notification', { count: 1, gender: 'female' })}`);
    console.log(`   3 msg, female: ${formatMessage(messages, lang, 'notification', { count: 3, gender: 'female' })}`);

    // Number formatting
    console.log('\n6. Number Formatting:');
    console.log(`   ${formatMessage(messages, lang, 'number', { val: 1234567 })}`);
  }

  console.log('\n' + '='.repeat(60));
  console.log('Demo complete!');
  console.log('='.repeat(60));
}

runDemo();
