import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactBody = { name?: string; email?: string; message?: string };

export async function POST(req: Request) {
  const { name, email, message }: ContactBody = await req.json();

  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: "Please fill all fields with a valid email." }, { status: 400 });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: `Nestwood enquiry from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Email service is not configured. Check .env.local." }, { status: 500 });
  }
}
