import { useState, type FormEvent } from 'react'
import {
  DOMAIN_INTERESTS,
  TECHNOLOGY_INTERESTS,
  type DomainInterest,
  type TechnologyInterest,
  type UserPreferences,
} from '../lib/preferences'

type InterestSetupPageProps = {
  initialPreferences: UserPreferences | null
  isFirstVisit: boolean
  storageNotice: string | null
  onSave: (
    technologyInterests: TechnologyInterest[],
    domainInterests: DomainInterest[],
  ) => void
  onSkip: () => void
  onCancel: () => void
}

type InterestOptionProps<T extends string> = {
  group: string
  value: T
  checked: boolean
  onChange: (value: T, checked: boolean) => void
}

function InterestOption<T extends string>({
  group,
  value,
  checked,
  onChange,
}: InterestOptionProps<T>) {
  const inputId = `${group}-${value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <label className={`interest-option${checked ? ' is-selected' : ''}`} htmlFor={inputId}>
      <input
        id={inputId}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(value, event.currentTarget.checked)}
      />
      <span className="interest-option__check" aria-hidden="true">✓</span>
      <span>{value}</span>
    </label>
  )
}

function toggleOption<T extends string>(values: T[], value: T, checked: boolean): T[] {
  if (checked) return values.includes(value) ? values : [...values, value]
  return values.filter((item) => item !== value)
}

export function InterestSetupPage({
  initialPreferences,
  isFirstVisit,
  storageNotice,
  onSave,
  onSkip,
  onCancel,
}: InterestSetupPageProps) {
  const [technologyInterests, setTechnologyInterests] = useState<TechnologyInterest[]>(
    initialPreferences?.technologyInterests ?? [],
  )
  const [domainInterests, setDomainInterests] = useState<DomainInterest[]>(
    initialPreferences?.domainInterests ?? [],
  )

  function submitInterests(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSave(technologyInterests, domainInterests)
  }

  return (
    <main className="interest-setup" id="main-content">
      <header className="interest-setup__header page-width">
        <div className="brand" aria-label="RepoRadar">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="15.5" />
              <circle cx="20" cy="20" r="9.5" />
              <circle cx="20" cy="20" r="3.5" />
              <path d="M20 20 31.5 8.5" />
              <circle className="brand__spark" cx="31.5" cy="8.5" r="2" />
            </svg>
          </span>
          <span className="brand__wordmark">Repo<span>Radar</span></span>
        </div>
        {!isFirstVisit && (
          <button className="interest-setup__back" type="button" onClick={onCancel}>
            Back to discovery
          </button>
        )}
      </header>

      <div className="interest-setup__layout page-width">
        <section className="interest-setup__intro">
          <p className="eyebrow"><span className="eyebrow__spark">✳</span> {isFirstVisit ? 'A quick starting point' : 'Your discovery preferences'}</p>
          <h1>{isFirstVisit ? 'What do you like to explore?' : 'Tune your radar.'}</h1>
          <p>
            Choose technologies and fields that catch your interest. These choices stay in this browser and are optional—skip them to go straight to discovery.
          </p>
          <div className="interest-setup__privacy">
            <span aria-hidden="true">⌂</span>
            <div>
              <strong>Just for this browser</strong>
              <span>No account, email, or profile is created.</span>
            </div>
          </div>
        </section>

        <form className="interest-form" onSubmit={submitInterests}>
          <fieldset>
            <legend>
              <span className="interest-form__step">01</span>
              Technologies you’re curious about
            </legend>
            <p className="interest-form__hint">Choose any that sound interesting.</p>
            <div className="interest-options">
              {TECHNOLOGY_INTERESTS.map((interest) => (
                <InterestOption
                  key={interest}
                  group="technology"
                  value={interest}
                  checked={technologyInterests.includes(interest)}
                  onChange={(value, checked) =>
                    setTechnologyInterests((current) => toggleOption(current, value, checked))
                  }
                />
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              <span className="interest-form__step interest-form__step--gold">02</span>
              Areas you’d like to explore
            </legend>
            <p className="interest-form__hint">Your interests can span more than one domain.</p>
            <div className="interest-options">
              {DOMAIN_INTERESTS.map((interest) => (
                <InterestOption
                  key={interest}
                  group="domain"
                  value={interest}
                  checked={domainInterests.includes(interest)}
                  onChange={(value, checked) =>
                    setDomainInterests((current) => toggleOption(current, value, checked))
                  }
                />
              ))}
            </div>
          </fieldset>

          {storageNotice && <p className="interest-form__notice" role="status">{storageNotice}</p>}

          <div className="interest-form__actions">
            <button className="interest-form__submit" type="submit">
              {isFirstVisit ? 'Save interests & explore' : 'Save preferences'}
              <span aria-hidden="true">→</span>
            </button>
            {isFirstVisit ? (
              <button className="interest-form__skip" type="button" onClick={onSkip}>
                Skip and explore freely
              </button>
            ) : (
              <button className="interest-form__skip" type="button" onClick={onCancel}>
                Cancel
              </button>
            )}
          </div>
          <p className="interest-form__footnote">
            {isFirstVisit
              ? 'You can change these interests later. You can also clear them from your browser at any time.'
              : 'Your choices are saved only in this browser and never limit what you can explore.'}
          </p>
        </form>
      </div>
    </main>
  )
}
