plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "io.github.gerbawn.pregnancyweeknotes"
    compileSdk = 34

    defaultConfig {
        applicationId = "io.github.gerbawn.pregnancyweeknotes"
        minSdk = 26
        targetSdk = 34
        versionCode = 11
        versionName = "1.8.3"
    }

    val fixedKeystore = System.getenv("PREGNANCY_KEYSTORE")
    val fixedStorePassword = System.getenv("PREGNANCY_KEYSTORE_PASSWORD")
    val fixedKeyAlias = System.getenv("PREGNANCY_KEY_ALIAS") ?: "pregnancy"
    val fixedKeyPassword = System.getenv("PREGNANCY_KEY_PASSWORD") ?: fixedStorePassword

    signingConfigs {
        create("fixed") {
            if (!fixedKeystore.isNullOrBlank()) {
                storeFile = file(fixedKeystore)
                storePassword = fixedStorePassword
                keyAlias = fixedKeyAlias
                keyPassword = fixedKeyPassword
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = signingConfigs.getByName("fixed")
        }
        debug {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("fixed")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        viewBinding = false
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("androidx.webkit:webkit:1.11.0")
}
