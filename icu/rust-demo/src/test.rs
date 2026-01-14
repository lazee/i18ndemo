use icu_locid::locale;
use icu_plurals::{PluralCategory, PluralRules};
use icu_provider::DataLocale;
use serde_json::Value;
use std::collections::HashMap;
use std::fs;

/// Loads messages from a JSON locale file.
fn load_messages(locale: &str) -> HashMap<String, Value> {
    let path = format!("locales/{}.json", locale);
    let content = fs::read_to_string(&path).expect(&format!("Failed to read {}", path));
    serde_json::from_str(&content).expect("Failed to parse JSON")
}

/// Gets the plural category for a count in a given locale.
fn get_plural_category(locale_str: &str, count: i64) -> PluralCategory {
    let locale = match locale_str {
        "nb" => locale!("nb"),
        _ => locale!("en"),
    };
    let data_locale: DataLocale = locale.into();
    let rules = PluralRules::try_new_cardinal(&data_locale).expect("Failed to create plural rules");
    let fd = fixed_decimal::FixedDecimal::from(count);
    rules.category_for(&fd)
}

/// Simple ICU-like message formatter.
fn format(messages: &HashMap<String, Value>, locale: &str, key: &str, args: &HashMap<&str, Value>) -> String {
    let pattern = messages.get(key)
        .and_then(|v| v.as_str())
        .expect(&format!("Key not found: {}", key));
    format_pattern(pattern, locale, args)
}

/// Parses and formats an ICU MessageFormat pattern.
fn format_pattern(pattern: &str, locale: &str, args: &HashMap<&str, Value>) -> String {
    let mut result = String::new();
    let mut chars = pattern.chars().peekable();

    while let Some(ch) = chars.next() {
        if ch == '{' {
            let mut placeholder = String::new();
            let mut depth = 1;
            while let Some(c) = chars.next() {
                if c == '{' {
                    depth += 1;
                    placeholder.push(c);
                } else if c == '}' {
                    depth -= 1;
                    if depth == 0 { break; }
                    placeholder.push(c);
                } else {
                    placeholder.push(c);
                }
            }
            result.push_str(&process_placeholder(&placeholder, locale, args));
        } else {
            result.push(ch);
        }
    }
    result
}

/// Processes a single placeholder.
fn process_placeholder(placeholder: &str, locale: &str, args: &HashMap<&str, Value>) -> String {
    let parts: Vec<&str> = placeholder.splitn(3, ',').map(|s| s.trim()).collect();
    let var_name = parts[0];

    if parts.len() == 1 {
        match args.get(var_name) {
            Some(Value::String(s)) => s.clone(),
            Some(Value::Number(n)) => n.to_string(),
            _ => format!("{{{}}}", var_name),
        }
    } else if parts.len() >= 2 {
        let format_type = parts[1];
        match format_type {
            "plural" => process_plural(var_name, parts.get(2).unwrap_or(&""), locale, args),
            "select" => process_select(var_name, parts.get(2).unwrap_or(&""), locale, args),
            _ => format!("{{{}}}", placeholder),
        }
    } else {
        format!("{{{}}}", placeholder)
    }
}

/// Processes plural format.
fn process_plural(var_name: &str, options_str: &str, locale: &str, args: &HashMap<&str, Value>) -> String {
    let count = match args.get(var_name) {
        Some(Value::Number(n)) => n.as_i64().unwrap_or(0),
        _ => 0,
    };

    let options = parse_options(options_str);
    let exact_key = format!("={}", count);
    if let Some(template) = options.get(exact_key.as_str()) {
        return format_pattern(template, locale, args);
    }

    let category = get_plural_category(locale, count);
    let category_str = match category {
        PluralCategory::Zero => "zero",
        PluralCategory::One => "one",
        PluralCategory::Two => "two",
        PluralCategory::Few => "few",
        PluralCategory::Many => "many",
        PluralCategory::Other => "other",
    };

    if let Some(template) = options.get(category_str) {
        format_pattern(template, locale, args)
    } else if let Some(template) = options.get("other") {
        format_pattern(template, locale, args)
    } else {
        count.to_string()
    }
}

/// Processes select format.
fn process_select(var_name: &str, options_str: &str, locale: &str, args: &HashMap<&str, Value>) -> String {
    let value = match args.get(var_name) {
        Some(Value::String(s)) => s.as_str(),
        _ => "other",
    };

    let options = parse_options(options_str);

    if let Some(template) = options.get(value) {
        format_pattern(template, locale, args)
    } else if let Some(template) = options.get("other") {
        format_pattern(template, locale, args)
    } else {
        value.to_string()
    }
}

/// Parses options into a HashMap.
fn parse_options(options_str: &str) -> HashMap<&str, &str> {
    let mut result = HashMap::new();
    let mut current_pos = 0;

    while current_pos < options_str.len() {
        while current_pos < options_str.len() && options_str[current_pos..].starts_with(char::is_whitespace) {
            current_pos += 1;
        }
        if current_pos >= options_str.len() { break; }

        let remaining = &options_str[current_pos..];
        let brace_pos = match remaining.find('{') {
            Some(pos) => pos,
            None => break,
        };

        let key = remaining[..brace_pos].trim();
        current_pos += brace_pos + 1;

        let mut depth = 1;
        let value_start = current_pos;
        while current_pos < options_str.len() && depth > 0 {
            match options_str.chars().nth(current_pos) {
                Some('{') => depth += 1,
                Some('}') => depth -= 1,
                _ => {}
            }
            if depth > 0 { current_pos += 1; }
        }

        let value = &options_str[value_start..current_pos];
        result.insert(key, value);
        current_pos += 1;
    }
    result
}

static mut PASSED: i32 = 0;
static mut FAILED: i32 = 0;

/// Test helper that asserts and prints results.
fn test(name: &str, actual: &str, expected: &str) {
    let pass = actual == expected;
    let status = if pass { "✓" } else { "✗" };
    println!("  {} {}", status, name);
    println!("    Result: \"{}\"", actual);
    if !pass {
        println!("    Expected: \"{}\"", expected);
        unsafe { FAILED += 1; }
        panic!("{} failed", name);
    }
    unsafe { PASSED += 1; }
}

fn main() {
    println!("{}", "═".repeat(60));
    println!("ICU MessageFormat (Rust) - Feature Tests");
    println!("{}", "═".repeat(60));

    let en = load_messages("en");
    let nb = load_messages("nb");

    let result = std::panic::catch_unwind(|| {
        // Interpolation
        println!("\n📝 INTERPOLATION");
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("name", Value::String("World".to_string()));
        test("Basic interpolation", &format(&en, "en", "greeting", &args), "Hello, World!");

        // Plurals
        println!("\n📝 PLURALS");
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(0.into()));
        test("Plural zero", &format(&en, "en", "items", &args), "No items");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(1.into()));
        test("Plural one", &format(&en, "en", "items", &args), "1 item");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(5.into()));
        test("Plural other", &format(&en, "en", "items", &args), "5 items");

        // Plurals in sentences
        println!("\n📝 PLURALS IN SENTENCES");
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(0.into()));
        test("Cart empty", &format(&en, "en", "cart", &args), "Your cart is empty");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(1.into()));
        test("Cart one item", &format(&en, "en", "cart", &args), "You have 1 item in your cart");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(3.into()));
        test("Cart multiple", &format(&en, "en", "cart", &args), "You have 3 items in your cart");

        // Select (Context)
        println!("\n📝 SELECT (CONTEXT)");
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("gender", Value::String("male".to_string()));
        test("Select male", &format(&en, "en", "friend", &args), "He is my friend");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("gender", Value::String("female".to_string()));
        test("Select female", &format(&en, "en", "friend", &args), "She is my friend");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("gender", Value::String("other".to_string()));
        test("Select other", &format(&en, "en", "friend", &args), "They are my friend");

        // Combined Plurals + Select
        println!("\n📝 PLURALS + SELECT COMBINED");
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(1.into()));
        args.insert("gender", Value::String("male".to_string()));
        test("1 msg male", &format(&en, "en", "notification", &args), "He sent you 1 message");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(5.into()));
        args.insert("gender", Value::String("male".to_string()));
        test("5 msg male", &format(&en, "en", "notification", &args), "He sent you 5 messages");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(1.into()));
        args.insert("gender", Value::String("female".to_string()));
        test("1 msg female", &format(&en, "en", "notification", &args), "She sent you 1 message");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(3.into()));
        args.insert("gender", Value::String("female".to_string()));
        test("3 msg female", &format(&en, "en", "notification", &args), "She sent you 3 messages");

        // Norwegian
        println!("\n📝 NORWEGIAN TRANSLATIONS");
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("name", Value::String("Verden".to_string()));
        test("Norwegian greeting", &format(&nb, "nb", "greeting", &args), "Hei, Verden!");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(5.into()));
        test("Norwegian plural", &format(&nb, "nb", "items", &args), "5 gjenstander");

        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("gender", Value::String("male".to_string()));
        test("Norwegian select", &format(&nb, "nb", "friend", &args), "Han er vennen min");
    });

    if result.is_err() {
        eprintln!("\n❌ Test failed");
    }

    println!();
    println!("{}", "═".repeat(60));
    unsafe {
        println!("Results: {} passed, {} failed", PASSED, FAILED);
    }
    println!("{}", "═".repeat(60));

    unsafe {
        if FAILED > 0 {
            std::process::exit(1);
        }
    }
}
