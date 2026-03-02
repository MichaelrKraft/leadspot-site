import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, industry, message } = body;

    // Validate required fields
    if (!name || !email || !industry) {
      return NextResponse.json(
        { error: 'Name, email, and industry are required' },
        { status: 400 }
      );
    }

    // For now, just log the submission
    // In production, you would:
    // 1. Send an email using Resend, SendGrid, or similar
    // 2. Store in a database
    // 3. Send to a CRM or webhook

    console.log('LeadSpot Demo Request:', {
      name,
      email,
      phone,
      company,
      industry,
      message,
      timestamp: new Date().toISOString(),
    });

    // You can add email sending here with Resend or similar:
    //
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    //
    // await resend.emails.send({
    //   from: 'LeadSpot AI <noreply@leadspot.ai>',
    //   to: ['your-email@example.com'],
    //   subject: `New Demo Request from ${name} - ${industry}`,
    //   html: `
    //     <h2>New Demo Request</h2>
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
    //     <p><strong>Company:</strong> ${company || 'Not provided'}</p>
    //     <p><strong>Industry:</strong> ${industry}</p>
    //     <p><strong>Message:</strong> ${message || 'No message'}</p>
    //   `,
    // });

    return NextResponse.json(
      { success: true, message: 'Demo request submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
