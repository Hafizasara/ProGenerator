import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (!transporter) {
    const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
    const port = parseInt(process.env.SMTP_PORT, 10) || 587;
    const user = (process.env.SMTP_USER || '').trim();
    const pass = (process.env.SMTP_PASS || '').trim();

    if (!user || !pass) {
      console.warn('Email service not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env');
      return null;
    }

    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    });
  }
  return transporter;
}

function getFromAddress() {
  const configured = (process.env.SMTP_FROM || '').trim();
  if (configured) {
    return configured.includes('<') ? configured : `"AutoQuiz Pro PTUT" <${configured}>`;
  }
  return `"AutoQuiz Pro PTUT" <${process.env.SMTP_USER}>`;
}

function formatDesignation(role = 'teacher') {
  return String(role || 'teacher')
    .split('_')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

export async function sendInvitationEmail({
  toEmail,
  fullName = '',
  department = '',
  designation = 'teacher',
  invitationCode,
  expiryHours,
  adminName,
  facultyId,
  assignedCourses = [],
  signInUrl = ''
}) {
  const transporter = getTransporter();
  if (!transporter) {
    console.log('Email service not configured. Skipping email send.');
    return { success: false, error: 'Email service not configured' };
  }

  const recipient = String(toEmail || '').trim();
  const supportEmail = (process.env.SMTP_USER || '').trim();
  const expiryText = expiryHours === 1 ? '1 hour' : expiryHours === 5 ? '5 hours' : '1 day';
  const roleLabel = formatDesignation(designation);
  const greetingName = fullName ? ` ${fullName}` : '';
  const defaultBaseUrl = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/+$/, '');
  const resolvedSignInUrl = (signInUrl || `${defaultBaseUrl}/faculty-signin?email=${encodeURIComponent(recipient)}`).trim();

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: 'Inter', 'Segoe UI', sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: #ffffff; border-radius: 16px; padding: 36px; border: 1px solid #e2e8f0;">
    <div style="text-align: center; margin-bottom: 24px;">
      <div style="display: inline-block; width: 56px; height: 56px; line-height: 56px; background: #4f46e5; border-radius: 14px; margin: 0 auto 12px; font-size: 22px; font-weight: 800; color: #ffffff; text-align: center;">
        AQ
      </div>
      <h1 style="margin: 0 0 6px; font-size: 24px; font-weight: 800; color: #0f172a;">Faculty Invitation</h1>
      <p style="margin: 0; color: #64748b; font-size: 14px;">AutoQuiz Pro — Punjab Tianjin University of Technology</p>
    </div>

    <p style="margin: 0 0 20px; font-size: 14px; color: #334155;">
      Hello${greetingName}, you have been invited to join AutoQuiz Pro as a faculty member. Use the single-use invitation code below to sign in.
    </p>

    <div style="background: #f5f3ff; border: 1px solid #c7d2fe; border-radius: 12px; padding: 22px; text-align: center; margin-bottom: 22px;">
      <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; color: #4f46e5; text-transform: uppercase; letter-spacing: 0.05em;">Your Invitation Code</p>
      <div style="font-family: 'JetBrains Mono', monospace; font-size: 30px; font-weight: 700; color: #312e81; letter-spacing: 0.15em; background: #ffffff; padding: 14px; border-radius: 8px; border: 1px solid #c7d2fe;">
        ${invitationCode}
      </div>
      <p style="margin: 14px 0 0; font-size: 13px; color: #4f46e5;">
        <strong>Expires in ${expiryText}</strong> • Single use only
      </p>
    </div>

    <div style="text-align: center; margin-bottom: 22px;">
      <a
        href="${resolvedSignInUrl}"
        target="_blank"
        rel="noopener noreferrer"
        style="display: inline-block; background-color: #4f46e5; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 700; padding: 13px 28px; border-radius: 10px; box-shadow: 0 2px 6px rgba(79, 70, 229, 0.25);"
      >
        Sign In to AutoQuiz Pro
      </a>
      <p style="margin: 10px 0 0; font-size: 12px; color: #64748b;">
        Or open: <a href="${resolvedSignInUrl}" style="color: #4f46e5; word-break: break-all;">${resolvedSignInUrl}</a>
      </p>
    </div>

    <div style="background: #f8fafc; border-radius: 12px; padding: 18px; margin-bottom: 22px;">
      <h3 style="margin: 0 0 12px; font-size: 14px; font-weight: 600; color: #0f172a;">Invitation Details</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 6px 0; color: #64748b; font-size: 13px;">Faculty ID</td>
          <td style="padding: 6px 0; font-weight: 600; color: #1e293b; font-family: monospace; font-size: 13px;">${facultyId}</td>
        </tr>
        ${department ? `
        <tr>
          <td style="padding: 6px 0; color: #64748b; font-size: 13px;">Department</td>
          <td style="padding: 6px 0; font-weight: 600; color: #1e293b; font-size: 13px;">${department}</td>
        </tr>
        ` : ''}
        <tr>
          <td style="padding: 6px 0; color: #64748b; font-size: 13px;">Invited By</td>
          <td style="padding: 6px 0; font-weight: 600; color: #1e293b; font-size: 13px;">${adminName}</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; color: #64748b; font-size: 13px;">Designation</td>
          <td style="padding: 6px 0; font-weight: 600; color: #1e293b; font-size: 13px;">${roleLabel}</td>
        </tr>
        ${assignedCourses.length > 0 ? `
        <tr>
          <td style="padding: 6px 0; color: #64748b; font-size: 13px;">Assigned Courses</td>
          <td style="padding: 6px 0; font-weight: 500; color: #1e293b; font-size: 13px;">${assignedCourses.join(', ')}</td>
        </tr>
        ` : ''}
      </table>
    </div>

    <div style="background: #fffbeb; border: 1px solid #fcd34d; border-radius: 12px; padding: 18px; margin-bottom: 20px;">
      <h3 style="margin: 0 0 10px; font-size: 14px; font-weight: 600; color: #92400e;">Next Steps</h3>
      <ol style="margin: 0; padding-left: 20px; color: #78350f; font-size: 13px; line-height: 1.8;">
        <li>Click <strong>Sign In to AutoQuiz Pro</strong> above (or open <strong>Faculty Sign In</strong>)</li>
        <li>Enter your email: <strong>${recipient}</strong></li>
        <li>Enter the invitation code: <strong>${invitationCode}</strong></li>
        <li>Log in to access your Teacher Dashboard</li>
      </ol>
    </div>

    <div style="border-top: 1px solid #e2e8f0; padding-top: 16px; text-align: center;">
      <p style="margin: 0 0 6px; font-size: 12px; color: #64748b;">
        This invitation code is single-use and expires in <strong>${expiryText}</strong>.
      </p>
      ${supportEmail ? `<p style="margin: 0; font-size: 12px; color: #64748b;">Questions? Reply to <a href="mailto:${supportEmail}" style="color: #4f46e5;">${supportEmail}</a></p>` : ''}
    </div>
  </div>
</body>
</html>
  `;

  try {
    const info = await transporter.sendMail({
      from: getFromAddress(),
      replyTo: supportEmail || undefined,
      to: recipient,
      subject: `AutoQuiz Pro Faculty Invitation Code (Expires in ${expiryText})`,
      html: htmlContent,
      text: [
        `Faculty Invitation - AutoQuiz Pro PTUT`,
        ``,
        `Hello${greetingName},`,
        `You have been invited to join AutoQuiz Pro as a ${roleLabel}.`,
        ``,
        `Invitation Code: ${invitationCode}`,
        `Faculty ID: ${facultyId}`,
        department ? `Department: ${department}` : null,
        `Invited By: ${adminName}`,
        `Expires In: ${expiryText}`,
        assignedCourses.length > 0 ? `Assigned Courses: ${assignedCourses.join(', ')}` : null,
        ``,
        `Next Steps:`,
        `1. Sign in here: ${resolvedSignInUrl}`,
        `2. Enter your email: ${recipient}`,
        `3. Enter the invitation code: ${invitationCode}`,
        `4. Log in to access your Teacher Dashboard`
      ]
        .filter(line => line !== null)
        .join('\n')
    });

    const rejected = Array.isArray(info.rejected) ? info.rejected : [];
    const accepted = Array.isArray(info.accepted) ? info.accepted : [];
    console.log(
      `[Email] Invite to ${recipient} | accepted=${JSON.stringify(accepted)} | rejected=${JSON.stringify(rejected)} | response="${info.response}" | messageId=${info.messageId}`
    );

    if (rejected.length > 0 || accepted.length === 0) {
      return {
        success: false,
        error: `SMTP server did not accept recipient ${recipient}`
      };
    }

    return {
      success: true,
      messageId: info.messageId,
      accepted,
      response: info.response
    };
  } catch (error) {
    console.error('Failed to send invitation email:', error);
    return { success: false, error: error.message };
  }
}

export async function sendInvitationRevokedEmail({ toEmail, adminName }) {
  const transporter = getTransporter();
  if (!transporter) return { success: false, error: 'Email service not configured' };

  try {
    await transporter.sendMail({
      from: getFromAddress(),
      to: toEmail,
      subject: `⚠️ Faculty Invitation Revoked - AutoQuiz Pro`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #fffbeb; border: 1px solid #fcd34d; border-radius: 12px; padding: 24px; text-align: center;">
            <h2 style="color: #92400e; margin: 0 0 12px;">Invitation Revoked</h2>
            <p style="color: #78350f; margin: 0;">Your faculty invitation has been revoked by <strong>${adminName}</strong>.</p>
            <p style="color: #78350f; margin: 12px 0 0;">Please contact the administration if you believe this was an error.</p>
          </div>
        </div>
      `
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send revocation email:', error);
    return { success: false, error: error.message };
  }
}