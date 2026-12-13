import { useCallback, useRef, useState } from "react";
import { AppMessages } from "../context/langContextInstance";
import { profileData } from "../data/portfolioData";
import {
  ContactFormErrors,
  ContactFormStatus,
  ContactFormValues,
} from "../types/portfolio";

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as
  | string
  | undefined;
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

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
  const [touched, setTouched] = useState<
    Partial<Record<keyof ContactFormValues, boolean>>
  >({});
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
          return !PHONE_REGEX.test(trimmed)
            ? messages.errors.phoneInvalid
            : undefined;
        case "user_email":
          return !EMAIL_REGEX.test(trimmed)
            ? messages.errors.emailInvalid
            : undefined;
        case "message":
          return trimmed.length < 10
            ? messages.errors.messageRequired
            : undefined;
        default:
          return undefined;
      }
    },
    [messages.errors]
  );

  const validateAll = useCallback(
    (formValues: ContactFormValues): ContactFormErrors => {
      const nextErrors: ContactFormErrors = {};
      (["user_name", "user_phone", "user_email", "message"] as const).forEach(
        (field) => {
          const err = validateField(field, formValues[field]);
          if (err) nextErrors[field] = err;
        }
      );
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
        const senderName = values.user_name.trim();
        const senderPhone = values.user_phone.trim();
        const senderEmail = values.user_email.trim();
        const senderMessage = values.message.trim();

        if (WEB3FORMS_ACCESS_KEY) {
          const response = await fetch(WEB3FORMS_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: `Portfolio Contact - ${senderName}`,
              from_name: senderName,
              name: senderName,
              phone: senderPhone,
              email: senderEmail,
              message: senderMessage,
            }),
          });

          const data = (await response.json()) as { success?: boolean };
          if (!response.ok || !data.success) {
            throw new Error(`Web3Forms error: HTTP ${response.status}`);
          }
        } else {
          const subject = encodeURIComponent(`Portfolio Contact - ${senderName}`);
          const body = encodeURIComponent(
            `Name: ${senderName}\nPhone: ${senderPhone}\nEmail: ${senderEmail}\n\n${senderMessage}`
          );
          window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
        }

        setStatus("success");
        setFeedback(messages.messageGood);
        setValues(INITIAL_VALUES);
        setTouched({});
        setErrors({});
      } catch (err) {
        console.error("Contact form send failed:", err);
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
