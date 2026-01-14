package com.example

import java.util.Locale

/**
 * Stores test results for summary.
 */
private var passed = 0
private var failed = 0

/**
 * Test helper that asserts and prints results.
 */
fun test(name: String, actual: String, expected: String) {
    val pass = actual == expected
    val status = if (pass) "✓" else "✗"
    println("  $status $name")
    println("    Result: \"$actual\"")
    if (!pass) {
        println("    Expected: \"$expected\"")
        failed++
        throw AssertionError("$name failed")
    }
    passed++
}

fun main() {
    println("═".repeat(60))
    println("ICU4J MessageFormat (Kotlin) - Feature Tests")
    println("═".repeat(60))

    val en = loadMessages("en")
    val nb = loadMessages("nb")
    val enLocale = Locale.ENGLISH
    val nbLocale = Locale.forLanguageTag("nb")

    try {
        // Interpolation
        println("\n📝 INTERPOLATION")
        test("Basic interpolation",
            format(en, enLocale, "greeting", mapOf("name" to "World")),
            "Hello, World!")

        // Plurals
        println("\n📝 PLURALS")
        test("Plural zero",
            format(en, enLocale, "items", mapOf("count" to 0)),
            "No items")
        test("Plural one",
            format(en, enLocale, "items", mapOf("count" to 1)),
            "1 item")
        test("Plural other",
            format(en, enLocale, "items", mapOf("count" to 5)),
            "5 items")

        // Plurals in sentences
        println("\n📝 PLURALS IN SENTENCES")
        test("Cart empty",
            format(en, enLocale, "cart", mapOf("count" to 0)),
            "Your cart is empty")
        test("Cart one item",
            format(en, enLocale, "cart", mapOf("count" to 1)),
            "You have 1 item in your cart")
        test("Cart multiple",
            format(en, enLocale, "cart", mapOf("count" to 3)),
            "You have 3 items in your cart")

        // Select (Context)
        println("\n📝 SELECT (CONTEXT)")
        test("Select male",
            format(en, enLocale, "friend", mapOf("gender" to "male")),
            "He is my friend")
        test("Select female",
            format(en, enLocale, "friend", mapOf("gender" to "female")),
            "She is my friend")
        test("Select other",
            format(en, enLocale, "friend", mapOf("gender" to "other")),
            "They are my friend")

        // Combined Plurals + Select
        println("\n📝 PLURALS + SELECT COMBINED")
        test("1 msg male",
            format(en, enLocale, "notification", mapOf("count" to 1, "gender" to "male")),
            "He sent you 1 message")
        test("5 msg male",
            format(en, enLocale, "notification", mapOf("count" to 5, "gender" to "male")),
            "He sent you 5 messages")
        test("1 msg female",
            format(en, enLocale, "notification", mapOf("count" to 1, "gender" to "female")),
            "She sent you 1 message")
        test("3 msg female",
            format(en, enLocale, "notification", mapOf("count" to 3, "gender" to "female")),
            "She sent you 3 messages")

        // Norwegian
        println("\n📝 NORWEGIAN TRANSLATIONS")
        test("Norwegian greeting",
            format(nb, nbLocale, "greeting", mapOf("name" to "Verden")),
            "Hei, Verden!")
        test("Norwegian plural",
            format(nb, nbLocale, "items", mapOf("count" to 5)),
            "5 gjenstander")
        test("Norwegian select",
            format(nb, nbLocale, "friend", mapOf("gender" to "male")),
            "Han er vennen min")

    } catch (e: AssertionError) {
        System.err.println("\n❌ ${e.message}")
    }

    println()
    println("═".repeat(60))
    println("Results: $passed passed, $failed failed")
    println("═".repeat(60))

    if (failed > 0) System.exit(1)
}
