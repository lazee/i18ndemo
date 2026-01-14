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
 * Demonstrates ICU4J MessageFormat features.
 */
public class IcuDemo {

    /**
     * Loads messages from a JSON locale file.
     */
    private static Map<String, String> loadMessages(String locale) throws IOException {
        String path = "/locales/" + locale + ".json";
        try (Reader reader = new InputStreamReader(
                IcuDemo.class.getResourceAsStream(path), StandardCharsets.UTF_8)) {
            return new Gson().fromJson(reader, new TypeToken<Map<String, String>>(){}.getType());
        }
    }

    /**
     * Formats a message using ICU MessageFormat.
     */
    private static String format(Map<String, String> messages, Locale locale, String key, Map<String, Object> args) {
        String pattern = messages.get(key);
        MessageFormat formatter = new MessageFormat(pattern, locale);
        return formatter.format(args);
    }

    /**
     * Runs the ICU4J demo for a specific locale.
     */
    private static void runDemo(String langCode) throws IOException {
        Map<String, String> messages = loadMessages(langCode);
        Locale locale = Locale.forLanguageTag(langCode);
        System.out.printf("%n--- Language: %s ---%n%n", langCode.toUpperCase());

        // Basic interpolation
        System.out.println("1. Basic Interpolation:");
        Map<String, Object> args = new HashMap<>();
        args.put("name", "World");
        System.out.printf("   %s%n", format(messages, locale, "greeting", args));

        // Plurals
        System.out.println("\n2. Plurals:");
        for (int count : new int[]{0, 1, 5}) {
            args = new HashMap<>();
            args.put("count", count);
            System.out.printf("   count=%d: %s%n", count, format(messages, locale, "items", args));
        }

        // Plurals with sentence
        System.out.println("\n3. Plurals in Sentences:");
        for (int count : new int[]{0, 1, 3}) {
            args = new HashMap<>();
            args.put("count", count);
            System.out.printf("   count=%d: %s%n", count, format(messages, locale, "cart", args));
        }

        // Select (gender/context)
        System.out.println("\n4. Select (gender):");
        for (String gender : new String[]{"male", "female", "other"}) {
            args = new HashMap<>();
            args.put("gender", gender);
            System.out.printf("   %s: %s%n", gender, format(messages, locale, "friend", args));
        }

        // Combined: Plurals + Select
        System.out.println("\n5. Plurals + Select Combined:");
        String[][] testCases = {{"1", "male"}, {"5", "male"}, {"1", "female"}, {"3", "female"}};
        for (String[] tc : testCases) {
            int count = Integer.parseInt(tc[0]);
            args = new HashMap<>();
            args.put("count", count);
            args.put("gender", tc[1]);
            System.out.printf("   %d msg, %s: %s%n", count, tc[1], format(messages, locale, "notification", args));
        }
    }

    public static void main(String[] args) throws IOException {
        System.out.println("=".repeat(60));
        System.out.println("ICU4J MessageFormat (Java) Demo");
        System.out.println("=".repeat(60));

        runDemo("en");
        runDemo("nb");

        System.out.println("\n" + "=".repeat(60));
        System.out.println("Demo complete!");
        System.out.println("=".repeat(60));
    }
}
