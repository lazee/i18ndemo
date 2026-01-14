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

    // Convert count to fixed decimal for plural rules
    let fd = fixed_decimal::FixedDecimal::from(count);
    rules.category_for(&fd)
}

/// Simple ICU-like message formatter.
/// Supports basic interpolation, plurals, and select.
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
            // Parse placeholder
            let mut placeholder = String::new();
            let mut depth = 1;
            while let Some(c) = chars.next() {
                if c == '{' {
                    depth += 1;
                    placeholder.push(c);
                } else if c == '}' {
                    depth -= 1;
                    if depth == 0 {
                        break;
                    }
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

/// Processes a single placeholder like "name" or "count, plural, ...".
fn process_placeholder(placeholder: &str, locale: &str, args: &HashMap<&str, Value>) -> String {
    let parts: Vec<&str> = placeholder.splitn(3, ',').map(|s| s.trim()).collect();
    let var_name = parts[0];

    if parts.len() == 1 {
        // Simple interpolation: {name}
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

/// Processes plural format like "=0{No items} one{{count} item} other{{count} items}".
fn process_plural(var_name: &str, options_str: &str, locale: &str, args: &HashMap<&str, Value>) -> String {
    let count = match args.get(var_name) {
        Some(Value::Number(n)) => n.as_i64().unwrap_or(0),
        _ => 0,
    };

    let options = parse_options(options_str);

    // Check for exact match first (=0, =1, etc.)
    let exact_key = format!("={}", count);
    if let Some(template) = options.get(exact_key.as_str()) {
        return format_pattern(template, locale, args);
    }

    // Get plural category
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

/// Processes select format like "male{He} female{She} other{They}".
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

/// Parses options like "=0{text} one{text} other{text}" into a HashMap.
fn parse_options(options_str: &str) -> HashMap<&str, &str> {
    let mut result = HashMap::new();
    let mut chars = options_str.chars().peekable();
    let mut current_pos = 0;

    while current_pos < options_str.len() {
        // Skip whitespace
        while current_pos < options_str.len() && options_str[current_pos..].starts_with(char::is_whitespace) {
            current_pos += 1;
        }
        if current_pos >= options_str.len() {
            break;
        }

        // Find the key (everything before {)
        let remaining = &options_str[current_pos..];
        let brace_pos = match remaining.find('{') {
            Some(pos) => pos,
            None => break,
        };

        let key = remaining[..brace_pos].trim();
        current_pos += brace_pos + 1;

        // Find matching closing brace
        let mut depth = 1;
        let value_start = current_pos;
        while current_pos < options_str.len() && depth > 0 {
            match options_str.chars().nth(current_pos) {
                Some('{') => depth += 1,
                Some('}') => depth -= 1,
                _ => {}
            }
            if depth > 0 {
                current_pos += 1;
            }
        }

        let value = &options_str[value_start..current_pos];
        result.insert(key, value);
        current_pos += 1; // Skip closing brace
    }

    result
}

/// Runs the ICU MessageFormat demo for a locale.
fn run_demo(locale: &str) {
    let messages = load_messages(locale);
    println!("\n--- Language: {} ---\n", locale.to_uppercase());

    // Basic interpolation
    println!("1. Basic Interpolation:");
    let mut args: HashMap<&str, Value> = HashMap::new();
    args.insert("name", Value::String("World".to_string()));
    println!("   {}", format(&messages, locale, "greeting", &args));

    // Plurals
    println!("\n2. Plurals:");
    for count in [0, 1, 5] {
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(count.into()));
        println!("   count={}: {}", count, format(&messages, locale, "items", &args));
    }

    // Plurals with sentence
    println!("\n3. Plurals in Sentences:");
    for count in [0, 1, 3] {
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(count.into()));
        println!("   count={}: {}", count, format(&messages, locale, "cart", &args));
    }

    // Select (gender/context)
    println!("\n4. Select (gender):");
    for gender in ["male", "female", "other"] {
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("gender", Value::String(gender.to_string()));
        println!("   {}: {}", gender, format(&messages, locale, "friend", &args));
    }

    // Combined: Plurals + Select
    println!("\n5. Plurals + Select Combined:");
    for (count, gender) in [(1, "male"), (5, "male"), (1, "female"), (3, "female")] {
        let mut args: HashMap<&str, Value> = HashMap::new();
        args.insert("count", Value::Number(count.into()));
        args.insert("gender", Value::String(gender.to_string()));
        println!("   {} msg, {}: {}", count, gender, format(&messages, locale, "notification", &args));
    }
}

fn main() {
    println!("{}", "=".repeat(60));
    println!("ICU MessageFormat (Rust) Demo");
    println!("{}", "=".repeat(60));

    run_demo("en");
    run_demo("nb");

    println!();
    println!("{}", "=".repeat(60));
    println!("Demo complete!");
    println!("{}", "=".repeat(60));
}
