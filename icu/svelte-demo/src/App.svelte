<script>
  import { locale, t } from './i18n.js';

  let count = 1;
  let gender = 'male';
</script>

<main>
  <h1>ICU MessageFormat Svelte Demo</h1>

  <div class="controls">
    <label>
      Language:
      <select bind:value={$locale}>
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
    <p>{$t('greeting', { name: 'World' })}</p>
  </section>

  <section>
    <h2>2. Plurals</h2>
    <p>{$t('items', { count })}</p>
  </section>

  <section>
    <h2>3. Plurals in Sentences</h2>
    <p>{$t('cart', { count })}</p>
  </section>

  <section>
    <h2>4. Select (Gender/Context)</h2>
    <p>{$t('friend', { gender })}</p>
  </section>

  <section>
    <h2>5. Plurals + Select Combined</h2>
    <p>{$t('notification', { count, gender })}</p>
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
          <td>{$t('items', { count: n })}</td>
        </tr>
      {/each}
      {#each ['male', 'female', 'other'] as g}
        <tr>
          <td>Select ({g})</td>
          <td>{$t('friend', { gender: g })}</td>
        </tr>
      {/each}
      {#each [[1, 'male'], [5, 'male'], [1, 'female'], [3, 'female']] as [c, g]}
        <tr>
          <td>Combined ({c} msg, {g})</td>
          <td>{$t('notification', { count: c, gender: g })}</td>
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
