package com.example

import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import com.ibm.icu.text.MessageFormat
import java.util.Locale

/**
 * Loads messages from a JSON locale file in resources.
 */
fun loadMessages(locale: String): Map<String, String> {
    val path = "/locales/$locale.json"
    val stream = object {}.javaClass.getResourceAsStream(path)
        ?: throw IllegalArgumentException("Locale file not found: $path")
    return stream.reader().use { reader ->
        Gson().fromJson(reader, object : TypeToken<Map<String, String>>() {}.type)
    }
}

/**
 * Formats a message using ICU MessageFormat.
 */
fun format(messages: Map<String, String>, locale: Locale, key: String, args: Map<String, Any>): String {
    val pattern = messages[key] ?: throw IllegalArgumentException("Key not found: $key")
    val formatter = MessageFormat(pattern, locale)
    return formatter.format(args)
}

/**
 * Runs the ICU4J demo for a specific locale.
 */
fun runDemo(langCode: String) {
    val messages = loadMessages(langCode)
    val locale = Locale.forLanguageTag(langCode)
    println("\n--- Language: ${langCode.uppercase()} ---\n")

    // Basic interpolation
    println("1. Basic Interpolation:")
    println("   ${format(messages, locale, "greeting", mapOf("name" to "World"))}")

    // Plurals
    println("\n2. Plurals:")
    listOf(0, 1, 5).forEach { count ->
        println("   count=$count: ${format(messages, locale, "items", mapOf("count" to count))}")
    }

    // Plurals with sentence
    println("\n3. Plurals in Sentences:")
    listOf(0, 1, 3).forEach { count ->
        println("   count=$count: ${format(messages, locale, "cart", mapOf("count" to count))}")
    }

    // Select (gender/context)
    println("\n4. Select (gender):")
    listOf("male", "female", "other").forEach { gender ->
        println("   $gender: ${format(messages, locale, "friend", mapOf("gender" to gender))}")
    }

    // Combined: Plurals + Select
    println("\n5. Plurals + Select Combined:")
    listOf(
        1 to "male", 5 to "male", 1 to "female", 3 to "female"
    ).forEach { (count, gender) ->
        val result = format(messages, locale, "notification", mapOf("count" to count, "gender" to gender))
        println("   $count msg, $gender: $result")
    }
}

fun main() {
    println("=".repeat(60))
    println("ICU4J MessageFormat (Kotlin) Demo")
    println("=".repeat(60))

    runDemo("en")
    runDemo("nb")

    println()
    println("=".repeat(60))
    println("Demo complete!")
    println("=".repeat(60))
}
