import { NextRequest, NextResponse } from 'next/server';

interface LeadData {
  name: string;
  email: string;
  phone?: string;
  company: string;
  industry?: string;
  teamSize?: string;
  message?: string;
  timestamp: string;
}

// In-memory store for demo (replace with DB in production)
const leads: LeadData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: LeadData = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.company) {
      return NextResponse.json(
        { error: 'Name, email, and company are required' },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Store lead
    const lead: LeadData = {
      name: body.name.trim(),
      email: body.email.toLowerCase().trim(),
      phone: body.phone?.trim(),
      company: body.company.trim(),
      industry: body.industry,
      teamSize: body.teamSize,
      message: body.message?.trim(),
      timestamp: body.timestamp || new Date().toISOString(),
    };

    leads.push(lead);

    console.log('[Lead Captured]', {
      name: lead.name,
      email: lead.email,
      company: lead.company,
      timestamp: lead.timestamp,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Our team will reach out within 24 hours.',
        id: `lead_${Date.now()}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[Lead API Error]', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Admin endpoint to view leads (add auth in production)
  return NextResponse.json({
    total: leads.length,
    leads: leads.map((l) => ({
      name: l.name,
      email: l.email,
      company: l.company,
      industry: l.industry,
      teamSize: l.teamSize,
      timestamp: l.timestamp,
    })),
  });
}
