import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  const { name, email, company, budget, brief } = await request.json()

  if (!name || !email || !brief) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER,
      replyTo: email,
      subject: `New project inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || '-'}`,
        `Budget: ${budget || '-'}`,
        '',
        brief,
      ].join('\n'),
    })
    return Response.json({ ok: true })
  } catch (err) {
    console.error('Contact form email failed:', err)
    return Response.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
