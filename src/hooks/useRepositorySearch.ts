import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { searchRepositories, type RepositorySearchOptions } from '../lib/github'

const SEARCH_DEBOUNCE_MS = 350

export function useRepositorySearch(
  searchText: string,
  submittedText: string,
  options: RepositorySearchOptions = {},
) {
  const normalizedText = searchText.trim()
  const normalizedSubmittedText = submittedText.trim()
  const [debouncedText, setDebouncedText] = useState(normalizedText)

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedText(normalizedText),
      SEARCH_DEBOUNCE_MS,
    )

    return () => window.clearTimeout(timeoutId)
  }, [normalizedText])

  const activeText =
    normalizedSubmittedText === normalizedText ? normalizedSubmittedText : debouncedText

  const search = useQuery({
    queryKey: ['github', 'repository-search', activeText, options],
    queryFn: ({ signal }) => searchRepositories(activeText, signal, options),
    enabled: activeText.length >= 2,
  })

  return {
    debouncedText,
    isDebouncing: normalizedText.length >= 2 && normalizedText !== activeText,
    search,
  }
}
