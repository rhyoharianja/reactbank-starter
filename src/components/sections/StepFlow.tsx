import type { Spacing, Tone } from '../../blocks/types'
import { Section, SectionHeading } from '../../components/ui/Section'
import { onboardingSteps } from '../../lib/content'
import { cn } from '../../lib/utils'

/**
 * SEAMLESS ONBOARDING: langkah bernomor dengan garis putus-putus vertikal
 * penghubung — struktur `step-item` + `vertical-line` dari template sumber.
 */

export type StepItem = {
  detail?: string
  number?: string
  title?: string
}

export type StepFlowProps = {
  description?: string
  items?: StepItem[]
  label?: string
  spacing?: Spacing
  title?: string
  tone?: Tone
}

export function StepFlow({
  description = 'Empat langkah, semuanya digital, tanpa kunjungan cabang.',
  items = onboardingSteps,
  label = 'Onboarding tanpa hambatan',
  spacing = 'lg',
  title = 'Perjalanan Anda ke perbankan modern, dalam hitungan menit',
  tone = 'light',
}: StepFlowProps = {}) {
  const steps = items ?? []

  return (
    <Section tone={tone} spacing={spacing}>
      <div className="container grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading tone={tone} label={label} title={title} description={description} />
        </div>

        <ol className="flex flex-col">
          {steps.map((step, index) => {
            const last = index === steps.length - 1
            return (
              <li key={step.number ?? index} className="flex gap-5">
                <div className="flex flex-col items-center pb-3 md:pb-5">
                  <span className="bg-primary text-title_black flex size-12 shrink-0 items-center justify-center rounded-full text-base leading-none font-bold">
                    {/* Nomor diisi otomatis bila editor mengosongkannya —
                        lingkaran kosong terbaca sebagai konten yang hilang. */}
                    {step.number ?? String(index + 1).padStart(2, '0')}
                  </span>
                  {!last ? (
                    <span
                      className={cn(
                        'my-2 h-12 border-l-2 border-dotted md:h-16',
                        tone === 'dark' ? 'border-white/30' : 'border-[#b2b2b2]',
                      )}
                      aria-hidden
                    />
                  ) : null}
                </div>
                <div>
                  <h3
                    className={cn(
                      'py-3 text-xl leading-none font-semibold md:text-2xl',
                      tone === 'dark' ? 'text-white' : 'text-title_black',
                    )}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={cn(
                      'text-base leading-relaxed',
                      tone === 'dark' ? 'text-paragraph_white' : 'text-paragraph_black',
                    )}
                  >
                    {step.detail}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
