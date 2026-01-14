# i18n Demo Projects

Comparing internationalization (i18n) library support across multiple languages.

This project evaluates two major i18n ecosystems:
1. **i18next** - JavaScript-first i18n framework with ports to other languages
2. **ICU MessageFormat** - Unicode standard implemented across many languages

---

## i18next Ecosystem Status

### i18next v4 JSON Format

This project uses the **i18next v4** JSON format, which is the current standard:

```json
{
  "greeting": "Hello, {{name}}!",
  "item_zero": "No items",
  "item_one": "{{count}} item",
  "item_other": "{{count}} items",
  "friend_male": "He is my friend",
  "friend_female": "She is my friend",
  "friend": "They are my friend",
  "notification_male_one": "He sent you {{count}} message",
  "notification_male_other": "He sent you {{count}} messages"
}
```

**v4 Format Key Changes:**
- **Interpolation**: `{{variable}}` syntax
- **Plurals**: `_zero`, `_one`, `_two`, `_few`, `_many`, `_other` suffixes (CLDR categories)
- **Context**: `_contextValue` suffix (e.g., `_male`, `_female`)
- **Combined**: Context comes BEFORE plural: `key_context_plural` (e.g., `notification_male_one`)
- **Nesting**: `$t(otherKey)` to reference other keys

### Features Tested

| Feature | i18next v4 Syntax | Description |
|---------|-------------------|-------------|
| **Interpolation** | `{{name}}` | Variable substitution |
| **Plurals** | `key_one`, `key_other`, `key_zero` | CLDR plural forms |
| **Nesting** | `$t(otherKey)` | Reference other translation keys |
| **Context** | `key_male`, `key_female` | Context-based variants |
| **Combined** | `key_male_one`, `key_male_other` | Context + Plural |
| **Formatting** | `{{val, number}}` | Number/date/currency formatting |
| **Objects/Arrays** | `returnObjects: true` | Return structured data |

### i18next Port Compatibility Matrix

| Language | Library | v4 Format | Interpolation | Plurals | Nesting | Context | Combined | Same JSON? |
|----------|---------|-----------|---------------|---------|---------|---------|----------|------------|
| **Node.js** | [i18next](https://www.i18next.com/) | ✅ v4 | `{{var}}` ✅ | `_one/_other/_zero` ✅ | `$t()` ✅ | `_ctx` ✅ | ✅ Full | ✅ **Yes** |
| **React** | [react-i18next](https://react.i18next.com/) | ✅ v4 | `{{var}}` ✅ | `_one/_other/_zero` ✅ | `$t()` ✅ | `_ctx` ✅ | ✅ Full | ✅ **Yes** |
| **Svelte** | [svelte-i18next](https://github.com/NishuGoel/svelte-i18next) | ✅ v4 | `{{var}}` ✅ | `_one/_other/_zero` ✅ | `$t()` ✅ | `_ctx` ✅ | ✅ Full | ✅ **Yes** |
| **Go** | [go-i18next](https://github.com/yuangwei/go-i18next) | ❌ None | `{{.Var}}` ⚠️ | ❌ None | ❌ None | ❌ None | ❌ None | ❌ No |
| **Java** | [i18next-java](https://github.com/lenaschimmel/i18next) | ⚠️ v3 | `__var__` ⚠️ | `_plural` only ⚠️ | `$t()` ✅ | `_ctx` ✅ | ⚠️ Partial | ❌ No |
| **Android/Kotlin** | [i18next-android](https://github.com/i18next/i18next-android) | ⚠️ v3 | `__var__` ⚠️ | `_plural` only ⚠️ | `$t()` ✅ | `_ctx` ✅ | ⚠️ Partial | ❌ No |
| **Rust** | ❌ **None exists** | — | — | — | — | — | — | — |

### i18next Version Support Notes

| Library | Format Version | Notes |
|---------|----------------|-------|
| i18next (JS) | **v4** ✅ | Full v4 support, CLDR plural suffixes |
| react-i18next | **v4** ✅ | Uses i18next core, full v4 support |
| svelte-i18next | **v4** ✅ | Uses i18next core, full v4 support |
| go-i18next | ❌ None | Only basic interpolation with Go template syntax |
| i18next-java | **v3** ⚠️ | Uses `__var__` interpolation, only `_plural` suffix |
| i18next-android | **v3** ⚠️ | Same limitations as Java port |

### i18next Conclusion

- ✅ **Full v4 support**: Node.js, React, Svelte (can share same JSON files)
- ⚠️ **v3/Partial support**: Java, Kotlin (different syntax, limited plurals)
- ❌ **No support**: Go (basic only), Rust (none exists)

**Key Issue**: Only JavaScript-based implementations (Node.js, React, Svelte) support the v4 format and can share the same JSON translation files.

---

## ICU MessageFormat Ecosystem Status

### ICU Message Format

ICU MessageFormat is a Unicode standard with consistent syntax across all languages:

```json
{
  "greeting": "Hello, {name}!",
  "items": "{count, plural, =0{No items} one{{count} item} other{{count} items}}",
  "friend": "{gender, select, male{He is my friend} female{She is my friend} other{They are my friend}}",
  "notification": "{gender, select, male{{count, plural, one{He sent you {count} message} other{He sent you {count} messages}}} female{...}}"
}
```

**ICU Format Features:**
- **Interpolation**: `{variable}` syntax
- **Plurals**: `{n, plural, one{...} other{...}}` inline
- **Select**: `{var, select, value1{...} value2{...}}` for context/gender
- **Nested**: Plurals inside select (or vice versa)

### Features Tested

| Feature | ICU Syntax | Description |
|---------|------------|-------------|
| **Interpolation** | `{name}` | Variable substitution |
| **Plurals** | `{n, plural, one{...} other{...}}` | CLDR plural forms |
| **Select (Context)** | `{gender, select, male{...} female{...}}` | Choice based on keyword |
| **Number Format** | `{val, number}` | Locale-aware number formatting |
| **Date Format** | `{val, date, long}` | Locale-aware date formatting |
| **Currency** | `{val, number, currency}` | Currency formatting |

### ICU Library Compatibility Matrix

| Language | Library | Interpolation | Plurals | Select | Combined | Number Fmt | Standard ICU? |
|----------|---------|---------------|---------|--------|----------|------------|---------------|
| **Node.js** | [intl-messageformat](https://formatjs.io/) | `{var}` ✅ | ✅ Full CLDR | ✅ Native | ✅ Full | ✅ Native | ✅ **Yes** |
| **React** | [react-intl](https://formatjs.io/docs/react-intl/) | `{var}` ✅ | ✅ Full CLDR | ✅ Native | ✅ Full | ✅ Native | ✅ **Yes** |
| **Svelte** | [intl-messageformat](https://formatjs.io/) | `{var}` ✅ | ✅ Full CLDR | ✅ Native | ✅ Full | ✅ Native | ✅ **Yes** |
| **Go** | [gotnospirit/messageformat](https://github.com/gotnospirit/messageformat) | `{var}` ✅ | ✅ Full CLDR | ✅ Native | ✅ Full | ⚠️ Limited | ✅ **Yes** |
| **Java** | [ICU4J](https://unicode-org.github.io/icu/userguide/icu4j/) | `{var}` ✅ | ✅ Full CLDR | ✅ Native | ✅ Full | ✅ Native | ✅ **Yes** |
| **Kotlin** | [ICU4J](https://unicode-org.github.io/icu/userguide/icu4j/) | `{var}` ✅ | ✅ Full CLDR | ✅ Native | ✅ Full | ✅ Native | ✅ **Yes** |
| **Rust** | [icu4x](https://github.com/aspect-dev/icu4x-messageformat) | `{var}` ✅ | ✅ Full CLDR | ✅ Native | ✅ Full | ⚠️ Limited | ⚠️ Partial |

### ICU Conclusion

- ✅ **Full support**: Node.js, React, Svelte, Go, Java, Kotlin (can share same ICU message strings)
- ⚠️ **Partial support**: Rust (ecosystem still maturing, but functional)

**Key Advantage**: ICU MessageFormat is a Unicode standard with mature implementations in most languages. All implementations can share the same message format strings.

---

## Comparison Summary

| Aspect | i18next (v4) | ICU MessageFormat |
|--------|--------------|-------------------|
| **Origin** | JavaScript library | Unicode standard |
| **Cross-language support** | Poor (only JS fully supports v4) | Excellent (standard format) |
| **Nesting/References** | ✅ `$t(key)` | ❌ Not supported |
| **Objects/Arrays** | ✅ Supported | ❌ Not supported |
| **Plural forms** | ✅ CLDR via suffixes | ✅ CLDR inline |
| **Context/Gender** | ✅ Via suffixes | ✅ Via `select` |
| **Combined plural+context** | ✅ `key_ctx_plural` suffix | ✅ Nested `select`+`plural` |
| **File format** | JSON with special keys | Messages as strings |
| **Same file across languages** | ❌ Only JS implementations | ✅ All implementations |

---

## Project Structure

```
i18ndemo/
├── i18next/           # i18next ecosystem demos
│   ├── node-demo/     # Node.js with i18next (v4)
│   ├── react-demo/    # React with react-i18next (v4)
│   └── svelte-demo/   # Svelte with svelte-i18next (v4)
├── icu/               # ICU MessageFormat ecosystem demos
│   ├── locales/       # Shared ICU message files
│   ├── node-demo/     # Node.js with intl-messageformat
│   ├── react-demo/    # React with react-intl
│   ├── svelte-demo/   # Svelte with intl-messageformat
│   ├── go-demo/       # Go with gotnospirit/messageformat
│   ├── java-demo/     # Java with ICU4J
│   ├── kotlin-demo/   # Kotlin with ICU4J
│   └── rust-demo/     # Rust with icu4x
├── Makefile           # Run tests for all demos
└── README.md          # This file
```

---

## Running Tests

```bash
# Run all tests
make test

# i18next demos only
make test-i18next
make test-i18next-node
make test-i18next-svelte

# ICU demos only
make test-icu
make test-icu-node
make test-icu-svelte
make test-icu-react
make test-icu-go
make test-icu-java
make test-icu-kotlin
make test-icu-rust

# Interactive demos
make demo-i18next-svelte
make demo-icu-svelte
make demo-icu-react
```

---

## IDE/Editor Support

### VS Code Extensions

| Extension | i18next | ICU | Features |
|-----------|---------|-----|----------|
| [i18n Ally](https://github.com/lokalise/i18n-ally) | ✅ Full | ✅ Full | Inline translations, autocomplete, extraction, multi-framework |
| [Sherlock](https://marketplace.visualstudio.com/items?itemName=inlang.vs-code-extension) | ✅ Full | ⚠️ Limited | Modern i18n Ally alternative, inline editing |
| [i18next Autocomplete](https://marketplace.visualstudio.com/items?itemName=ArielMints.i18next-autocomplete) | ✅ Full | ❌ No | IntelliSense for i18next keys |
| [i18nexus](https://marketplace.visualstudio.com/items?itemName=i18nexus.i18nexus) | ✅ Full | ❌ No | Official i18nexus integration |
| [i18n Studio](https://marketplace.visualstudio.com/items?itemName=AdrienAudouard.i18n-studio) | ✅ Full | ❌ No | Inline display, autocomplete |

**Recommended for i18next**: [i18n Ally](https://github.com/lokalise/i18n-ally) - most comprehensive, supports v4 format
**Recommended for ICU**: [i18n Ally](https://github.com/lokalise/i18n-ally) - supports ICU MessageFormat via FormatJS

### JetBrains (IntelliJ, WebStorm, etc.)

| Plugin | i18next | ICU | Features |
|--------|---------|-----|----------|
| [I18n Support](https://plugins.jetbrains.com/plugin/12981-i18n-support) | ✅ Full | ❌ No | Key annotation, navigation, react-i18next |
| [i18n Ally](https://plugins.jetbrains.com/plugin/17212-i18n-ally) | ✅ Full | ✅ Full | Port of VS Code extension |
| [easy-i18n](https://plugins.jetbrains.com/plugin/16316-easy-i18n) | ✅ Full | ⚠️ Limited | Multi-format support (JSON, YAML, Properties) |
| [ICU](https://plugins.jetbrains.com/plugin/11003-icu) | ❌ No | ✅ Full | ICU syntax highlighting, formatting, spell check |

**Recommended for i18next**: [I18n Support](https://plugins.jetbrains.com/plugin/12981-i18n-support) or [i18n Ally](https://plugins.jetbrains.com/plugin/17212-i18n-ally)
**Recommended for ICU**: [ICU Plugin](https://plugins.jetbrains.com/plugin/11003-icu) + [i18n Ally](https://plugins.jetbrains.com/plugin/17212-i18n-ally)

### Feature Comparison

| Feature | i18n Ally (VS Code) | I18n Support (JetBrains) | ICU Plugin (JetBrains) |
|---------|---------------------|--------------------------|------------------------|
| Inline translation preview | ✅ | ✅ | ❌ |
| Key autocomplete | ✅ | ✅ | ❌ |
| Go to definition | ✅ | ✅ | ✅ |
| Syntax highlighting | ✅ | ✅ | ✅ |
| Missing key detection | ✅ | ✅ | ❌ |
| Auto-extraction | ✅ | ❌ | ❌ |
| ICU syntax validation | ⚠️ Basic | ❌ | ✅ Full |
| Plural/Select highlighting | ⚠️ Basic | ❌ | ✅ Full |

### IDE Support Conclusion

- **i18next**: Excellent IDE support in both VS Code and JetBrains
- **ICU**: Good support, but fewer dedicated tools
- **Best overall**: [i18n Ally](https://github.com/lokalise/i18n-ally) works with both formats

---

## Translation Management Platforms

### Commercial Platforms

| Platform | i18next | ICU | Starting Price | Best For |
|----------|---------|-----|----------------|----------|
| [Lokalise](https://lokalise.com/) | ✅ Full | ✅ Full | $140/month | Developer teams, mobile apps, agile workflows |
| [Crowdin](https://crowdin.com/) | ✅ Full | ✅ Full | $40/month | Large-scale projects, 600+ integrations, community translation |
| [Phrase](https://phrase.com/) | ✅ Full | ✅ Full | $25/month | Versatile, separate TMS and Strings products |
| [Transifex](https://transifex.com/) | ✅ Full | ✅ Full | $139/month | Software localization, CI/CD integration |
| [Smartling](https://smartling.com/) | ✅ Full | ✅ Full | Custom | Enterprise, high-volume, quality guarantee |
| [Locize](https://locize.com/) | ✅ Native | ⚠️ Plugin | $9/month | i18next-first (built by i18next creators) |
| [SimpleLocalize](https://simplelocalize.io/) | ✅ Full | ✅ Full | Free tier | Budget-friendly, AI translations, CDN hosting |
| [POEditor](https://poeditor.com/) | ✅ Full | ⚠️ Limited | Free (1K words) | Small teams, crowdsourcing, affordable |

### Self-Hosted / Open Source

| Platform | i18next | ICU | License | Best For |
|----------|---------|-----|---------|----------|
| [Tolgee](https://tolgee.io/) | ✅ Full | ✅ Full | Apache 2.0 | Modern, in-context editing, developer-friendly |
| [Weblate](https://weblate.org/) | ✅ Full | ✅ Full | GPL-3.0 | Git integration, open source projects |

### Detailed Platform Comparison

#### Tier 1: Enterprise / Full-Featured

| Feature | Lokalise | Crowdin | Phrase | Smartling |
|---------|----------|---------|--------|-----------|
| **Pricing** | $140+/mo | $40+/mo | $25+/mo | Custom |
| **i18next v4 support** | ✅ | ✅ | ✅ | ✅ |
| **ICU MessageFormat** | ✅ | ✅ | ✅ | ✅ |
| **Git integration** | ✅ GitHub, GitLab, Bitbucket | ✅ 600+ tools | ✅ Full | ✅ Full |
| **CLI tool** | ✅ | ✅ | ✅ | ✅ |
| **API** | ✅ REST | ✅ REST | ✅ REST | ✅ REST |
| **Machine translation** | ✅ Google, DeepL | ✅ Multiple | ✅ Multiple | ✅ Neural MT |
| **Translation memory** | ✅ | ✅ | ✅ | ✅ |
| **In-context editing** | ✅ | ✅ | ✅ | ✅ |
| **Figma/Sketch plugin** | ✅ | ✅ | ✅ | ✅ |
| **SOC 2 / ISO 27001** | ✅ | ✅ | ✅ | ✅ |

#### Tier 2: Mid-Range / Specialized

| Feature | Transifex | Locize | SimpleLocalize | POEditor |
|---------|-----------|--------|----------------|----------|
| **Pricing** | $139+/mo | $9+/mo | Free tier | Free tier |
| **i18next v4 support** | ✅ | ✅ Native | ✅ | ✅ |
| **ICU MessageFormat** | ✅ | ⚠️ Via plugin | ✅ | ⚠️ Limited |
| **Git integration** | ✅ | ⚠️ Manual | ✅ GitHub, GitLab | ✅ GitHub |
| **CLI tool** | ✅ | ✅ | ✅ | ✅ |
| **API** | ✅ REST | ✅ REST | ✅ REST | ✅ REST |
| **Machine translation** | ✅ | ❌ | ✅ OpenAI | ✅ |
| **CDN hosting** | ✅ | ✅ | ✅ Cloudflare | ❌ |
| **Live translation sync** | ✅ | ✅ Real-time | ✅ | ❌ |
| **Open source friendly** | ✅ Free | ❌ | ✅ Free tier | ✅ |

#### Tier 3: Self-Hosted / Open Source

| Feature | Tolgee | Weblate |
|---------|--------|---------|
| **License** | Apache 2.0 | GPL-3.0 |
| **Cloud option** | ✅ Yes | ✅ Yes |
| **Self-hosted** | ✅ Docker | ✅ Docker |
| **i18next support** | ✅ Full | ✅ Full |
| **ICU MessageFormat** | ✅ Full | ✅ Full |
| **Git integration** | ✅ | ✅ Native |
| **In-context editing** | ✅ ALT+click | ❌ |
| **Machine translation** | ✅ DeepL, Google, AWS | ✅ Multiple |
| **Translation memory** | ✅ | ✅ |
| **Data ownership** | ✅ Full | ✅ Full |
| **No vendor lock-in** | ✅ | ✅ |

### Platform Recommendations

**For i18next projects:**
1. **[Locize](https://locize.com/)** - Built by i18next creators, native integration, real-time sync
2. **[SimpleLocalize](https://simplelocalize.io/)** - Budget-friendly, good i18next support, AI features
3. **[Tolgee](https://tolgee.io/)** (self-hosted) - Modern, in-context editing, full control

**For ICU MessageFormat projects:**
1. **[Crowdin](https://crowdin.com/)** - Best value, 600+ integrations, strong ICU support
2. **[Phrase](https://phrase.com/)** - Comprehensive ICU documentation, versatile
3. **[Weblate](https://weblate.org/)** (self-hosted) - Mature, Git-native, open source

**For enterprise / large teams:**
1. **[Lokalise](https://lokalise.com/)** - Best developer experience, agile workflows
2. **[Smartling](https://smartling.com/)** - Quality guarantee, enterprise features
3. **[Crowdin](https://crowdin.com/)** - Scale + community translation

**For startups / small teams:**
1. **[SimpleLocalize](https://simplelocalize.io/)** - Free tier, affordable scaling
2. **[POEditor](https://poeditor.com/)** - Very affordable, crowdsourcing
3. **[Tolgee](https://tolgee.io/)** - Self-host for free, modern UX

**For open source projects:**
1. **[Weblate](https://weblate.org/)** - GPL, Git-native, used by many OSS projects
2. **[Tolgee](https://tolgee.io/)** - Apache 2.0, developer-friendly
3. **[Transifex](https://transifex.com/)** - Free for unfunded OSS projects

---

## Recommendation

**For cross-language projects**: Use **ICU MessageFormat**
- Standard format works across all major languages
- Single set of translation files for entire stack
- Better tooling ecosystem (translation management systems)

**For JavaScript-only projects**: Either works
- i18next offers more features (nesting, objects)
- ICU is more standard and future-proof

---

## Sources

### i18next
- [i18next Documentation](https://www.i18next.com/)
- [i18next v4 JSON Format](https://www.i18next.com/misc/json-format)
- [react-i18next](https://react.i18next.com/)
- [svelte-i18next](https://github.com/NishuGoel/svelte-i18next)

### ICU
- [ICU MessageFormat](https://unicode-org.github.io/icu/userguide/format_parse/messages/)
- [FormatJS (intl-messageformat)](https://formatjs.io/)
- [ICU4J](https://unicode-org.github.io/icu/userguide/icu4j/)
- [Go messageformat](https://github.com/gotnospirit/messageformat)
- [ICU4X (Rust)](https://github.com/aspect-dev/icu4x-messageformat)
