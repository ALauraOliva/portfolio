import { useCallback, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AppMessages } from "../context/langContextInstance";
import {
  ContactFormErrors,
  ContactFormStatus,
  ContactFormValues,
} from "../types/portfolio";

const EMAILJS_SERVICE_ID = "service_gevcm95";
const EMAILJS_TEMPLATE_ID = "template_9u991ve";
const EMAILJS_PUBLIC_KEY = "WcDrvFzS70xJ5uc-T";

const INITIAL_VALUES: ContactFormValues = {
  user_name: "",
  user_phone: "",
  user_email: "",
  message: "",
  honeypot: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,18}$/;

export function useContactForm(messages: AppMessages["contact"]) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormValues, boolean>>>({});
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const lastSubmitAt = useRef<number>(0);

  const validateField = useCallback(
    (name: keyof ContactFormValues, value: string): string | undefined => {
      const trimmed = value.trim();
      switch (name) {
        case "user_name":
          return trimmed.length < 2 ? messages.errors.nameRequired : undefined;
        case "user_phone":
          return !PHONE_REGEX.test(trimmed) ? messages.errors.phoneInvalid : undefined;
        case "user_email":
          return !EMAIL_REGEX.test(trimmed) ? messages.errors.emailInvalid : undefined;
        case "message":
          return trimmed.length < 10 ? messages.errors.messageRequired : undefined;
        default:
          return undefined;
      }
    },
    [messages.errors]
  );

  const validateAll = useCallback(
    (formValues: ContactFormValues): ContactFormErrors => {
      const nextErrors: ContactFormErrors = {};
      (["user_name", "user_phone", "user_email", "message"] as const).forEach((field) => {
        const err = validateField(field, formValues[field]);
        if (err) nextErrors[field] = err;
      });
      return nextErrors;
    },
    [validateField]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      const fieldName = name as keyof ContactFormValues;

      setValues((prev) => ({ ...prev, [fieldName]: value }));

      if (touched[fieldName]) {
        const err = validateField(fieldName, value);
        setErrors((prev) => ({ ...prev, [fieldName]: err }));
      }
    },
    [touched, validateField]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      const fieldName = name as keyof ContactFormValues;

      setTouched((prev) => ({ ...prev, [fieldName]: true }));
      const err = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: err }));
    },
    [validateField]
  );

  const dismissFeedback = useCallback(() => {
    setFeedback(null);
    if (status === "success" || status === "error") {
      setStatus("idle");
    }
  }, [status]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Honeypot check against bots
      if (values.honeypot.trim().length > 0) {
        return;
      }

      // Simple rate-limit cooldown (2s)
      const now = Date.now();
      if (now - lastSubmitAt.current < 2000) {
        return;
      }

      const nextErrors = validateAll(values);
      setErrors(nextErrors);
      setTouched({
        user_name: true,
        user_phone: true,
        user_email: true,
        message: true,
      });

      if (Object.keys(nextErrors).length > 0) {
        return;
      }

      lastSubmitAt.current = now;
      setStatus("submitting");
      setFeedback(null);

      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            user_name: values.user_name.trim(),
            user_phone: values.user_phone.trim(),
            user_email: values.user_email.trim(),
            message: values.message.trim(),
          },
          EMAILJS_PUBLIC_KEY
        );

        setStatus("success");
        setFeedback(messages.messageGood);
        setValues(INITIAL_VALUES);
        setTouched({});
        setErrors({});
      } catch {
        setStatus("error");
        setFeedback(messages.messageBad);
      }
    },
    [messages.messageBad, messages.messageGood, validateAll, values]
  );

  return {
    values,
    errors,
    touched,
    status,
    feedback,
    handleChange,
    handleBlur,
    handleSubmit,
    dismissFeedback,
  };
}
