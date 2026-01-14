import { useState } from 'react'
import { IntlProvider, FormattedMessage } from 'react-intl'

// ICU MessageFormat messages
const messages: Record<string, Record<string, string>> = {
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
}

/**
 * Main application component demonstrating ICU MessageFormat with react-intl.
 */
function App() {
  const [locale, setLocale] = useState('en')
  const [count, setCount] = useState(1)
  const [gender, setGender] = useState('male')

  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      <div style={{ fontFamily: 'system-ui', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <h1>ICU MessageFormat (React) Demo</h1>

        <div style={{ marginBottom: '20px', padding: '15px', background: '#f0f0f0', borderRadius: '8px' }}>
          <label style={{ marginRight: '20px' }}>
            Language:
            <select value={locale} onChange={e => setLocale(e.target.value)} style={{ marginLeft: '8px' }}>
              <option value="en">English</option>
              <option value="nb">Norwegian</option>
            </select>
          </label>
          <label style={{ marginRight: '20px' }}>
            Count:
            <input
              type="number"
              value={count}
              onChange={e => setCount(Number(e.target.value))}
              style={{ width: '60px', marginLeft: '8px' }}
            />
          </label>
          <label>
            Gender:
            <select value={gender} onChange={e => setGender(e.target.value)} style={{ marginLeft: '8px' }}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
        </div>

        <section>
          <h2>1. Basic Interpolation</h2>
          <p><FormattedMessage id="greeting" values={{ name: 'World' }} /></p>
        </section>

        <section>
          <h2>2. Plurals</h2>
          <p><FormattedMessage id="items" values={{ count }} /></p>
        </section>

        <section>
          <h2>3. Plurals in Sentences</h2>
          <p><FormattedMessage id="cart" values={{ count }} /></p>
        </section>

        <section>
          <h2>4. Select (Gender/Context)</h2>
          <p><FormattedMessage id="friend" values={{ gender }} /></p>
        </section>

        <section>
          <h2>5. Plurals + Select Combined</h2>
          <p><FormattedMessage id="notification" values={{ count, gender }} /></p>
        </section>

        <hr style={{ margin: '30px 0' }} />

        <h2>All Variations</h2>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr style={{ background: '#333', color: 'white' }}>
              <th style={{ padding: '10px', textAlign: 'left' }}>Feature</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Result</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 5].map(n => (
              <tr key={`plural-${n}`} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>Plural (count={n})</td>
                <td style={{ padding: '10px' }}><FormattedMessage id="items" values={{ count: n }} /></td>
              </tr>
            ))}
            {['male', 'female', 'other'].map(g => (
              <tr key={`select-${g}`} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>Select ({g})</td>
                <td style={{ padding: '10px' }}><FormattedMessage id="friend" values={{ gender: g }} /></td>
              </tr>
            ))}
            {[[1, 'male'], [5, 'male'], [1, 'female'], [3, 'female']].map(([c, g]) => (
              <tr key={`combo-${c}-${g}`} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>Combined ({c} msg, {g})</td>
                <td style={{ padding: '10px' }}><FormattedMessage id="notification" values={{ count: c, gender: g }} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </IntlProvider>
  )
}

export default App
