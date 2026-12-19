plugins {
    id("com.android.application")
}

android {
    namespace = "nl.hooiberg.stal"
    compileSdk = 34

    defaultConfig {
        applicationId = "nl.hooiberg.stal"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            // Voor de Play Store: maak een eigen sleutel aan via Build > Generate Signed App Bundle / APK.
            signingConfig = signingConfigs.getByName("debug")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("androidx.webkit:webkit:1.11.0")
}
