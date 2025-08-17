import { NextRequest, NextResponse } from 'next/server';
import { insertUser, createUsersTable } from '@/lib/db';

// Initialize database table on first request
let tableInitialized = false;

export async function POST(request: NextRequest) {
  try {
    // Initialize table if not already done
    if (!tableInitialized) {
      await createUsersTable();
      tableInitialized = true;
    }

    const { fid, walletAddress } = await request.json();

    if (!fid) {
      return NextResponse.json(
        { error: 'FID is required' },
        { status: 400 }
      );
    }

    const user = await insertUser(fid, walletAddress);

    return NextResponse.json(
      { message: 'User saved successfully', user },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error saving user:', error);
    return NextResponse.json(
      { error: 'Failed to save user' },
      { status: 500 }
    );
  }
}
