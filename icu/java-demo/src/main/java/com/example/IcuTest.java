package com.example;

import com.ibm.icu.text.MessageFormat;
import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Tests ICU4J MessageFormat features.
 */
public class IcuTest {

    private static int passed = 0;
    private static int failed = 0;

    /**
     * Loads messages from a JSON locale file.
     */
    private static Map<String, String> loadMessages(String locale) throws IOException {
        String path = "/locales/" + locale + ".json";
        try (Reader reader = new InputStreamReader(
                IcuTest.class.getResourceAsStream(path), StandardCharsets.UTF_8)) {
            return new Gson().fromJson(reader, new TypeToken<Map<String, String>>(){}.getType());
        }
    }

    /**
     * Formats a message using ICU MessageFormat.
     */
    private static String fmt(Map<String, String> messages, Locale locale, String key, Map<String, Object> args) {
        String pattern = messages.get(key);
        MessageFormat formatter = new MessageFormat(pattern, locale);
        return formatter.format(args);
    }

    /**
     * Test helper that asserts and prints results.
     */
    private static void test(String name, String actual, String expected) {
        boolean pass = actual.equals(expected);
        String status = pass ? "✓" : "✗";
        System.out.printf("  %s %s%n", status, name);
        System.out.printf("    Result: \"%s\"%n", actual);
        if (!pass) {
            System.out.printf("    Expected: \"%s\"%n", expected);
            failed++;
            throw new AssertionError(name + " failed");
        }
        passed++;
    }

    public static void main(String[] args) throws IOException {
        System.out.println("═".repeat(60));
        System.out.println("ICU4J MessageFormat (Java) - Feature Tests");
        System.out.println("═".repeat(60));

        Map<String, String> en = loadMessages("en");
        Map<String, String> nb = loadMessages("nb");
        Locale enLocale = Locale.ENGLISH;
        Locale nbLocale = Locale.forLanguageTag("nb");

        try {
            // Interpolation
            System.out.println("\n📝 INTERPOLATION");
            Map<String, Object> a = new HashMap<>();
            a.put("name", "World");
            test("Basic interpolation", fmt(en, enLocale, "greeting", a), "Hello, World!");

            // Plurals
            System.out.println("\n📝 PLURALS");
            a = new HashMap<>(); a.put("count", 0);
            test("Plural zero", fmt(en, enLocale, "items", a), "No items");
            a = new HashMap<>(); a.put("count", 1);
            test("Plural one", fmt(en, enLocale, "items", a), "1 item");
            a = new HashMap<>(); a.put("count", 5);
            test("Plural other", fmt(en, enLocale, "items", a), "5 items");

            // Plurals in sentences
            System.out.println("\n📝 PLURALS IN SENTENCES");
            a = new HashMap<>(); a.put("count", 0);
            test("Cart empty", fmt(en, enLocale, "cart", a), "Your cart is empty");
            a = new HashMap<>(); a.put("count", 1);
            test("Cart one item", fmt(en, enLocale, "cart", a), "You have 1 item in your cart");
            a = new HashMap<>(); a.put("count", 3);
            test("Cart multiple", fmt(en, enLocale, "cart", a), "You have 3 items in your cart");

            // Select (Context)
            System.out.println("\n📝 SELECT (CONTEXT)");
            a = new HashMap<>(); a.put("gender", "male");
            test("Select male", fmt(en, enLocale, "friend", a), "He is my friend");
            a = new HashMap<>(); a.put("gender", "female");
            test("Select female", fmt(en, enLocale, "friend", a), "She is my friend");
            a = new HashMap<>(); a.put("gender", "other");
            test("Select other", fmt(en, enLocale, "friend", a), "They are my friend");

            // Combined Plurals + Select
            System.out.println("\n📝 PLURALS + SELECT COMBINED");
            a = new HashMap<>(); a.put("count", 1); a.put("gender", "male");
            test("1 msg male", fmt(en, enLocale, "notification", a), "He sent you 1 message");
            a = new HashMap<>(); a.put("count", 5); a.put("gender", "male");
            test("5 msg male", fmt(en, enLocale, "notification", a), "He sent you 5 messages");
            a = new HashMap<>(); a.put("count", 1); a.put("gender", "female");
            test("1 msg female", fmt(en, enLocale, "notification", a), "She sent you 1 message");
            a = new HashMap<>(); a.put("count", 3); a.put("gender", "female");
            test("3 msg female", fmt(en, enLocale, "notification", a), "She sent you 3 messages");

            // Norwegian
            System.out.println("\n📝 NORWEGIAN TRANSLATIONS");
            a = new HashMap<>(); a.put("name", "Verden");
            test("Norwegian greeting", fmt(nb, nbLocale, "greeting", a), "Hei, Verden!");
            a = new HashMap<>(); a.put("count", 5);
            test("Norwegian plural", fmt(nb, nbLocale, "items", a), "5 gjenstander");
            a = new HashMap<>(); a.put("gender", "male");
            test("Norwegian select", fmt(nb, nbLocale, "friend", a), "Han er vennen min");

        } catch (AssertionError e) {
            System.err.println("\n❌ " + e.getMessage());
        }

        System.out.println("\n" + "═".repeat(60));
        System.out.printf("Results: %d passed, %d failed%n", passed, failed);
        System.out.println("═".repeat(60));

        System.exit(failed > 0 ? 1 : 0);
    }
}
