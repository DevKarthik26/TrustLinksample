import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    // Server-side validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // TODO: Replace with actual backend integration
    // Options:
    // 1. Send email via SendGrid, Resend, Nodemailer, etc.
    // 2. Store in database (PostgreSQL, MongoDB, etc.)
    // 3. Create ticket in CRM (HubSpot, Salesforce, etc.)
    // 4. Send to Slack/Teams webhook
    // 5. Use a form service (Formspree, Netlify Forms, etc.)

    // Example with a generic email service:
    // await sendEmail({
    //   to: "info@trustlink.ae",
    //   subject: `New Inquiry from ${name}`,
    //   text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
    // });

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log("Contact form submission:", {
      name,
      email,
      phone,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "Inquiry received successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}