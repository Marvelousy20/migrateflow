import { enquiryTypes, isEnquiryType, type EnquiryType } from "@/lib/config/contact";
import { isEmail, required } from "@/lib/validation";

export type EnquiryInput = {
  name: string;
  email: string;
  company: string;
  type: string;
  source: string;
  destination: string;
  message: string;
  website?: string;
  startedAt?: number;
};

export type EnquiryErrors = Partial<
  Record<"name" | "email" | "company" | "type" | "message", string>
>;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const nameError = required(input.name, "Full name");
  const emailError =
    required(input.email, "Business email") ??
    (isEmail(input.email) ? null : "Enter a valid business email.");
  const companyError = required(input.company, "Company");
  const typeError = required(input.type, "Enquiry type");
  const messageError = required(input.message, "Message");
  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (companyError) errors.company = companyError;
  if (typeError) errors.type = typeError;
  else if (!isEnquiryType(input.type)) errors.type = "Select a valid enquiry type.";
  if (messageError) errors.message = messageError;
  if (input.message.trim().length > 2000) {
    errors.message = "Keep the message under 2,000 characters.";
  }
  return errors;
}

export function enquiryTypeLabel(type: string) {
  return enquiryTypes.find((item) => item.value === type)?.label ?? type;
}

export function sanitizeEnquiry(input: EnquiryInput) {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    company: input.company.trim(),
    type: input.type as EnquiryType,
    source: input.source.trim(),
    destination: input.destination.trim(),
    message: input.message.trim(),
  };
}
