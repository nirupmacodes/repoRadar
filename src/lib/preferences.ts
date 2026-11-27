export const PREFERENCES_STORAGE_KEY = 'reporadar.preferences.v1'
export const PREFERENCES_SCHEMA_VERSION = 1

export const TECHNOLOGY_INTERESTS = [
  'TypeScript',
  'JavaScript',
  'React',
  'Python',
  'Rust',
  'Go',
  'Node.js',
  'WebRTC',
] as const

export const DOMAIN_INTERESTS = [
  'AI & machine learning',
  'Developer tools',
  'Web & apps',
  'Climate tech',
  'Accessibility',
  'Cybersecurity',
  'Data visualization',
  'Open source education',
] as const

export type TechnologyInterest = (typeof TECHNOLOGY_INTERESTS)[number]
export type DomainInterest = (typeof DOMAIN_INTERESTS)[number]

export type UserPreferences = {
  schemaVersion: typeof PREFERENCES_SCHEMA_VERSION
  hasVisited: true
  technologyInterests: TechnologyInterest[]
  domainInterests: DomainInterest[]
}

type UnknownRecord = Record<string, unknown>

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function selectAllowed<T extends string>(value: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(value)) return []

  const allowedValues = new Set<string>(allowed)
  return [...new Set(value.filter((item): item is T =>
    typeof item === 'string' && allowedValues.has(item),
  ))]
}

function normalizePreferences(value: unknown): UserPreferences | null {
  if (
    !isRecord(value) ||
    value.schemaVersion !== PREFERENCES_SCHEMA_VERSION ||
    value.hasVisited !== true
  ) {
    return null
  }

  return {
    schemaVersion: PREFERENCES_SCHEMA_VERSION,
    hasVisited: true,
    technologyInterests: selectAllowed(value.technologyInterests, TECHNOLOGY_INTERESTS),
    domainInterests: selectAllowed(value.domainInterests, DOMAIN_INTERESTS),
  }
}

export function createPreferences(
  technologyInterests: readonly string[],
  domainInterests: readonly string[],
): UserPreferences {
  return {
    schemaVersion: PREFERENCES_SCHEMA_VERSION,
    hasVisited: true,
    technologyInterests: selectAllowed(technologyInterests, TECHNOLOGY_INTERESTS),
    domainInterests: selectAllowed(domainInterests, DOMAIN_INTERESTS),
  }
}

export function readPreferences(): UserPreferences | null {
  try {
    const storedValue = window.localStorage.getItem(PREFERENCES_STORAGE_KEY)
    if (!storedValue) return null

    return normalizePreferences(JSON.parse(storedValue) as unknown)
  } catch {
    return null
  }
}

export function writePreferences(preferences: UserPreferences): boolean {
  try {
    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify(normalizePreferences(preferences)),
    )
    return true
  } catch {
    return false
  }
}
