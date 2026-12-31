const pendingHttp = new Map();
const pendingImage = new Map();

function rid(prefix) {
  return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

const g = typeof globalThis !== "undefined" ? globalThis : {};
if (typeof g.window === "undefined") g.window = g;

window.__nativeHttpResult = function (id, ok, status, body) {
  const p = pendingHttp.get(id);
  if (!p) return;
  pendingHttp.delete(id);
  if (ok) p.resolve({ status: Number(status) || 0, body: body == null ? "" : String(body) });
  else p.reject(new Error(body || "网络请求失败"));
};

window.__nativeImageResult = function (id, ok, jsonOrError) {
  const p = pendingImage.get(id);
  if (!p) return;
  pendingImage.delete(id);
  if (!ok) {
    p.reject(new Error(jsonOrError || "选择图片失败"));
    return;
  }
  try {
    p.resolve(JSON.parse(jsonOrError));
  } catch (e) {
    p.reject(e);
  }
};

export function hasNativeBridge() {
  return !!(window.AndroidBridge && typeof window.AndroidBridge.httpRequest === "function");
}

export async function httpRequest({ method = "GET", url, headers = {}, body = null, timeoutMs = 60000 } = {}) {
  if (!url) throw new Error("缺少请求地址");
  if (hasNativeBridge()) {
    const id = rid("http");
    return new Promise((resolve, reject) => {
      pendingHttp.set(id, { resolve, reject });
      try {
        window.AndroidBridge.httpRequest(
          id,
          method,
          url,
          JSON.stringify(headers || {}),
          body == null ? "" : String(body),
          Number(timeoutMs) || 60000
        );
      } catch (e) {
        pendingHttp.delete(id);
        reject(e);
      }
    });
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), Number(timeoutMs) || 60000);
  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body == null || method === "GET" || method === "HEAD" ? undefined : body,
      signal: ctrl.signal,
    });
    const text = await res.text();
    return { status: res.status, body: text };
  } finally {
    clearTimeout(timer);
  }
}

export async function pickNoteImage({ fromCamera = false } = {}) {
  if (window.AndroidBridge && typeof window.AndroidBridge.pickNoteImage === "function") {
    const id = rid("img");
    return new Promise((resolve, reject) => {
      pendingImage.set(id, { resolve, reject });
      try {
        window.AndroidBridge.pickNoteImage(id, !!fromCamera);
      } catch (e) {
        pendingImage.delete(id);
        reject(e);
      }
    });
  }
  // Browser fallback: file input
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    if (fromCamera) input.capture = "environment";
    input.onchange = async () => {
      const file = input.files && input.files[0];
      if (!file) {
        reject(new Error("未选择图片"));
        return;
      }
      if (file.size > 4 * 1024 * 1024) {
        reject(new Error("图片请小于 4MB"));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          id: rid("local"),
          name: file.name || "photo.jpg",
          mime: file.type || "image/jpeg",
          path: String(reader.result),
        });
      };
      reader.onerror = () => reject(new Error("读取图片失败"));
      reader.readAsDataURL(file);
    };
    input.click();
  });
}

export async function deleteNoteImage(path) {
  if (!path || String(path).startsWith("data:")) return true;
  if (window.AndroidBridge && typeof window.AndroidBridge.deleteNoteImage === "function") {
    try {
      return window.AndroidBridge.deleteNoteImage(String(path)) === true ||
        window.AndroidBridge.deleteNoteImage(String(path)) === "true";
    } catch {
      return false;
    }
  }
  return true;
}

export async function readNoteImageDataUrl(path) {
  if (!path) return null;
  if (String(path).startsWith("data:")) return String(path);
  if (window.AndroidBridge && typeof window.AndroidBridge.readNoteImageDataUrl === "function") {
    const raw = window.AndroidBridge.readNoteImageDataUrl(String(path));
    return raw || null;
  }
  return null;
}

export function noteImageSrc(img) {
  if (!img) return "";
  const path = typeof img === "string" ? img : img.path;
  if (!path) return "";
  if (String(path).startsWith("data:")) return String(path);
  if (String(path).startsWith("http")) return String(path);
  return "https://appassets.androidplatform.net/note-images/" + String(path).replace(/^\/+/, "");
}
