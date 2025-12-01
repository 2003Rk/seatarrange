import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for demo (replace with MongoDB in production)
let layouts: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, seats } = body;

    if (!name || !seats) {
      return NextResponse.json(
        { error: 'Name and seats are required' },
        { status: 400 }
      );
    }

    const layout = {
      _id: Date.now().toString(),
      name,
      seats,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    layouts.push(layout);

    return NextResponse.json({
      success: true,
      id: layout._id,
      message: 'Layout saved successfully',
    });
  } catch (error) {
    console.error('Error saving layout:', error);
    return NextResponse.json(
      { error: 'Failed to save layout' },
      { status: 500 }
    );
  }
}
