/** App update UI state. Native AndroidBridge does the GitHub check, download, verification and installer. */

export function updateSupported() {
  return (
    typeof window !== "undefined" &&
    !!window.AndroidBridge &&
    typeof window.AndroidBridge.checkForUpdate === "function" &&
    typeof window.AndroidBridge.getUpdateState === "function"
  );
}

export function readUpdateState() {
  if (!updateSupported()) return null;
  try {
    const raw = window.AndroidBridge.getUpdateState();
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

export function startUpdateCheck() {
  if (!updateSupported()) return;
  try {
    window.AndroidBridge.checkForUpdate();
  } catch (_) {}
}

export function startUpdateDownload() {
  if (!updateSupported() || typeof window.AndroidBridge.downloadAndInstallUpdate !== "function") return;
  try {
    window.AndroidBridge.downloadAndInstallUpdate();
  } catch (_) {}
}

/** Statuses in which a newer release is known and the user can act on it. */
export function updateActionable(s) {
  if (!s) return false;
  return ["available", "downloading", "verifying", "needInstallPermission", "installerOpened"].includes(s.status) ||
    (s.status === "error" && !!s.latestVersion);
}
