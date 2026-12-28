import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown, LoaderCircle, RotateCcw } from 'lucide-react'
import { contact } from '../../data/content'
import { cn } from '../../utils/cn'
import { formatPhone } from '../../utils/format'

type FieldName = 'name' | 'company' | 'email' | 'phone' | 'interest' | 'message'
type Values = Record<FieldName, string>
type Errors = Partial<Record<FieldName, string>>
type Status = 'idle' | 'sending' | 'success'

const EMPTY_VALUES: Values = {
  name: '',
  company: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
}

const FIELD_ORDER: FieldName[] = ['name', 'email', 'phone', 'interest', 'message']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: Values): Errors {
  const errors: Errors = {}
  const name = values.name.trim()
  if (!name) errors.name = 'Informe seu nome.'
  else if (name.length < 2) errors.name = 'Informe pelo menos 2 caracteres.'

  const email = values.email.trim()
  if (!email) errors.email = 'Informe seu e-mail.'
  else if (!EMAIL_PATTERN.test(email))
    errors.email = 'Informe um e-mail válido, como nome@empresa.com.'

  const digits = values.phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'Informe seu telefone com DDD.'
  else if (digits.length < 10) errors.phone = 'Informe o telefone com DDD (10 ou 11 dígitos).'

  if (!values.interest) errors.interest = 'Selecione um assunto.'

  const message = values.message.trim()
  if (!message) errors.message = 'Escreva uma mensagem curta.'
  else if (message.length < 10) errors.message = 'Conte um pouco mais (mínimo de 10 caracteres).'

  return errors
}

/**
 * Formulário "Solicite um contato": validação em tempo real (após blur ou
 * tentativa de envio), aria-invalid/aria-describedby, máscara de telefone,
 * estado "Enviando..." por ~800ms e painel de sucesso inline. Nenhum dado sai
 * do navegador. Campos não recebem AOS.
 */
export function ContactForm() {
  const formId = useId()
  const { form } = contact

  const [values, setValues] = useState<Values>(EMPTY_VALUES)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [submitted, setSubmitted] = useState<Values | null>(null)

  const formRef = useRef<HTMLFormElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const successHeadingRef = useRef<HTMLHeadingElement>(null)
  const timeoutRef = useRef<number | null>(null)

  const errors = validate(values)
  const isSending = status === 'sending'

  const fieldError = (field: FieldName): string | undefined => {
    if (!touched[field] && !submitAttempted) return undefined
    return errors[field]
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  useEffect(() => {
    if (status !== 'success') return
    const rafId = window.requestAnimationFrame(() => {
      successHeadingRef.current?.focus()
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [status])

  const handleChange =
    (field: FieldName) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const raw = event.target.value
      const next = field === 'phone' ? formatPhone(raw) : raw
      setValues((current) => ({ ...current, [field]: next }))
    }

  const handleBlur = (field: FieldName) => () => {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  const focusFirstInvalid = (currentErrors: Errors) => {
    const firstInvalid = FIELD_ORDER.find((field) => currentErrors[field])
    if (!firstInvalid) return
    const element = formRef.current?.elements.namedItem(firstInvalid)
    if (element instanceof HTMLElement) {
      element.focus()
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSending) return

    setSubmitAttempted(true)
    const currentErrors = validate(values)
    if (Object.keys(currentErrors).length > 0) {
      focusFirstInvalid(currentErrors)
      return
    }

    setSubmitted({ ...values })
    setStatus('sending')
    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null
      setStatus('success')
    }, 800)
  }

  const handleReset = () => {
    setValues(EMPTY_VALUES)
    setTouched({})
    setSubmitAttempted(false)
    setSubmitted(null)
    setStatus('idle')
    window.requestAnimationFrame(() => {
      nameInputRef.current?.focus()
    })
  }

  const fieldId = (field: FieldName) => `${formId}-${field}`
  const errorId = (field: FieldName) => `${formId}-${field}-error`

  const invalidProps = (field: FieldName) => {
    const message = fieldError(field)
    return {
      'aria-invalid': message ? (true as const) : undefined,
      'aria-describedby': message ? errorId(field) : undefined,
    }
  }

  const renderError = (field: FieldName) => {
    const message = fieldError(field)
    if (!message) return null
    return (
      <p id={errorId(field)} className="mt-2 text-[0.8rem] leading-snug text-danger">
        {message}
      </p>
    )
  }

  return (
    <div>
      {status === 'success' && submitted ? (
        <div role="status" aria-live="polite">
          <span
            aria-hidden="true"
            className="grid size-12 place-items-center rounded-full border border-brass/50 text-brass"
          >
            <Check className="size-5" strokeWidth={1.75} />
          </span>
          <h4
            ref={successHeadingRef}
            tabIndex={-1}
            className="mt-5 font-display text-[2rem] leading-[1.05] tracking-[-0.015em] text-ivory outline-none"
          >
            {form.successTitle}
          </h4>
          <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-[1.7] text-ivory/65">
            {form.successBody}
          </p>

          <dl className="mt-6 space-y-4 border-t border-brass/15 pt-5 text-[0.9rem]">
            {(
              [
                ['name', form.fields.name, submitted.name],
                ['company', form.fields.company, submitted.company.trim()],
                ['email', form.fields.email, submitted.email.trim()],
                ['phone', form.fields.phone, submitted.phone],
                ['interest', form.fields.interest, submitted.interest],
                ['message', form.fields.message, submitted.message.trim()],
              ] as const
            )
              .filter(([, , value]) => value !== '')
              .map(([key, label, value]) => (
                <div key={key} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-x-4">
                  <dt className="pt-0.5 font-mono text-[0.62rem] tracking-[0.16em] text-ivory/55 uppercase">
                    {label}
                  </dt>
                  <dd className="break-words whitespace-pre-line text-ivory/85">{value}</dd>
                </div>
              ))}
          </dl>

          <button type="button" onClick={handleReset} className="btn-solid mt-7">
            <RotateCcw className="size-4" aria-hidden="true" />
            {form.resetLabel}
          </button>
        </div>
      ) : (
        <form ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={isSending}>
          <h3 className="font-display text-[2rem] leading-[1.05] tracking-[-0.015em] text-ivory md:text-[2.25rem]">
            {form.title}
          </h3>
          <p className="mt-2 text-[0.88rem] text-ivory/60">{form.description}</p>

          <fieldset disabled={isSending} className="mt-7 min-w-0 space-y-5">
            <legend className="sr-only">{form.title}</legend>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={fieldId('name')}
                  className="mb-2 block text-[0.85rem] font-medium text-ivory/80"
                >
                  {form.fields.name}{' '}
                  <span aria-hidden="true" className="text-brass">
                    *
                  </span>
                </label>
                <input
                  ref={nameInputRef}
                  id={fieldId('name')}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  placeholder={form.placeholders.name}
                  className="field-input"
                  {...invalidProps('name')}
                />
                {renderError('name')}
              </div>

              <div>
                <label
                  htmlFor={fieldId('company')}
                  className="mb-2 block text-[0.85rem] font-medium text-ivory/80"
                >
                  {form.fields.company}{' '}
                  <span className="text-[0.75rem] font-normal text-ivory/55">
                    ({form.optional})
                  </span>
                </label>
                <input
                  id={fieldId('company')}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={handleChange('company')}
                  placeholder={form.placeholders.company}
                  className="field-input"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={fieldId('email')}
                  className="mb-2 block text-[0.85rem] font-medium text-ivory/80"
                >
                  {form.fields.email}{' '}
                  <span aria-hidden="true" className="text-brass">
                    *
                  </span>
                </label>
                <input
                  id={fieldId('email')}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  placeholder={form.placeholders.email}
                  className="field-input"
                  {...invalidProps('email')}
                />
                {renderError('email')}
              </div>

              <div>
                <label
                  htmlFor={fieldId('phone')}
                  className="mb-2 block text-[0.85rem] font-medium text-ivory/80"
                >
                  {form.fields.phone}{' '}
                  <span aria-hidden="true" className="text-brass">
                    *
                  </span>
                </label>
                <input
                  id={fieldId('phone')}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  placeholder={form.placeholders.phone}
                  maxLength={15}
                  className="field-input"
                  {...invalidProps('phone')}
                />
                {renderError('phone')}
              </div>
            </div>

            <div>
              <label
                htmlFor={fieldId('interest')}
                className="mb-2 block text-[0.85rem] font-medium text-ivory/80"
              >
                {form.fields.interest}{' '}
                <span aria-hidden="true" className="text-brass">
                  *
                </span>
              </label>
              <div className="relative">
                <select
                  id={fieldId('interest')}
                  name="interest"
                  required
                  value={values.interest}
                  onChange={handleChange('interest')}
                  onBlur={handleBlur('interest')}
                  className={cn('field-input', !values.interest && 'is-placeholder')}
                  {...invalidProps('interest')}
                >
                  <option value="" disabled>
                    {form.interestPlaceholder}
                  </option>
                  {form.interestOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-brass"
                />
              </div>
              {renderError('interest')}
            </div>

            <div>
              <label
                htmlFor={fieldId('message')}
                className="mb-2 block text-[0.85rem] font-medium text-ivory/80"
              >
                {form.fields.message}{' '}
                <span aria-hidden="true" className="text-brass">
                  *
                </span>
              </label>
              <textarea
                id={fieldId('message')}
                name="message"
                rows={4}
                required
                value={values.message}
                onChange={handleChange('message')}
                onBlur={handleBlur('message')}
                placeholder={form.placeholders.message}
                className="field-input min-h-[7.5rem] resize-y"
                {...invalidProps('message')}
              />
              {renderError('message')}
            </div>

            <div className="pt-1">
              <button type="submit" className="btn-solid group w-full sm:w-auto">
                {isSending ? (
                  <>
                    <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                    {form.sending}
                  </>
                ) : (
                  <>
                    {form.submit}
                    <span className="arrow-chip" aria-hidden="true">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </>
                )}
              </button>
              {isSending ? (
                <span role="status" className="sr-only">
                  {form.sending}
                </span>
              ) : null}
            </div>
          </fieldset>
        </form>
      )}

      <p className="mt-7 border-t border-brass/15 pt-5 text-[0.78rem] leading-relaxed text-ivory/60">
        {form.microcopy}
      </p>
    </div>
  )
}
