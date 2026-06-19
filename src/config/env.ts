/** Читает строковую переменную окружения Vite */
export function envString(key: keyof ImportMetaEnv, fallback = ''): string {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.length > 0 ? value : fallback
}

/** Парсит JSON из переменной окружения */
export function envJson<T>(key: keyof ImportMetaEnv, fallback: T): T {
  const raw = import.meta.env[key]
  if (typeof raw !== 'string' || raw.length === 0) return fallback

  try {
    return JSON.parse(raw) as T
  } catch {
    console.warn(`[config] Невалидный JSON в ${key}, используются значения по умолчанию`)
    return fallback
  }
}
