import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone } = body;

        // Validation
        if (!name || !email || !phone) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // TODO: Integrate with Database or Email Service (e.g. Resend, SendGrid)
        // For now, we just log the lead to the console
        console.log("--- NEW SYLLABUS DOWNLOAD LEAD ---");
        console.log(`Name: ${name}`);
        console.log(`Email: ${email}`);
        console.log(`Phone: ${phone}`);
        console.log("----------------------------------");

        return NextResponse.json(
            { message: 'Request received successfully' },
            { status: 200 }
        );

    } catch (error) {
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
