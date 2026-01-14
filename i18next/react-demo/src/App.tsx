import { useTranslation } from 'react-i18next';

/**
 * Demo component showcasing i18next features: plurals, nesting, and context.
 */
function App() {
  const { t, i18n } = useTranslation();

  /**
   * Toggles between English and Norwegian languages.
   */
  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'nb' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div style={{ fontFamily: 'system-ui', padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>React i18next Demo</h1>

      <button onClick={toggleLanguage} style={{ marginBottom: '2rem', padding: '0.5rem 1rem' }}>
        {t('switchLang')} ({i18n.language === 'en' ? 'Norwegian' : 'English'})
      </button>

      <section>
        <h2>1. Basic Interpolation</h2>
        <p>{t('greeting', { name: 'World' })}</p>
      </section>

      <section>
        <h2>2. Plurals</h2>
        <ul>
          <li>count=0: {t('item', { count: 0 })}</li>
          <li>count=1: {t('item', { count: 1 })}</li>
          <li>count=5: {t('item', { count: 5 })}</li>
        </ul>
      </section>

      <section>
        <h2>3. Plurals in Sentences</h2>
        <ul>
          <li>count=0: {t('cart', { count: 0 })}</li>
          <li>count=1: {t('cart', { count: 1 })}</li>
          <li>count=3: {t('cart', { count: 3 })}</li>
        </ul>
      </section>

      <section>
        <h2>4. Context (gender)</h2>
        <ul>
          <li>male: {t('friend', { context: 'male' })}</li>
          <li>female: {t('friend', { context: 'female' })}</li>
          <li>default: {t('friend')}</li>
        </ul>
      </section>

      <section>
        <h2>5. Nesting</h2>
        <ul>
          <li>{t('outer')}</li>
          <li>{t('welcome')}</li>
        </ul>
      </section>

      <section>
        <h2>6. Plurals + Context Combined</h2>
        <ul>
          <li>1 msg, male: {t('notification', { count: 1, context: 'male' })}</li>
          <li>5 msg, male: {t('notification', { count: 5, context: 'male' })}</li>
          <li>1 msg, female: {t('notification', { count: 1, context: 'female' })}</li>
          <li>3 msg, female: {t('notification', { count: 3, context: 'female' })}</li>
        </ul>
      </section>
    </div>
  );
}

export default App;
