import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  DemoFormData,
  // generateDemoConfirmationEmailHtml,
  // generateAdminLeadNotificationEmailHtml,
} from "@/lib/emailTemplate";
// New "demo request submitted" e-mails — same design the backend sends once
// POST /public/demo-requests is live (BACKEND_DEMO_REQUEST_EMAIL.md)
import { renderDemoRequestNotify, renderDemoRequestReceived } from "@/lib/emails/demoRequestTemplates";

/** "WEB-20261116-4F2A": a reference while the request isn't stored by the backend */
function websiteReference(now: Date): string {
  const ymd = now.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }).replace(/-/g, "");
  const rand = Math.random().toString(16).slice(2, 6).toUpperCase().padEnd(4, "0");
  return `WEB-${ymd}-${rand}`;
}

/** "16 Nov 2026, 10:30 am" (India time) */
function indiaDateTime(now: Date): string {
  return now.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export async function POST(req: Request) {
  try {
    const body: DemoFormData = await req.json();

    // 1. Validation
    if (!body.name?.trim() || !body.email?.trim() || !body.company?.trim()) {
      return NextResponse.json(
        { success: false, error: "Name, email, and company are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const recipientEmail = body.email.trim();
    const recipientName = body.name.trim();

    // 2. Prepare Transporter
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;
    const fromAddress =
      process.env.SMTP_FROM || `"MR Facility Demo" <${smtpUser || "contact@mrfacility.com"}>`;
    const adminEmail = process.env.ADMIN_EMAIL || "contact@mrfacility.com";

    // const confirmationHtml = generateDemoConfirmationEmailHtml(body);
    // const adminLeadHtml = generateAdminLeadNotificationEmailHtml(body);
    const now = new Date();
    const reference = websiteReference(now);
    const superAdminUrl = (process.env.SUPER_ADMIN_URL || "").replace(/\/+$/, "");
    const supportPhone = (process.env.SUPPORT_PHONE || "").trim();
    const emailValues = {
      FullName: recipientName,
      Company: body.company.trim(),
      Email: recipientEmail,
      Phone: (body.phone || "").trim() || "—",
      SitesCount: body.sitesCount || "—",
      WorkforceSize: body.workforceSize || "—",
      RequestId: reference,
      SubmittedAt: indiaDateTime(now),
      SupportEmail: adminEmail,
      SupportPhoneLine: supportPhone ? ` or call ${supportPhone}` : "",
      CompanyName: process.env.COMPANY_LEGAL_NAME || "TOT Hygiene Private Limited",
      WebsiteUrl: process.env.WEBSITE_URL || "https://mrfacility.com",
      WebsiteLabel: (process.env.WEBSITE_URL || "https://mrfacility.com").replace(/^https?:\/\//, ""),
      CURRENT_YEAR: String(now.getFullYear()),
      // the request isn't stored here, so the button opens the Super Admin list
      // (or e-mails the visitor when SUPER_ADMIN_URL isn't set)
      RequestUrl: superAdminUrl ? `${superAdminUrl}/application-requests` : `mailto:${recipientEmail}`,
    };
    const confirmationHtml = renderDemoRequestReceived(emailValues);
    const adminLeadHtml = renderDemoRequestNotify(emailValues);
    const confirmationSubject = `Your Mr Facility demo request has been submitted (${reference})`;
    const adminSubject = `[New demo request] ${emailValues.Company} - ${recipientName} (${reference})`;

    let infoPreviewUrl: string | undefined;

    if (smtpHost && smtpUser && smtpPass) {
      // Live SMTP Transporter (Gmail, Brevo, SendGrid, Amazon SES, or custom corporate SMTP)
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      // Send confirmation email to prospect
      await transporter.sendMail({
        from: fromAddress,
        to: `"${recipientName}" <${recipientEmail}>`,
        // subject: `Confirmed: Your MR Facility Enterprise Demo - ${body.company}`,
        subject: confirmationSubject,
        html: confirmationHtml,
      });

      // Send lead notification to internal admin
      try {
        await transporter.sendMail({
          from: fromAddress,
          to: adminEmail,
          // subject: `[New Demo Lead] ${body.company} - ${recipientName}`,
          subject: adminSubject,
          html: adminLeadHtml,
        });
      } catch (adminErr) {
        console.warn("Could not dispatch internal admin copy:", adminErr);
      }
    } else {
      // Local development fallback: create an Ethereal test account or log email preview
      try {
        const testAccount = await nodemailer.createTestAccount();
        const testTransporter = nodemailer.createTransport({
          host: "smtp.ethereal.email",
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });

        const testInfo = await testTransporter.sendMail({
          from: `"MR Facility Demo" <${testAccount.user}>`,
          to: `"${recipientName}" <${recipientEmail}>`,
          // subject: `Confirmed: Your MR Facility Enterprise Demo - ${body.company}`,
          subject: confirmationSubject,
          html: confirmationHtml,
        });

        infoPreviewUrl = nodemailer.getTestMessageUrl(testInfo) || undefined;
        console.log("Demo confirmation email dispatched to Ethereal sandbox!");
        if (infoPreviewUrl) {
          console.log("Email Preview URL:", infoPreviewUrl);
        }
      } catch (etherealErr) {
        console.warn("Ethereal test transport unavailable, logging simulation:", etherealErr);
      }
    }

    return NextResponse.json({
      success: true,
      // message: `Confirmation email sent to ${recipientEmail}`,
      message: `Your demo request ${reference} has been submitted. A confirmation was sent to ${recipientEmail}.`,
      requestId: reference,
      previewUrl: infoPreviewUrl,
    });
  // } catch (error: any) {
  } catch (error: unknown) {
    console.error("Error processing demo confirmation email:", error);
    return NextResponse.json(
      {
        success: false,
        // error: error.message || "Failed to dispatch confirmation email. Please try again.",
        error:
          (error instanceof Error && error.message) ||
          "Failed to dispatch confirmation email. Please try again.",
      },
      { status: 500 }
    );
  }
}
