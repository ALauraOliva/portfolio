import React from "react";
import { useLang } from "../hooks/useLang";
import { useContactForm } from "../hooks/useContactForm";

const Contact: React.FC = () => {
  const { messages } = useLang();
  const {
    values,
    errors,
    touched,
    status,
    feedback,
    handleChange,
    handleBlur,
    handleSubmit,
    dismissFeedback,
  } = useContactForm(messages.contact);

  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      className="contact_section"
      aria-label={messages.contact.title}
    >
      <h1>{messages.contact.title}</h1>

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="honeypot"
          value={values.honeypot}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="contact_honeypot"
        />

        <div className="row">
          <div className="contact_inputGroup">
            <input
              type="text"
              id="name"
              name="user_name"
              value={values.user_name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder=" "
              required
              aria-invalid={Boolean(touched.user_name && errors.user_name)}
              aria-describedby={errors.user_name ? "name-error" : undefined}
            />
            <label htmlFor="name">{messages.contact.name}</label>
            {touched.user_name && errors.user_name && (
              <span id="name-error" className="contact_error" role="alert">
                {errors.user_name}
              </span>
            )}
          </div>

          <div className="contact_inputGroup">
            <input
              type="tel"
              id="number"
              name="user_phone"
              value={values.user_phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder=" "
              required
              aria-invalid={Boolean(touched.user_phone && errors.user_phone)}
              aria-describedby={errors.user_phone ? "phone-error" : undefined}
            />
            <label htmlFor="number">{messages.contact.phone}</label>
            {touched.user_phone && errors.user_phone && (
              <span id="phone-error" className="contact_error" role="alert">
                {errors.user_phone}
              </span>
            )}
          </div>
        </div>

        <div className="contact_inputGroup">
          <input
            type="email"
            id="email"
            name="user_email"
            value={values.user_email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder=" "
            required
            aria-invalid={Boolean(touched.user_email && errors.user_email)}
            aria-describedby={errors.user_email ? "email-error" : undefined}
          />
          <label htmlFor="email">{messages.contact.email}</label>
          {touched.user_email && errors.user_email && (
            <span id="email-error" className="contact_error" role="alert">
              {errors.user_email}
            </span>
          )}
        </div>

        <div className="contact_inputGroup">
          <textarea
            id="message"
            rows={9}
            name="message"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder=" "
            required
            aria-invalid={Boolean(touched.message && errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          <label htmlFor="message">{messages.contact.message}</label>
          {touched.message && errors.message && (
            <span id="message-error" className="contact_error" role="alert">
              {errors.message}
            </span>
          )}
        </div>

        <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? messages.contact.submitting : messages.contact.submit}
        </button>
      </form>

      {feedback && (
        <div
          className={`contact_toast ${
            status === "success" ? "contact_toast--success" : "contact_toast--error"
          }`}
          role="status"
          aria-live="polite"
        >
          <p>{feedback}</p>
          <button
            type="button"
            className="contact_toastClose"
            onClick={dismissFeedback}
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      )}
    </section>
  );
};

export default Contact;
