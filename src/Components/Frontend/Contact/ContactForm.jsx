import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner, faCheckCircle, faExclamationCircle, faPaperPlane } from '@fortawesome/free-solid-svg-icons'

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpqgpzdq"
const emptyForm = { from_name: '', from_email: '', company: '', phone: '', service: '', message: '' }
const serviceOptions = {
  'ecommerce-development': 'web-development',
  'website-redesign': 'web-development',
  'website-maintenance': 'web-development',
  'wordpress-development': 'web-development',
  'react-development': 'web-development',
  'seo-services': 'seo',
  'ai-automation-services': 'ai-automation',
  'n8n-automation': 'ai-automation',
  'ai-ads-marketing': 'digital-marketing',
  'digital-marketing': 'digital-marketing',
  'social-media-account-management': 'social-media',
}

async function trackInquiry() {
  try {
    const consent = JSON.parse(window.localStorage.getItem('cookie-consent'));
    if (consent?.version === '1.0' && consent.preferences?.analytics === true) {
      const { track } = await import('@vercel/analytics');
      track('Project inquiry accepted');
    }
  } catch {
    // Analytics must never affect the form response.
  }
}

const ContactForm = () => {
  const [params] = useSearchParams()
  const requestedService = params.get('service')
  const [form, setForm] = useState({
    ...emptyForm,
    service: Object.hasOwn(serviceOptions, requestedService) ? serviceOptions[requestedService] : '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const validate = () => {
    const errs = {}
    if (!form.from_name.trim()) errs.from_name = 'Name is required'
    if (!form.from_email.trim()) errs.from_email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.from_email.trim())) errs.from_email = 'Enter a valid email'
    if (!form.message.trim()) errs.message = 'Please tell us about your project'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      setStatus('idle')
      e.currentTarget.elements.namedItem(Object.keys(errs)[0])?.focus()
      return
    }

    setStatus('sending')
    setErrorMsg('')
    const submission = new FormData(e.currentTarget)

    try {
      if (submission.get('_gotcha')) throw new Error('Invalid submission')
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.from_name.trim(),
          email: form.from_email.trim(),
          _replyto: form.from_email.trim(),
          _subject: 'New Orbitrix project inquiry',
          company: form.company.trim(),
          phone: form.phone.trim(),
          service: form.service,
          message: form.message.trim(),
          _gotcha: submission.get('_gotcha') || '',
        }),
      })

      if (response.ok) {
        setStatus('success')
        setForm(emptyForm)
        setErrors({})
        void trackInquiry()
      } else {
        setStatus('error')
        setErrorMsg(response.status === 429 ? 'Please wait a moment before trying again.' : 'We couldn’t send your message. Please try again.')
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof TypeError ? 'Check your connection and try again.' : 'We couldn’t send your message. Please try again.')
    }
  }

  const handleClear = () => {
    setForm(emptyForm)
    setErrors({})
    setStatus('idle')
    setErrorMsg('')
  }

  return (
    <div className="cf-form-wrapper">
      <div className="cf-form-header">
        <h2 className="cf-form-title">Send us a note</h2>
        <p className="cf-form-subtitle">
          Tell us what you’d like to build or change. Include a deadline if you have one.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="cf-form">
        <input name="_gotcha" type="text" hidden tabIndex={-1} autoComplete="off" />
        <div className="cf-row">
          <div className="cf-field">
            <label htmlFor="cf-name">Your name *</label>
            <input
              id="cf-name"
              name="from_name"
              type="text"
              autoComplete="name"
              maxLength={120}
              required
              aria-invalid={Boolean(errors.from_name)}
              aria-describedby={errors.from_name ? 'cf-name-error' : undefined}
              value={form.from_name}
              onChange={handleChange}
              disabled={status === 'sending'}
              className={errors.from_name ? 'cf-error' : ''}
            />
            {errors.from_name && <span className="cf-error-msg" id="cf-name-error">{errors.from_name}</span>}
          </div>
          <div className="cf-field">
            <label htmlFor="cf-email">Email Address *</label>
            <input
              id="cf-email"
              name="from_email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              aria-invalid={Boolean(errors.from_email)}
              aria-describedby={errors.from_email ? 'cf-email-error' : undefined}
              value={form.from_email}
              onChange={handleChange}
              disabled={status === 'sending'}
              className={errors.from_email ? 'cf-error' : ''}
            />
            {errors.from_email && <span className="cf-error-msg" id="cf-email-error">{errors.from_email}</span>}
          </div>
        </div>

        <div className="cf-row">
          <div className="cf-field">
            <label htmlFor="cf-company">Company name (optional)</label>
            <input id="cf-company" name="company" type="text" autoComplete="organization" maxLength={150} value={form.company} onChange={handleChange} disabled={status === 'sending'} />
          </div>
          <div className="cf-field">
            <label htmlFor="cf-phone">Phone number (optional)</label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={35}
              value={form.phone}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
          </div>
        </div>

        <div className="cf-field">
          <label htmlFor="cf-service">What do you need help with?</label>
          <select
            id="cf-service"
            name="service"
            value={form.service}
            onChange={handleChange}
            disabled={status === 'sending'}
          >
            <option value="">Not sure yet</option>
            <option value="web-development">Web Development</option>
            <option value="seo">SEO Services</option>
            <option value="ai-automation">AI Automation</option>
            <option value="digital-marketing">Digital Marketing</option>
            <option value="social-media">Social Media Account Management</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="cf-field">
          <label htmlFor="cf-message">Tell us about your project *</label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            placeholder="For example, we need customers to book appointments from our website."
            required
            maxLength={4000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'cf-message-error' : undefined}
            value={form.message}
            onChange={handleChange}
            disabled={status === 'sending'}
            className={errors.message ? 'cf-error' : ''}
          />
          {errors.message && <span className="cf-error-msg" id="cf-message-error">{errors.message}</span>}
        </div>

        {status === 'success' && (
          <div className="cf-alert cf-success" role="status">
            <FontAwesomeIcon icon={faCheckCircle} />
            <span>Thanks for getting in touch. We’ll reply to the email address you shared.</span>
          </div>
        )}
        {status === 'error' && (
          <div className="cf-alert cf-error-alert" role="alert">
            <FontAwesomeIcon icon={faExclamationCircle} />
            <span>{errorMsg} You can also <a href="mailto:info@orbitrixsolutions.com">email us directly</a>.</span>
          </div>
        )}

        <div className="cf-actions">
          <button
            type="button"
            className="cf-btn cf-btn-clear"
            onClick={handleClear}
            disabled={status === 'sending'}
          >
            Clear
          </button>
          <button
            type="submit"
            className="cf-btn cf-btn-submit"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? (
              <>
                <FontAwesomeIcon icon={faSpinner} spin /> Sending...
              </>
            ) : (
              <>
                <FontAwesomeIcon icon={faPaperPlane} /> Send Message
              </>
            )}
          </button>
        </div>
      </form>

    </div>
  )
}

export default ContactForm
