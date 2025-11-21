import { customAlphabet } from 'nanoid';
const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const gen = customAlphabet(alphabet, 7);

export function makeCode() {
  return gen();
}

export function isValidCode(code) {
  return /^[A-Za-z0-9]{6,8}$/.test(code);
}

export function isValidUrl(u) {
  try {
    const url = new URL(u);
    return (url.protocol === 'http:' || url.protocol === 'https:');
  } catch {
    return false;
  }
}
