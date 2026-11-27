import { useState } from 'react'
import { FiCopy, FiExternalLink, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { contactContent, email, careerEzi, linkedIn, project } from '../data/profile.js'

const initialFields = { name: '', email: '', message: '' }
const contactLinks = [
  { label: contactContent.github, href: project.source, icon: FaGithub },
  { label: contactContent.linkedIn, href: linkedIn, icon: FaLinkedin },
  { label: contactContent.careerEzi, href: careerEzi, icon: FiExternalLink },
]

function isPlaceholder(value) {
  return typeof value !== 'string' || /^\[.*\]$/.test(value.trim())
}

function validate(fields) {
  const errors = {}
  if (!fields.name.trim()) errors.name = contactContent.nameRequired
  if (!fields.email.trim()) errors.email = contactContent.emailRequired
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = contactContent.emailInvalid
  if (!fields.message.trim()) errors.message = contactContent.messageRequired
  return errors
}

export default function Contact() {
  const [fields, setFields] = useState(initialFields)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [emailCopied, setEmailCopied] = useState(false)
  const emailIsPlaceholder = isPlaceholder(email)

  function handleChange(event) {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    if (status) setStatus(null)
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setEmailCopied(true)
    } catch {
      setEmailCopied(false)
      setStatus({ type: 'error', message: contactContent.copyFailed })
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const formElement = event.currentTarget
    const formData = new FormData(formElement)

    if (String(formData.get('_gotcha') || '').trim()) {
      formElement.reset()
      setFields(initialFields)
      return
    }

    const validationErrors = validate(fields)
    setErrors(validationErrors)
    setEmailCopied(false)
    if (Object.keys(validationErrors).length) {
      setStatus(null)
      return
    }

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()
    if (!endpoint) {
      setStatus({ type: 'error', message: contactContent.notConfigured })
      return
    }

    setStatus({ type: 'loading', message: contactContent.sending })
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Form submission failed')
      formElement.reset()
      setFields(initialFields)
      setErrors({})
      setStatus({ type: 'success', message: contactContent.success })
    } catch {
      setStatus({ type: 'error', message: contactContent.failure })
    }
  }

  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="content-container">
        <div className="section-intro contact-intro">
          <p className="section-eyebrow">{contactContent.eyebrow}</p>
          <h2 className="section-title" id="contact-title">{contactContent.title}</h2>
          <p className="section-description">{contactContent.description}</p>
        </div>

        <div className="contact-layout">
          <aside className="contact-card" aria-label={contactContent.linksLabel}>
            <div className="contact-email-block">
              <span className="contact-icon"><FiMail aria-hidden="true" /></span>
              <div className="contact-email-content">
                <p className="contact-method-label">{contactContent.emailLabel}</p>
                <p className="contact-email-value">{email}</p>
              </div>
              {!emailIsPlaceholder && (
                <button className="copy-email-button" type="button" onClick={handleCopyEmail} aria-label={contactContent.copyEmail}>
                  <FiCopy aria-hidden="true" />
                  <span>{emailCopied ? contactContent.copiedEmail : contactContent.copyEmail}</span>
                </button>
              )}
            </div>

            <ul className="contact-links">
              {contactLinks.filter(({ href }) => !isPlaceholder(href)).map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                    <FiExternalLink className="contact-link-arrow" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h3>{contactContent.formTitle}</h3>

            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="contact-company">{contactContent.honeypotLabel}</label>
              <input id="contact-company" type="text" name="_gotcha" tabIndex="-1" autoComplete="off" />
            </div>

            <div className="form-field">
              <label htmlFor="contact-name">{contactContent.nameLabel}</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={contactContent.namePlaceholder}
                value={fields.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                required
              />
              {errors.name && <p className="field-error" id="contact-name-error">{errors.name}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">{contactContent.emailFieldLabel}</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={contactContent.emailPlaceholder}
                value={fields.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                required
              />
              {errors.email && <p className="field-error" id="contact-email-error">{errors.email}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">{contactContent.messageLabel}</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder={contactContent.messagePlaceholder}
                value={fields.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
              />
              {errors.message && <p className="field-error" id="contact-message-error">{errors.message}</p>}
            </div>

            <button className="button button-primary contact-submit" type="submit" disabled={status?.type === 'loading'}>
              {status?.type === 'loading' ? contactContent.sending : contactContent.submit}
            </button>
            {status && (
              <p className={`form-status is-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
