plugins {
    kotlin("jvm") version "1.9.22"
    application
}

group = "com.example"
version = "1.0-SNAPSHOT"

repositories {
    mavenCentral()
}

dependencies {
    implementation("com.ibm.icu:icu4j:74.2")
    implementation("com.google.code.gson:gson:2.10.1")
}

application {
    mainClass.set("com.example.IcuDemoKt")
}

tasks.register<JavaExec>("runTests") {
    group = "verification"
    description = "Run ICU MessageFormat tests"
    mainClass.set("com.example.IcuTestKt")
    classpath = sourceSets["main"].runtimeClasspath
}
