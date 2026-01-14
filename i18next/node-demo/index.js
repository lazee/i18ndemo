import i18next from 'i18next';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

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
 * Demonstrates all i18next features: plurals, nesting, and context.
 */
async function runDemo() {
  const resources = loadResources();

  await i18next.init({
    lng: 'en',
    fallbackLng: 'en',
    resources,
  });

  console.log('='.repeat(60));
  console.log('i18next Node.js Demo');
  console.log('='.repeat(60));

  for (const lang of ['en', 'nb']) {
    await i18next.changeLanguage(lang);
    console.log(`\n--- Language: ${lang.toUpperCase()} ---\n`);

    // Basic interpolation
    console.log('1. Basic Interpolation:');
    console.log(`   ${i18next.t('greeting', { name: 'World' })}`);

    // Plurals
    console.log('\n2. Plurals:');
    console.log(`   count=0: ${i18next.t('item', { count: 0 })}`);
    console.log(`   count=1: ${i18next.t('item', { count: 1 })}`);
    console.log(`   count=5: ${i18next.t('item', { count: 5 })}`);

    // Plurals with sentence
    console.log('\n3. Plurals in Sentences:');
    console.log(`   count=0: ${i18next.t('cart', { count: 0 })}`);
    console.log(`   count=1: ${i18next.t('cart', { count: 1 })}`);
    console.log(`   count=3: ${i18next.t('cart', { count: 3 })}`);

    // Context
    console.log('\n4. Context (gender):');
    console.log(`   male:    ${i18next.t('friend', { context: 'male' })}`);
    console.log(`   female:  ${i18next.t('friend', { context: 'female' })}`);
    console.log(`   default: ${i18next.t('friend')}`);

    // Nesting
    console.log('\n5. Nesting:');
    console.log(`   ${i18next.t('outer')}`);
    console.log(`   ${i18next.t('welcome')}`);

    // Combined: Plurals + Context
    console.log('\n6. Plurals + Context Combined:');
    console.log(`   1 msg, male:   ${i18next.t('notification', { count: 1, context: 'male' })}`);
    console.log(`   5 msg, male:   ${i18next.t('notification', { count: 5, context: 'male' })}`);
    console.log(`   1 msg, female: ${i18next.t('notification', { count: 1, context: 'female' })}`);
    console.log(`   3 msg, female: ${i18next.t('notification', { count: 3, context: 'female' })}`);
  }

  console.log('\n' + '='.repeat(60));
  console.log('Demo complete!');
  console.log('='.repeat(60));
}

runDemo().catch(console.error);
