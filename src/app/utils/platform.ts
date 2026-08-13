export function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

export const safeLocalStorage = {
  getItem(key: string): string | null {
    if (isBrowser()) {
      return localStorage.getItem(key);
    }
    return null;
  },
  setItem(key: string, value: string): void {
    if (isBrowser()) {
      localStorage.setItem(key, value);
    }
  },
  removeItem(key: string): void {
    if (isBrowser()) {
      localStorage.removeItem(key);
    }
  }
};
