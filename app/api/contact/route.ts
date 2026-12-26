import { createHash } from "node:crypto";
import { Resend } from "resend";
import { contact } from "@/lib/config/contact";
import { site } from "@/lib/config/site";
import {
  enquiryTypeLabel,
  sanitizeEnquiry,
  validateEnquiry,
  type EnquiryInput,
} from "@/lib/contact/enquiry";
import { clientIp, rateLimit } from "@/lib/server/rate-limit";

const MIN_FILL_MS = 2500;
const CONTACT_TEMPLATE_ID = "contact-enquiry";

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limited = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!limited.ok) {
    return Response.json(
      { error: "Too many enquiries were sent from this connection. Please try again later." },
      { status: 429 },
    );
  }

  const body = (await request.json().catch(() => null)) as EnquiryInput | null;
  if (!body || typeof body !== "object") {
    return Response.json({ error: "The enquiry could not be read." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ error: "The enquiry could not be accepted." }, { status: 400 });
  }

  if (typeof body.startedAt !== "number" || Date.now() - body.startedAt < MIN_FILL_MS) {
    return Response.json(
      { error: "Please review the enquiry and submit it again." },
      { status: 400 },
    );
  }

  const errors = validateEnquiry({
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    company: String(body.company ?? ""),
    type: String(body.type ?? ""),
    source: String(body.source ?? ""),
    destination: String(body.destination ?? ""),
    message: String(body.message ?? ""),
  });
  if (Object.keys(errors).length) {
    return Response.json({ error: "Please correct the highlighted fields.", errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "Enquiry delivery is not configured. Email admin@gberaflow.com directly and the team will respond.",
      },
      { status: 503 },
    );
  }

  const enquiry = sanitizeEnquiry({
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    company: String(body.company ?? ""),
    type: String(body.type ?? ""),
    source: String(body.source ?? ""),
    destination: String(body.destination ?? ""),
    message: String(body.message ?? ""),
  });

  const to = process.env.CONTACT_TO_EMAIL || contact.email;
  const from = process.env.CONTACT_FROM_EMAIL || `${site.name} <${contact.email}>`;
  const typeLabel = enquiryTypeLabel(enquiry.type);
  const idempotencyKey = `contact-enquiry/${createHash("sha256")
    .update(
      [enquiry.email, enquiry.company, enquiry.type, enquiry.message, String(body.startedAt)].join(
        "\n",
      ),
    )
    .digest("hex")}`;

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send(
    {
      from,
      to: [to],
      replyTo: enquiry.email,
      subject: `${site.name} ${typeLabel} enquiry from ${enquiry.company}`,
      template: {
        id: CONTACT_TEMPLATE_ID,
        variables: {
          CONTACT_NAME: enquiry.name,
          CONTACT_EMAIL: enquiry.email,
          COMPANY: enquiry.company,
          ENQUIRY_TYPE: typeLabel,
          SOURCE: enquiry.source || "Not provided",
          DESTINATION: enquiry.destination || "Not provided",
          MESSAGE: enquiry.message,
        },
      },
    },
    { idempotencyKey },
  );

  if (error || !data?.id) {
    return Response.json(
      {
        error:
          "The enquiry could not be delivered. Please try again or email admin@gberaflow.com.",
      },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, id: data.id });
}
