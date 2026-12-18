import mongoose from 'mongoose';
import Contact from '../models/Contact.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates incoming contact form payload before database insertion.
 * @param {object} body
 * @returns {{ isValid: boolean, errors: Record<string, string>, sanitized: object }}
 */
function validateContactPayload(body = {}) {
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors = {};

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name cannot exceed 100 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  } else if (email.length > 160) {
    errors.email = 'Email address cannot exceed 160 characters.';
  }

  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (subject.length > 150) {
    errors.subject = 'Subject cannot exceed 150 characters.';
  }

  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message cannot exceed 2000 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { fullName, email, subject, message },
  };
}

/**
 * POST /api/contact
 * Validates and persists a contact submission into MongoDB.
 */
export async function submitContact(req, res, next) {
  try {
    const { isValid, errors, sanitized } = validateContactPayload(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Please fix the highlighted validation errors.',
        errors,
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          'Database service is currently unavailable. Please ensure MongoDB is connected.',
      });
    }

    const savedContact = await Contact.create(sanitized);

    return res.status(201).json({
      success: true,
      message: 'Your message has been sent and stored successfully.',
      data: {
        id: savedContact._id,
        fullName: savedContact.fullName,
        email: savedContact.email,
        subject: savedContact.subject,
        createdAt: savedContact.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
}
