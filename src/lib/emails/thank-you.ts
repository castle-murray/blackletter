import { escapeHtml } from "@/lib/emails/escape-html";

export function buildThankYouEmail(
  name: string,
  details: string,
  contactEmail: string,
) {
  const safeContactEmail = escapeHtml(contactEmail);
  const safeName = escapeHtml(name);
  const safeDetails = escapeHtml(details).replace(/\n/g, "<br>");

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank you — Blackletter Print</title>
</head>
<body style="margin:0;padding:0;background-color:#080808;font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#080808;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#111111;border:1px solid #2a2622;">
          <tr>
            <td style="padding:40px 40px 24px;text-align:center;border-bottom:1px solid #2a2622;">
              <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.35em;text-transform:uppercase;color:#c4a35a;font-family:Arial,Helvetica,sans-serif;">
                Blackletter Print Co.
              </p>
              <h1 style="margin:0;font-size:28px;font-weight:400;letter-spacing:0.08em;text-transform:uppercase;color:#f2eeea;line-height:1.2;">
                Thank You
              </h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px 40px;">
              <p style="margin:0 0 20px;font-size:17px;line-height:1.7;color:#f2eeea;">
                Hi ${safeName},
              </p>
              <p style="margin:0 0 20px;font-size:16px;line-height:1.75;color:#8f8a84;">
                We received your quote request and appreciate you reaching out.
                Our team is reviewing your project now and will respond within
                <span style="color:#f2eeea;">one business day</span>.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:28px 0;background-color:#1a1a1a;border:1px solid #2a2622;">
                <tr>
                  <td style="padding:24px;">
                    <p style="margin:0 0 10px;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;color:#c4a35a;font-family:Arial,Helvetica,sans-serif;">
                      Your project details
                    </p>
                    <p style="margin:0;font-size:15px;line-height:1.7;color:#f2eeea;">
                      ${safeDetails}
                    </p>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 20px;font-size:16px;line-height:1.75;color:#8f8a84;">
                Wide format is what we do best — banners, wraps, trade show graphics,
                and fine art reproduction up to 54″ wide. We look forward to helping
                you print something big.
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:32px;">
                <tr>
                  <td style="background-color:#c4a35a;padding:14px 28px;">
                    <a href="mailto:${safeContactEmail}" style="font-size:11px;font-weight:bold;letter-spacing:0.2em;text-transform:uppercase;text-decoration:none;color:#080808;font-family:Arial,Helvetica,sans-serif;">
                      Questions? Reply anytime
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 40px 36px;border-top:1px solid #2a2622;text-align:center;">
              <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#f2eeea;">
                Blackletter Print Co.
              </p>
              <p style="margin:0;font-size:12px;color:#8f8a84;font-family:Arial,Helvetica,sans-serif;">
                Wide format specialists · Mon–Fri, 9am–6pm
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();

  const text = [
    `Hi ${name},`,
    "",
    "Thank you for reaching out to Blackletter Print Co.",
    "",
    "We received your quote request and will respond within one business day.",
    "",
    "Your project details:",
    details,
    "",
    `Questions? Reply to this email or contact us at ${contactEmail}`,
    "",
    "— Blackletter Print Co.",
  ].join("\n");

  return {
    subject: "Thank you — we received your quote request",
    html,
    text,
  };
}