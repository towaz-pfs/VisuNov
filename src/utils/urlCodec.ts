/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Encodes a UTF-8 string (including Japanese URLs) into URL-safe Base64
 * without trailing '=' padding ('+' -> '-', '/' -> '_').
 */
export function encodeUrlToBase64Url(input: string): string {
  const trimmed = (input || '').trim();
  if (!trimmed) return '';
  const bytes = new TextEncoder().encode(trimmed);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

/**
 * Decodes a URL-safe Base64 string back into a UTF-8 string.
 * Returns null if the input is empty or invalid Base64.
 */
export function decodeBase64UrlToUrl(encoded: string): string | null {
  const trimmed = (encoded || '').trim();
  if (!trimmed) return null;
  try {
    let base64 = trimmed.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (base64.length % 4)) % 4;
    if (padLen > 0) {
      base64 += '='.repeat(padLen);
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

/**
 * Extracts the note.com article ID (e.g. "n12456177606d") from a note.com URL.
 */
export function extractNoteArticleId(url: string): string | null {
  const trimmed = (url || '').trim();
  if (!trimmed) return null;
  const match =
    trimmed.match(/^https?:\/\/note\.com\/(?:[^/?#]+\/)?n\/([a-zA-Z0-9]+)/i) ||
    trimmed.match(/^https?:\/\/note\.com\/api\/v3\/notes\/([a-zA-Z0-9]+)/i);
  return match ? match[1] : null;
}

/**
 * Normalizes a pasted input string by extracting the first http(s) URL if extra text is present.
 */
export function normalizeInputUrl(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\/\S+$/i.test(trimmed)) return trimmed;
  const match = trimmed.match(/https?:\/\/[^\s"'<>]+/i);
  return match ? match[0] : trimmed;
}
