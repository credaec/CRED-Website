import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { firstName, lastName, email, phone, service, message } = body;

        // Basic validation
        if (!firstName || !lastName || !email || !service || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Create a transporter using SMTP (environment variables)
        // If vars are missing, we mock it for development to prevent crashing
        const transporter = nodemailer.createTransport({
            service: 'gmail', // or custom SMTP host
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const fullName = `${firstName} ${lastName}`;

        // 1. Email to Admin
        const adminMailOptions = {
            from: process.env.EMAIL_USER, // Sender address
            to: 'info@credaec.com', // Admin receive address
            subject: `Contact Query: ${service} - ${fullName}`,
            html: `
                <h2>New Contact Inquiry</h2>
                <table style="border-collapse: collapse; width: 100%;">
                    <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Name</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${fullName}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${email}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Phone</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${phone || 'N/A'}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Service</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${service}</td></tr>
                    <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Message</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${message}</td></tr>
                </table>
            `,
        };

        // 2. Auto-reply to User
        const userMailOptions = {
            from: process.env.EMAIL_USER,
            to: email, // User's email
            subject: 'Thank you for contacting Credence AEC Innovations',
            html: `
                <div style="font-family: Arial, sans-serif; color: #333;">
                    <h2>Thank you for reaching out, ${firstName}!</h2>
                    <p>We have received your inquiry regarding <strong>${service}</strong>.</p>
                    <p>Our team is reviewing your details and will get back to you shortly.</p>
                    <br>
                    <p><strong>Your Message:</strong></p>
                    <blockquote style="border-left: 2px solid #ea580c; padding-left: 10px; color: #555;">
                        ${message}
                    </blockquote>
                    <br>
                    <p>Best Regards,</p>
                    <p><strong>Credence AEC Innovations Team</strong></p>
                    <p><a href="https://credaec.com" style="color: #ea580c; text-decoration: none;">www.credaec.com</a></p>
                </div>
            `,
        };

        // Send emails
        // Ideally, check if ENV vars are set. If not, log and return success mock
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.log('WARNING: EMAIL_USER or EMAIL_PASS not set. Emails not sent.');
            console.log('Admin Email Payload:', adminMailOptions);
            return NextResponse.json({ message: 'Form submitted successfully (simulation)' });
        }

        await Promise.all([
            transporter.sendMail(adminMailOptions),
            transporter.sendMail(userMailOptions),
        ]);

        return NextResponse.json({ message: 'Emails sent successfully' });

    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json(
            { error: 'Failed to send message' },
            { status: 500 }
        );
    }
}
