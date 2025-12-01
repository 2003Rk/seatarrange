import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for demo (replace with MongoDB in production)
let layouts: any[] = [];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      // Load specific layout by ID
      const layout = layouts.find((l) => l._id === id);
      
      if (!layout) {
        return NextResponse.json(
          { error: 'Layout not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        layout,
      });
    } else {
      // Load all layouts
      return NextResponse.json({
        success: true,
        layouts: layouts,
      });
    }
  } catch (error) {
    console.error('Error loading layout:', error);
    return NextResponse.json(
      { error: 'Failed to load layout' },
      { status: 500 }
    );
  }
}
