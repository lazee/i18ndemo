import { describe, it, expect, beforeAll } from 'vitest';
import i18n from './i18n';

/**
 * Test suite for i18next features in React.
 */
describe('i18next Features', () => {
  beforeAll(async () => {
    await i18n.changeLanguage('en');
  });

  describe('Interpolation', () => {
    it('should interpolate variables', () => {
      const result = i18n.t('greeting', { name: 'World' });
      console.log(`    Interpolation: "${result}"`);
      expect(result).toBe('Hello, World!');
    });
  });

  describe('Plurals', () => {
    it('should handle zero count', () => {
      const result = i18n.t('item', { count: 0 });
      console.log(`    Plural zero: "${result}"`);
      expect(result).toBe('No items');
    });

    it('should handle singular', () => {
      const result = i18n.t('item', { count: 1 });
      console.log(`    Plural one: "${result}"`);
      expect(result).toBe('1 item');
    });

    it('should handle plural', () => {
      const result = i18n.t('item', { count: 5 });
      console.log(`    Plural other: "${result}"`);
      expect(result).toBe('5 items');
    });

    it('should handle cart empty', () => {
      const result = i18n.t('cart', { count: 0 });
      console.log(`    Cart empty: "${result}"`);
      expect(result).toBe('Your cart is empty');
    });

    it('should handle cart with items', () => {
      const result = i18n.t('cart', { count: 3 });
      console.log(`    Cart items: "${result}"`);
      expect(result).toBe('You have 3 items in your cart');
    });
  });

  describe('Context', () => {
    it('should handle male context', () => {
      const result = i18n.t('friend', { context: 'male' });
      console.log(`    Context male: "${result}"`);
      expect(result).toBe('He is my friend');
    });

    it('should handle female context', () => {
      const result = i18n.t('friend', { context: 'female' });
      console.log(`    Context female: "${result}"`);
      expect(result).toBe('She is my friend');
    });

    it('should handle default context', () => {
      const result = i18n.t('friend');
      console.log(`    Context default: "${result}"`);
      expect(result).toBe('They are my friend');
    });
  });

  describe('Nesting', () => {
    it('should resolve nested translations', () => {
      const result = i18n.t('outer');
      console.log(`    Nesting outer: "${result}"`);
      expect(result).toBe('Outer contains: This is the inner text');
    });

    it('should resolve nested app name', () => {
      const result = i18n.t('welcome');
      console.log(`    Nesting welcome: "${result}"`);
      expect(result).toBe('Welcome to i18next Demo');
    });
  });

  describe('Plurals + Context Combined', () => {
    it('should handle 1 message from male', () => {
      const result = i18n.t('notification', { count: 1, context: 'male' });
      console.log(`    1 msg male: "${result}"`);
      expect(result).toBe('He sent you 1 message');
    });

    it('should handle 5 messages from male', () => {
      const result = i18n.t('notification', { count: 5, context: 'male' });
      console.log(`    5 msg male: "${result}"`);
      expect(result).toBe('He sent you 5 messages');
    });

    it('should handle 1 message from female', () => {
      const result = i18n.t('notification', { count: 1, context: 'female' });
      console.log(`    1 msg female: "${result}"`);
      expect(result).toBe('She sent you 1 message');
    });

    it('should handle 3 messages from female', () => {
      const result = i18n.t('notification', { count: 3, context: 'female' });
      console.log(`    3 msg female: "${result}"`);
      expect(result).toBe('She sent you 3 messages');
    });
  });

  describe('Norwegian Translations', () => {
    beforeAll(async () => {
      await i18n.changeLanguage('nb');
    });

    it('should translate greeting', () => {
      const result = i18n.t('greeting', { name: 'Verden' });
      console.log(`    Norwegian greeting: "${result}"`);
      expect(result).toBe('Hei, Verden!');
    });

    it('should translate plurals', () => {
      const result = i18n.t('item', { count: 5 });
      console.log(`    Norwegian plural: "${result}"`);
      expect(result).toBe('5 gjenstander');
    });

    it('should translate context', () => {
      const result = i18n.t('friend', { context: 'male' });
      console.log(`    Norwegian context: "${result}"`);
      expect(result).toBe('Han er vennen min');
    });

    it('should translate nesting', () => {
      const result = i18n.t('welcome');
      console.log(`    Norwegian nesting: "${result}"`);
      expect(result).toBe('Velkommen til i18next Demo');
    });
  });
});
