plugins {
    id("com.android.application")
}

// Elke bouw op GitHub krijgt een eigen, oplopend versienummer.
val buildNr = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()

android {
    namespace = "nl.hooiberg.stal"
    compileSdk = 34

    defaultConfig {
        applicationId = "nl.hooiberg.stal"
        minSdk = 26
        targetSdk = 34
        versionCode = buildNr
        versionName = "1.$buildNr"
    }

    // Vaste sleutel, zodat een nieuwe versie over de oude heen geïnstalleerd kan worden.
    signingConfigs {
        create("hooiberg") {
            storeFile = file("hooiberg.keystore")
            storePassword = "hooiberg123"
            keyAlias = "hooiberg"
            keyPassword = "hooiberg123"
        }
    }

    buildTypes {
        getByName("debug") {
            signingConfig = signingConfigs.getByName("hooiberg")
        }
        getByName("release") {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("hooiberg")
        }
    }
    buildFeatures {
        buildConfig = true
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("androidx.webkit:webkit:1.11.0")
    implementation("androidx.core:core:1.13.1")
}
