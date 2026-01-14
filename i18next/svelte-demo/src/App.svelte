<script>
  import { i18n } from './i18n.js';
  import i18next from './i18n.js';

  let locale = 'en';
  let count = 1;
  let gender = 'male';

  function changeLocale(lang) {
    locale = lang;
    i18next.changeLanguage(lang);
  }
</script>

<main>
  <h1>i18next Svelte Demo</h1>

  <div class="controls">
    <label>
      Language:
      <select bind:value={locale} on:change={() => changeLocale(locale)}>
        <option value="en">English</option>
        <option value="nb">Norwegian</option>
      </select>
    </label>
    <label>
      Count:
      <input type="number" bind:value={count} min="0" />
    </label>
    <label>
      Gender:
      <select bind:value={gender}>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
    </label>
  </div>

  <section>
    <h2>1. Basic Interpolation</h2>
    <p>{$i18n.t('greeting', { name: 'World' })}</p>
  </section>

  <section>
    <h2>2. Plurals</h2>
    <p>{$i18n.t('item', { count })}</p>
  </section>

  <section>
    <h2>3. Plurals in Sentences</h2>
    <p>{$i18n.t('cart', { count })}</p>
  </section>

  <section>
    <h2>4. Context (Gender)</h2>
    <p>{$i18n.t('friend', { context: gender })}</p>
  </section>

  <section>
    <h2>5. Nesting</h2>
    <p>{$i18n.t('outer')}</p>
  </section>

  <section>
    <h2>6. Plurals + Context Combined</h2>
    <p>{$i18n.t('notification', { count, context: gender })}</p>
  </section>

  <hr />

  <h2>All Variations</h2>
  <table>
    <thead>
      <tr>
        <th>Feature</th>
        <th>Result</th>
      </tr>
    </thead>
    <tbody>
      {#each [0, 1, 5] as n}
        <tr>
          <td>Plural (count={n})</td>
          <td>{$i18n.t('item', { count: n })}</td>
        </tr>
      {/each}
      {#each ['male', 'female', 'other'] as g}
        <tr>
          <td>Context ({g})</td>
          <td>{$i18n.t('friend', { context: g })}</td>
        </tr>
      {/each}
      {#each [[1, 'male'], [5, 'male'], [1, 'female'], [3, 'female']] as [c, g]}
        <tr>
          <td>Combined ({c} msg, {g})</td>
          <td>{$i18n.t('notification', { count: c, context: g })}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</main>

<style>
  main {
    font-family: system-ui, sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
  }
  .controls {
    margin-bottom: 20px;
    padding: 15px;
    background: #f0f0f0;
    border-radius: 8px;
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }
  label {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  input[type="number"] {
    width: 60px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th, td {
    padding: 10px;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }
  th {
    background: #333;
    color: white;
  }
  hr {
    margin: 30px 0;
  }
</style>
