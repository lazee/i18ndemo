# i18n Demo - Test Runner
# Tests both i18next and ICU MessageFormat demos across languages

.PHONY: all test clean help
.PHONY: test-i18next test-i18next-node test-i18next-svelte
.PHONY: test-icu test-icu-node test-icu-react test-icu-svelte test-icu-go test-icu-java test-icu-kotlin test-icu-rust

# Default target
all: test

# Run all tests
test: test-i18next test-icu
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "All tests completed!"
	@echo "═══════════════════════════════════════════════════════════"

# ─────────────────────────────────────────────────────────────────────
# i18next Tests
# ─────────────────────────────────────────────────────────────────────

test-i18next: test-i18next-node test-i18next-svelte
	@echo ""
	@echo "✓ All i18next tests completed"

test-i18next-node:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing i18next - Node.js"
	@echo "═══════════════════════════════════════════════════════════"
	cd i18next/node-demo && npm install --silent && node index.js

test-i18next-svelte:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing i18next - Svelte"
	@echo "═══════════════════════════════════════════════════════════"
	cd i18next/svelte-demo && npm install --silent && npm test

# ─────────────────────────────────────────────────────────────────────
# ICU MessageFormat Tests
# ─────────────────────────────────────────────────────────────────────

test-icu: test-icu-node test-icu-svelte test-icu-go test-icu-java test-icu-kotlin test-icu-rust test-icu-react
	@echo ""
	@echo "✓ All ICU tests completed"

test-icu-node:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing ICU - Node.js (intl-messageformat)"
	@echo "═══════════════════════════════════════════════════════════"
	cd icu/node-demo && npm install --silent && npm test

test-icu-react:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing ICU - React (react-intl / intl-messageformat)"
	@echo "═══════════════════════════════════════════════════════════"
	cd icu/react-demo && npm install --silent && npm test

test-icu-svelte:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing ICU - Svelte (intl-messageformat)"
	@echo "═══════════════════════════════════════════════════════════"
	cd icu/svelte-demo && npm install --silent && npm test

test-icu-go:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing ICU - Go (messageformat)"
	@echo "═══════════════════════════════════════════════════════════"
	cd icu/go-demo && go test -v

test-icu-java:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing ICU - Java (ICU4J)"
	@echo "═══════════════════════════════════════════════════════════"
	cd icu/java-demo && mvn -q compile exec:java@run-tests

test-icu-kotlin:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing ICU - Kotlin (ICU4J)"
	@echo "═══════════════════════════════════════════════════════════"
	cd icu/kotlin-demo && ./gradlew -q runTests

test-icu-rust:
	@echo ""
	@echo "═══════════════════════════════════════════════════════════"
	@echo "Testing ICU - Rust (icu4x)"
	@echo "═══════════════════════════════════════════════════════════"
	cd icu/rust-demo && cargo run --bin test --quiet

# ─────────────────────────────────────────────────────────────────────
# Demos (interactive)
# ─────────────────────────────────────────────────────────────────────

.PHONY: demo-i18next-node demo-i18next-svelte demo-icu-node demo-icu-svelte demo-icu-go demo-icu-java demo-icu-kotlin demo-icu-rust demo-icu-react

demo-i18next-node:
	cd i18next/node-demo && npm install --silent && node index.js

demo-i18next-svelte:
	cd i18next/svelte-demo && npm install --silent && npm run dev

demo-icu-node:
	cd icu/node-demo && npm install --silent && node index.js

demo-icu-react:
	cd icu/react-demo && npm install --silent && npm run dev

demo-icu-svelte:
	cd icu/svelte-demo && npm install --silent && npm run dev

demo-icu-go:
	cd icu/go-demo && go run main.go

demo-icu-java:
	cd icu/java-demo && mvn -q compile exec:java -Dexec.mainClass="com.example.IcuDemo"

demo-icu-kotlin:
	cd icu/kotlin-demo && ./gradlew -q run

demo-icu-rust:
	cd icu/rust-demo && cargo run --bin demo

# ─────────────────────────────────────────────────────────────────────
# Cleanup
# ─────────────────────────────────────────────────────────────────────

clean:
	@echo "Cleaning build artifacts..."
	rm -rf i18next/node-demo/node_modules
	rm -rf i18next/react-demo/node_modules i18next/react-demo/dist
	rm -rf i18next/svelte-demo/node_modules i18next/svelte-demo/dist
	rm -rf icu/node-demo/node_modules
	rm -rf icu/react-demo/node_modules icu/react-demo/dist
	rm -rf icu/svelte-demo/node_modules icu/svelte-demo/dist
	rm -rf icu/go-demo/go.sum
	rm -rf icu/java-demo/target
	rm -rf icu/kotlin-demo/build icu/kotlin-demo/.gradle
	rm -rf icu/rust-demo/target
	@echo "Done!"

# ─────────────────────────────────────────────────────────────────────
# Help
# ─────────────────────────────────────────────────────────────────────

help:
	@echo "i18n Demo - Available targets:"
	@echo ""
	@echo "  test              Run all tests (default)"
	@echo "  test-i18next      Run i18next tests only"
	@echo "  test-icu          Run ICU tests only"
	@echo ""
	@echo "  test-i18next-node   Test i18next Node.js demo"
	@echo "  test-i18next-svelte Test i18next Svelte demo"
	@echo "  test-icu-node       Test ICU Node.js demo"
	@echo "  test-icu-svelte     Test ICU Svelte demo"
	@echo "  test-icu-react      Test ICU React demo"
	@echo "  test-icu-go         Test ICU Go demo"
	@echo "  test-icu-java       Test ICU Java demo"
	@echo "  test-icu-kotlin     Test ICU Kotlin demo"
	@echo "  test-icu-rust       Test ICU Rust demo"
	@echo ""
	@echo "  demo-*              Run interactive demos (same suffixes)"
	@echo "  clean               Remove build artifacts"
	@echo "  help                Show this help"
