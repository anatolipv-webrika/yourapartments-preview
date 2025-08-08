import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.NEXT_PUBLIC_USER, //TODO CHANGE TO ACTUAL HOST
    pass: process.env.NEXT_PUBLIC_PASSWORD, //TODO CHANGE TO ACTUAL HOST
  },
})

export async function sendEmail(opts: {
  to: string
  subject: string
  text?: string
  html?: string
}) {
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    ...opts,
  })
}
