package main

import (
	"fmt"
	"testing"
)

var testMessages map[string]map[string]string

func init() {
	testMessages = make(map[string]map[string]string)
	en, _ := loadMessages("en")
	nb, _ := loadMessages("nb")
	testMessages["en"] = en
	testMessages["nb"] = nb
}

// testFormat is a helper that tests and prints translation results.
func testFormat(t *testing.T, locale, name, key string, args map[string]interface{}, expected string) {
	t.Helper()
	result, err := format(testMessages[locale], locale, key, args)
	if err != nil {
		t.Errorf("%s error: %v", name, err)
		return
	}
	fmt.Printf("    %s: \"%s\"\n", name, result)
	if result != expected {
		t.Errorf("%s failed: got %q, want %q", name, result, expected)
	}
}

func TestInterpolation(t *testing.T) {
	fmt.Println("\n📝 INTERPOLATION")
	testFormat(t, "en", "Basic interpolation", "greeting", map[string]interface{}{"name": "World"}, "Hello, World!")
}

func TestPlurals(t *testing.T) {
	fmt.Println("\n📝 PLURALS")
	testFormat(t, "en", "Plural zero", "items", map[string]interface{}{"count": 0}, "No items")
	testFormat(t, "en", "Plural one", "items", map[string]interface{}{"count": 1}, "1 item")
	testFormat(t, "en", "Plural other", "items", map[string]interface{}{"count": 5}, "5 items")
}

func TestPluralsInSentences(t *testing.T) {
	fmt.Println("\n📝 PLURALS IN SENTENCES")
	testFormat(t, "en", "Cart empty", "cart", map[string]interface{}{"count": 0}, "Your cart is empty")
	testFormat(t, "en", "Cart one", "cart", map[string]interface{}{"count": 1}, "You have 1 item in your cart")
	testFormat(t, "en", "Cart multiple", "cart", map[string]interface{}{"count": 3}, "You have 3 items in your cart")
}

func TestSelect(t *testing.T) {
	fmt.Println("\n📝 SELECT (CONTEXT)")
	testFormat(t, "en", "Select male", "friend", map[string]interface{}{"gender": "male"}, "He is my friend")
	testFormat(t, "en", "Select female", "friend", map[string]interface{}{"gender": "female"}, "She is my friend")
	testFormat(t, "en", "Select other", "friend", map[string]interface{}{"gender": "other"}, "They are my friend")
}

func TestPluralsSelectCombined(t *testing.T) {
	fmt.Println("\n📝 PLURALS + SELECT COMBINED")
	testFormat(t, "en", "1 msg male", "notification", map[string]interface{}{"count": 1, "gender": "male"}, "He sent you 1 message")
	testFormat(t, "en", "5 msg male", "notification", map[string]interface{}{"count": 5, "gender": "male"}, "He sent you 5 messages")
	testFormat(t, "en", "1 msg female", "notification", map[string]interface{}{"count": 1, "gender": "female"}, "She sent you 1 message")
	testFormat(t, "en", "3 msg female", "notification", map[string]interface{}{"count": 3, "gender": "female"}, "She sent you 3 messages")
}

func TestNorwegian(t *testing.T) {
	fmt.Println("\n📝 NORWEGIAN TRANSLATIONS")
	testFormat(t, "nb", "Norwegian greeting", "greeting", map[string]interface{}{"name": "Verden"}, "Hei, Verden!")
	testFormat(t, "nb", "Norwegian plural", "items", map[string]interface{}{"count": 5}, "5 gjenstander")
	testFormat(t, "nb", "Norwegian select", "friend", map[string]interface{}{"gender": "male"}, "Han er vennen min")
}
