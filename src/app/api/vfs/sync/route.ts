import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const vfsData = await request.json();
    console.log('[API] Syncing VFS to Cloud:', vfsData.root.name);
    return NextResponse.json({ success: true, timestamp: Date.now() });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Sync failed' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    root: {
      name: '/',
      type: 'dir',
      children: {
        'cloud-file.txt': { name: 'cloud-file.txt', type: 'file', content: 'This file is from the cloud!', updatedAt: Date.now() }
      }
    }
  });
}
