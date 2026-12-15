export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "subject" | "message", string>
>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContactPayload(
  input: Partial<ContactFormValues>
): {
  valid: boolean;
  errors: ContactFieldErrors;
  data: ContactFormValues;
} {
  const data: ContactFormValues = {
    name: sanitizeText(input.name),
    email: sanitizeText(input.email),
    subject: sanitizeText(input.subject),
    message: sanitizeText(input.message),
    website: sanitizeText(input.website),
  };

  const errors: ContactFieldErrors = {};

  if (!data.name) {
    errors.name = "Please enter your name.";
  } else if (data.name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (data.name.length > 100) {
    errors.name = "Name must be under 100 characters.";
  }

  if (!data.email) {
    errors.email = "Please enter your email address.";
  } else if (data.email.length > 254 || !EMAIL_REGEX.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.subject) {
    errors.subject = "Please enter a subject.";
  } else if (data.subject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  } else if (data.subject.length > 150) {
    errors.subject = "Subject must be under 150 characters.";
  }

  if (!data.message) {
    errors.message = "Please enter your message.";
  } else if (data.message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (data.message.length > 3000) {
    errors.message = "Message must be under 3000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data,
  };
}
