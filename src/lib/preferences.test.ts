import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  createPreferences,
  PREFERENCES_SCHEMA_VERSION,
  PREFERENCES_STORAGE_KEY,
  readPreferences,
  writePreferences,
} from './preferences'

describe('local preferences', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('identifies a first visit when no saved visit record exists', () => {
    expect(readPreferences()).toBeNull()
  })

  it('stores and restores interest selections in a versioned local record', () => {
    const preferences = createPreferences(['TypeScript', 'React'], ['AI & machine learning'])

    expect(writePreferences(preferences)).toBe(true)
    expect(JSON.parse(window.localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? '{}'))
      .toMatchObject({ schemaVersion: PREFERENCES_SCHEMA_VERSION, hasVisited: true })
    expect(readPreferences()).toEqual(preferences)
  })

  it('treats malformed or unsupported stored data as a first visit', () => {
    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, '{broken')
    expect(readPreferences()).toBeNull()

    window.localStorage.setItem(
      PREFERENCES_STORAGE_KEY,
      JSON.stringify({ schemaVersion: 99, hasVisited: true }),
    )
    expect(readPreferences()).toBeNull()
  })

  it('handles unavailable storage without throwing', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable')
    })

    expect(writePreferences(createPreferences([], []))).toBe(false)
  })
})
