package io.github.gerbawn.pregnancyweeknotes

/** Semantic version parsing and comparison. No Android dependencies, so it can be unit-tested on the JVM. */
object UpdateVersions {
    private val PATTERN = Regex("^\\s*[vV]?(\\d+)(?:\\.(\\d+))?(?:\\.(\\d+))?(?:[-+][0-9A-Za-z.-]+)?\\s*$")

    /** Parses "v1.2.0", "1.2", "1.2.0" into [major, minor, patch]. Returns null when the text is not a version. */
    fun parse(raw: String?): IntArray? {
        if (raw == null) return null
        val m = PATTERN.matchEntire(raw) ?: return null
        return try {
            intArrayOf(
                m.groupValues[1].toInt(),
                m.groupValues[2].ifEmpty { "0" }.toInt(),
                m.groupValues[3].ifEmpty { "0" }.toInt(),
            )
        } catch (_: NumberFormatException) {
            null
        }
    }

    /** Negative if a < b, zero if equal, positive if a > b. Compares numbers, not strings. */
    fun compare(a: IntArray, b: IntArray): Int {
        for (i in 0 until 3) {
            if (a[i] != b[i]) return if (a[i] < b[i]) -1 else 1
        }
        return 0
    }

    /** True only when the release tag is a valid version strictly newer than the installed versionName. */
    fun isNewer(latestTag: String?, currentVersionName: String?): Boolean {
        val latest = parse(latestTag) ?: return false
        val current = parse(currentVersionName) ?: return false
        return compare(latest, current) > 0
    }

    /** "v1.2.0" -> "1.2.0" for display. */
    fun display(raw: String?): String = (raw ?: "").trim().removePrefix("v").removePrefix("V")
}
