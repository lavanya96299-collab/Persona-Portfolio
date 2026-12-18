import { useState } from 'react';
import {
  Mail,
  Send,
  Github,
  Linkedin,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sendContactMessage } from '../services/api';
import './Contact.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await sendContactMessage({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      setStatus({
        type: 'success',
        message:
          response?.message ||
          'Thank you! Your message has been stored successfully.',
      });
      setFormData(INITIAL_FORM);
    } catch (error) {
      if (error.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setFieldErrors(error.fieldErrors);
      }
      setStatus({
        type: 'error',
        message:
          error.message ||
          'Something went wrong while sending your message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <Mail size={14} aria-hidden="true" />
              <span>Contact Me</span>
            </span>
            <h2 className="section-title">Let&apos;s Connect &amp; Collaborate</h2>
            <p className="section-subtitle">
              Open to internship opportunities, collaborative software projects, and
              technical conversations. Send a message directly below.
            </p>
          </div>
        </ScrollReveal>

        <div className="contact__grid">
          <ScrollReveal>
            <aside className="contact__info glass-card">
              <h3 className="contact__info-title">Get in Touch</h3>
              <p className="contact__info-text">
                Have an internship opening, project idea, or question? Submit the
                contact form—messages are validated and stored securely via the
                Express &amp; MongoDB backend.
              </p>

              <div className="contact__details">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="contact__detail-item"
                >
                  <span className="contact__detail-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact__detail-label">Email</span>
                    <span className="contact__detail-value">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__detail-item"
                >
                  <span className="contact__detail-icon" aria-hidden="true">
                    <Linkedin size={18} />
                  </span>
                  <div>
                    <span className="contact__detail-label">LinkedIn</span>
                    <span className="contact__detail-value">
                      linkedin.com/in/lavanya-a-353447355
                    </span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__detail-item"
                >
                  <span className="contact__detail-icon" aria-hidden="true">
                    <Github size={18} />
                  </span>
                  <div>
                    <span className="contact__detail-label">GitHub</span>
                    <span className="contact__detail-value">
                      github.com/lavanya96299-collab
                    </span>
                  </div>
                </a>

                <div className="contact__detail-item">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact__detail-label">Institution</span>
                    <span className="contact__detail-value">
                      {PERSONAL_INFO.college}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <form
              className="contact__form glass-card"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact__row">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`form-input ${
                      fieldErrors.fullName ? 'form-input--error' : ''
                    }`}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={
                      fieldErrors.fullName ? 'fullName-error' : undefined
                    }
                    required
                  />
                  {fieldErrors.fullName && (
                    <p id="fullName-error" className="form-error">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`form-input ${
                      fieldErrors.email ? 'form-input--error' : ''
                    }`}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? 'email-error' : undefined
                    }
                    required
                  />
                  {fieldErrors.email && (
                    <p id="email-error" className="form-error">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project inquiry"
                  className={`form-input ${
                    fieldErrors.subject ? 'form-input--error' : ''
                  }`}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? 'subject-error' : undefined
                  }
                  required
                />
                {fieldErrors.subject && (
                  <p id="subject-error" className="form-error">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here (at least 10 characters)..."
                  className={`form-input form-textarea ${
                    fieldErrors.message ? 'form-input--error' : ''
                  }`}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? 'message-error' : undefined
                  }
                  required
                />
                {fieldErrors.message && (
                  <p id="message-error" className="form-error">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`form-feedback ${
                    status.type === 'success'
                      ? 'form-feedback--success'
                      : 'form-feedback--error'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <AlertCircle size={18} aria-hidden="true" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary contact__submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="spin" aria-hidden="true" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
