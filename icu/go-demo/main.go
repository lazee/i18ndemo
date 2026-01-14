package main

import (
	"embed"
	"encoding/json"
	"fmt"
	"strings"

	"github.com/gotnospirit/messageformat"
)

//go:embed locales/*.json
var localeFS embed.FS

// loadMessages loads messages from embedded JSON locale file.
func loadMessages(locale string) (map[string]string, error) {
	data, err := localeFS.ReadFile("locales/" + locale + ".json")
	if err != nil {
		return nil, err
	}
	var messages map[string]string
	err = json.Unmarshal(data, &messages)
	return messages, err
}

// format formats a message using ICU MessageFormat.
func format(messages map[string]string, locale, key string, args map[string]interface{}) (string, error) {
	pattern := messages[key]
	mf, err := messageformat.NewWithCulture(locale)
	if err != nil {
		return "", err
	}
	formatter, err := mf.Parse(pattern)
	if err != nil {
		return "", fmt.Errorf("parse error for %s: %v", key, err)
	}
	return formatter.FormatMap(args)
}

// runDemo demonstrates ICU MessageFormat features for a locale.
func runDemo(locale string) {
	messages, err := loadMessages(locale)
	if err != nil {
		fmt.Printf("Error loading %s: %v\n", locale, err)
		return
	}

	fmt.Printf("\n--- Language: %s ---\n\n", strings.ToUpper(locale))

	// Basic interpolation
	fmt.Println("1. Basic Interpolation:")
	result, _ := format(messages, locale, "greeting", map[string]interface{}{"name": "World"})
	fmt.Printf("   %s\n", result)

	// Plurals
	fmt.Println("\n2. Plurals:")
	for _, count := range []int{0, 1, 5} {
		result, _ := format(messages, locale, "items", map[string]interface{}{"count": count})
		fmt.Printf("   count=%d: %s\n", count, result)
	}

	// Plurals with sentence
	fmt.Println("\n3. Plurals in Sentences:")
	for _, count := range []int{0, 1, 3} {
		result, _ := format(messages, locale, "cart", map[string]interface{}{"count": count})
		fmt.Printf("   count=%d: %s\n", count, result)
	}

	// Select (gender/context)
	fmt.Println("\n4. Select (gender):")
	for _, gender := range []string{"male", "female", "other"} {
		result, _ := format(messages, locale, "friend", map[string]interface{}{"gender": gender})
		fmt.Printf("   %s: %s\n", gender, result)
	}

	// Combined: Plurals + Select
	fmt.Println("\n5. Plurals + Select Combined:")
	testCases := []struct {
		count  int
		gender string
	}{{1, "male"}, {5, "male"}, {1, "female"}, {3, "female"}}
	for _, tc := range testCases {
		result, _ := format(messages, locale, "notification", map[string]interface{}{
			"count":  tc.count,
			"gender": tc.gender,
		})
		fmt.Printf("   %d msg, %s: %s\n", tc.count, tc.gender, result)
	}
}

func main() {
	fmt.Println(strings.Repeat("=", 60))
	fmt.Println("ICU MessageFormat (Go) Demo")
	fmt.Println(strings.Repeat("=", 60))

	runDemo("en")
	runDemo("nb")

	fmt.Println()
	fmt.Println(strings.Repeat("=", 60))
	fmt.Println("Demo complete!")
	fmt.Println(strings.Repeat("=", 60))
}
