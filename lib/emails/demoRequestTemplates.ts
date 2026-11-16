// lib/emails/demoRequestTemplates.ts
//
// GENERATED from D:\TOT\backend_templates\demo-request-received.html and
// demo-request-notify.html (the backend sends the same e-mails once
// POST /public/demo-requests is live — BACKEND_DEMO_REQUEST_EMAIL.md).
// Change the HTML there and regenerate, so both stay identical. Only
// difference: the logo image is a small "MF" text badge here (this route
// can't attach the backend's Logo.png).
//
// Every value is HTML-escaped by fill(): never put raw form input in the HTML.

export interface DemoRequestEmailValues {
  CURRENT_YEAR: string;
  Company: string;
  CompanyName: string;
  Email: string;
  FullName: string;
  Phone: string;
  RequestId: string;
  RequestUrl: string;
  SitesCount: string;
  SubmittedAt: string;
  SupportEmail: string;
  SupportPhoneLine: string;
  WebsiteLabel: string;
  WebsiteUrl: string;
  WorkforceSize: string;
}

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

function fill(template: string, values: Partial<DemoRequestEmailValues>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) =>
    escapeHtml(String((values as Record<string, string | undefined>)[key] ?? "")),
  );
}

const RECEIVED_HTML = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="x-apple-disable-message-reformatting" />
<title>Your Mr Facility demo request has been submitted</title>
<style type="text/css">
  body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
  body { margin:0; padding:0; width:100% !important; background-color:#f1f5f9; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing:antialiased; }
  @media only screen and (max-width:620px) {
    .email-card { width:100% !important; }
    .pad { padding-left:22px !important; padding-right:22px !important; }
    .stack { display:block !important; width:100% !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; background-color:#f1f5f9;">

  <!-- Inbox preview text -->
  <div style="display:none; font-size:1px; color:#f1f5f9; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden;">
    We've received your demo request {{RequestId}} for {{Company}}. Our team will review it and get back to you shortly.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f5f9; padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" class="email-card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; background-color:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0; box-shadow:0 4px 24px rgba(15,23,42,0.08);">

          <!-- Brand accent -->
          <tr>
            <td height="5" style="background-color:#00A651; background-image:linear-gradient(90deg,#151B6B 0%,#00A651 55%,#151B6B 100%); font-size:0; line-height:0;">&nbsp;</td>
          </tr>

          <!-- Header -->
          <tr>
            <td class="pad" style="background-color:#151B6B; padding:24px 36px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="width:42px; height:42px; border-radius:12px; background-color:#ffffff; text-align:center; vertical-align:middle;">
                          <span style="display:inline-block; width:30px; height:30px; line-height:30px; text-align:center; font-size:13px; font-weight:900; color:#151B6B; letter-spacing:-0.5px;">M<span style="color:#00A651;">F</span></span>
                        </td>
                        <td style="padding-left:12px; vertical-align:middle;">
                          <p style="margin:0; font-size:18px; line-height:1.15; font-weight:800; letter-spacing:0.5px;">
                            <span style="color:#ffffff;">MR.</span><span style="color:#22C46E;">FACILITY</span>
                          </p>
                          <p style="margin:3px 0 0; font-size:11px; color:#c7cdf0; letter-spacing:0.6px; text-transform:uppercase; font-weight:600;">Management Platform</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block; background-color:rgba(255,255,255,0.10); border:1px solid rgba(255,255,255,0.25); color:#ffffff; font-size:11px; font-weight:700; padding:5px 11px; border-radius:20px; letter-spacing:0.3px;">Demo request</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="pad" style="padding:34px 36px 8px;">

              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:16px;">
                <tr>
                  <td style="background-color:#ecfdf5; border:1px solid #a7f3d0; border-radius:24px; padding:6px 14px;">
                    <span style="color:#0E8C43; font-size:12px; font-weight:700;">&#10003;&nbsp; Demo request submitted</span>
                  </td>
                </tr>
              </table>

              <h1 style="margin:0 0 12px; font-size:23px; line-height:31px; font-weight:800; color:#0f172a;">
                Hi {{FullName}}, your demo request has been submitted
              </h1>
              <p style="margin:0 0 24px; font-size:15px; line-height:24px; color:#475569;">
                Thank you for your interest in <strong style="color:#151B6B;">Mr Facility</strong>. Your request for a
                personalised platform walkthrough for <strong style="color:#0f172a;">{{Company}}</strong> has been submitted
                to the Mr Facility team. Please keep your request ID for any follow-up.
              </p>

              <!-- Request ID -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eef0fb; border:1px solid #c7cdf0; border-radius:12px; margin-bottom:22px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <p style="margin:0; font-size:11px; font-weight:700; color:#64748b; letter-spacing:0.8px; text-transform:uppercase;">Request ID</p>
                    <p style="margin:4px 0 0; font-size:22px; font-weight:800; color:#151B6B; font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace; letter-spacing:0.5px;">{{RequestId}}</p>
                  </td>
                  <td align="right" style="padding:16px 20px; vertical-align:bottom;">
                    <p style="margin:0; font-size:11px; font-weight:700; color:#64748b; letter-spacing:0.8px; text-transform:uppercase;">Submitted on</p>
                    <p style="margin:4px 0 0; font-size:13px; font-weight:700; color:#0f172a;">{{SubmittedAt}}</p>
                  </td>
                </tr>
              </table>

              <!-- Summary -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; margin-bottom:26px; overflow:hidden;">
                <tr>
                  <td style="background-color:#151B6B; padding:11px 20px;">
                    <span style="color:#ffffff; font-size:12px; font-weight:800; letter-spacing:0.8px; text-transform:uppercase;">Your request</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 20px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr><td width="40%" style="padding:6px 0; font-size:13px; color:#64748b; font-weight:600;">Name</td><td style="padding:6px 0; font-size:13px; color:#0f172a; font-weight:700;">{{FullName}}</td></tr>
                      <tr><td style="padding:6px 0; font-size:13px; color:#64748b; font-weight:600;">Company</td><td style="padding:6px 0; font-size:13px; color:#0f172a; font-weight:700;">{{Company}}</td></tr>
                      <tr><td style="padding:6px 0; font-size:13px; color:#64748b; font-weight:600;">Work e-mail</td><td style="padding:6px 0; font-size:13px; color:#151B6B; font-weight:700;">{{Email}}</td></tr>
                      <tr><td style="padding:6px 0; font-size:13px; color:#64748b; font-weight:600;">Phone</td><td style="padding:6px 0; font-size:13px; color:#0f172a; font-weight:600;">{{Phone}}</td></tr>
                      <tr><td style="padding:6px 0; font-size:13px; color:#64748b; font-weight:600;">Deployment sites</td><td style="padding:6px 0; font-size:13px; color:#0E8C43; font-weight:700;">{{SitesCount}}</td></tr>
                      <tr><td style="padding:6px 0; font-size:13px; color:#64748b; font-weight:600;">Workforce size</td><td style="padding:6px 0; font-size:13px; color:#0f172a; font-weight:600;">{{WorkforceSize}}</td></tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Next steps -->
              <h2 style="margin:0 0 14px; font-size:14px; font-weight:800; color:#151B6B; text-transform:uppercase; letter-spacing:0.6px;">What happens next</h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
                <tr>
                  <td style="vertical-align:top; width:34px; padding-bottom:14px;"><div style="width:26px; height:26px; background-color:#151B6B; color:#ffffff; font-size:12px; font-weight:800; border-radius:50%; text-align:center; line-height:26px;">1</div></td>
                  <td style="vertical-align:top; padding:2px 0 14px 8px;">
                    <strong style="color:#0f172a; font-size:14px;">Our team reviews your request</strong>
                    <p style="margin:3px 0 0; font-size:13px; line-height:20px; color:#64748b;">We usually get back to you within one working day, by e-mail or phone.</p>
                  </td>
                </tr>
                <tr>
                  <td style="vertical-align:top; width:34px; padding-bottom:14px;"><div style="width:26px; height:26px; background-color:#00A651; color:#ffffff; font-size:12px; font-weight:800; border-radius:50%; text-align:center; line-height:26px;">2</div></td>
                  <td style="vertical-align:top; padding:2px 0 14px 8px;">
                    <strong style="color:#0f172a; font-size:14px;">You receive your admin login</strong>
                    <p style="margin:3px 0 0; font-size:13px; line-height:20px; color:#64748b;">Once approved, a separate e-mail brings your login e-mail, a one-time password and how long your free access lasts.</p>
                  </td>
                </tr>
                <tr>
                  <td style="vertical-align:top; width:34px;"><div style="width:26px; height:26px; background-color:#151B6B; color:#ffffff; font-size:12px; font-weight:800; border-radius:50%; text-align:center; line-height:26px;">3</div></td>
                  <td style="vertical-align:top; padding:2px 0 0 8px;">
                    <strong style="color:#0f172a; font-size:14px;">Sign in and explore</strong>
                    <p style="margin:3px 0 0; font-size:13px; line-height:20px; color:#64748b;">Set your own password and try attendance, payroll, sites, tasks and more.</p>
                  </td>
                </tr>
              </table>

              <!-- Note -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:26px;">
                <tr>
                  <td style="background-color:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px 16px; font-size:12.5px; line-height:19px; color:#92400e;">
                    Didn't request a demo? You can ignore this e-mail &mdash; nothing else will happen.
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 30px; font-size:13px; line-height:21px; color:#64748b;">
                Questions or changes? Reply to this e-mail or write to
                <a href="mailto:{{SupportEmail}}" style="color:#151B6B; font-weight:700; text-decoration:underline;">{{SupportEmail}}</a>{{SupportPhoneLine}}.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="pad" style="background-color:#f8fafc; border-top:1px solid #e2e8f0; padding:22px 36px 26px; text-align:center;">
              <p style="margin:0 0 6px; font-size:13px; font-weight:700; color:#151B6B;">Mr Facility &bull; Facility &amp; workforce management</p>
              <p style="margin:0 0 8px; font-size:11.5px; line-height:18px; color:#64748b;">
                Operated by <strong style="color:#334155;">{{CompanyName}}</strong> &bull;
                <a href="{{WebsiteUrl}}" style="color:#64748b; text-decoration:underline;">{{WebsiteLabel}}</a>
              </p>
              <p style="margin:0; font-size:10.5px; line-height:16px; color:#94a3b8;">
                &copy; {{CURRENT_YEAR}} {{CompanyName}}. This automatic message confirms a demo request made on the Mr Facility website.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

const NOTIFY_HTML = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>New demo request {{RequestId}}</title>
<style type="text/css">
  body { margin:0; padding:0; background-color:#f1f5f9; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
  @media only screen and (max-width:620px) { .email-card { width:100% !important; } .pad { padding-left:20px !important; padding-right:20px !important; } }
</style>
</head>
<body style="margin:0; padding:0; background-color:#f1f5f9;">
  <div style="display:none; font-size:1px; color:#f1f5f9; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden;">
    {{FullName}} from {{Company}} asked for a demo ({{SitesCount}}, {{WorkforceSize}}).
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f5f9; padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" class="email-card" width="560" cellpadding="0" cellspacing="0" border="0" style="width:560px; max-width:560px; background-color:#ffffff; border-radius:14px; overflow:hidden; border:1px solid #e2e8f0;">
          <tr>
            <td class="pad" style="background-color:#151B6B; padding:18px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <span style="display:inline-block; vertical-align:middle; width:26px; height:26px; line-height:26px; background:#ffffff; border-radius:8px; text-align:center; font-size:11px; font-weight:900; color:#151B6B;">M<span style="color:#00A651;">F</span></span>
                    <span style="vertical-align:middle; margin-left:8px; font-size:15px; font-weight:800; letter-spacing:0.4px;"><span style="color:#ffffff;">MR.</span><span style="color:#22C46E;">FACILITY</span></span>
                  </td>
                  <td align="right" style="vertical-align:middle; color:#c7cdf0; font-size:11px; font-weight:700; letter-spacing:0.6px; text-transform:uppercase;">Super Admin</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="pad" style="padding:26px 28px 6px;">
              <p style="margin:0 0 4px; font-size:12px; font-weight:700; color:#0E8C43; text-transform:uppercase; letter-spacing:0.6px;">New demo request</p>
              <h1 style="margin:0 0 6px; font-size:20px; line-height:27px; font-weight:800; color:#0f172a;">{{Company}}</h1>
              <p style="margin:0 0 18px; font-size:13px; color:#64748b;">
                <span style="font-family:'SFMono-Regular',Consolas,Menlo,monospace; font-weight:700; color:#151B6B;">{{RequestId}}</span> &bull; {{SubmittedAt}}
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; margin-bottom:20px;">
                <tr>
                  <td style="padding:12px 18px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr><td width="38%" style="padding:5px 0; font-size:13px; color:#64748b;">Name</td><td style="padding:5px 0; font-size:13px; color:#0f172a; font-weight:700;">{{FullName}}</td></tr>
                      <tr><td style="padding:5px 0; font-size:13px; color:#64748b;">E-mail</td><td style="padding:5px 0; font-size:13px;"><a href="mailto:{{Email}}" style="color:#151B6B; font-weight:700;">{{Email}}</a></td></tr>
                      <tr><td style="padding:5px 0; font-size:13px; color:#64748b;">Phone</td><td style="padding:5px 0; font-size:13px; color:#0f172a; font-weight:600;">{{Phone}}</td></tr>
                      <tr><td style="padding:5px 0; font-size:13px; color:#64748b;">Sites</td><td style="padding:5px 0; font-size:13px; color:#0f172a; font-weight:600;">{{SitesCount}}</td></tr>
                      <tr><td style="padding:5px 0; font-size:13px; color:#64748b;">Workforce</td><td style="padding:5px 0; font-size:13px; color:#0f172a; font-weight:600;">{{WorkforceSize}}</td></tr>
                    </table>
                  </td>
                </tr>
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
                <tr>
                  <td style="background-color:#00A651; border-radius:9px;">
                    <a href="{{RequestUrl}}" target="_blank" style="display:inline-block; padding:12px 22px; color:#ffffff; font-size:14px; font-weight:700; text-decoration:none;">Review in Super Admin &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="pad" style="background-color:#f8fafc; border-top:1px solid #e2e8f0; padding:14px 28px; font-size:11px; color:#94a3b8; text-align:center;">
              Sent automatically for every demo request on the Mr Facility website.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

/** To the visitor: "your demo request has been submitted" */
export function renderDemoRequestReceived(values: Partial<DemoRequestEmailValues>): string {
  return fill(RECEIVED_HTML, values);
}

/** To the Mr Facility team: new demo request */
export function renderDemoRequestNotify(values: Partial<DemoRequestEmailValues>): string {
  return fill(NOTIFY_HTML, values);
}
